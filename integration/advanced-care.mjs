// Host module only. The VNBot plugin loader does not execute modules.
// Accept trusted native records and opaque references only. No web endpoint or login.
import {randomUUID} from "node:crypto"

const ref=x=>typeof x==="string" && /^[A-Za-z0-9_-]{1,128}$/.test(x)
function scope(x){
  if(![x?.space,x?.account,x?.chat].every(ref))throw new Error("Invalid native scope")
  return JSON.stringify([x.space,x.account,x.chat])
}
const enabled=e=>e?.optIn===true && e.botAllowed===true && e.privateChat===true &&
  e.ownerPresent===false && e.stop===false && [3,5].includes(e.seconds) && ref(e.revision)

// db: private SQLite DatabaseSync shared by the native receiver and its scheduler.
// No message bodies, phone numbers, or receipts are copied to this ledger.
export function advancedCare(db,now=Date.now){
  db.exec(`
    CREATE TABLE IF NOT EXISTS care_batches (
      id TEXT PRIMARY KEY, scope TEXT NOT NULL, revision TEXT NOT NULL,
      seconds INTEGER NOT NULL, due INTEGER NOT NULL, state TEXT NOT NULL);
    CREATE UNIQUE INDEX IF NOT EXISTS care_open ON care_batches(scope) WHERE state='open';
    CREATE INDEX IF NOT EXISTS care_due ON care_batches(state,due);
    CREATE TABLE IF NOT EXISTS care_inputs (
      scope TEXT NOT NULL, event TEXT NOT NULL, batch TEXT NOT NULL,
      PRIMARY KEY(scope,event));
    CREATE INDEX IF NOT EXISTS care_events ON care_inputs(batch);
    CREATE TABLE IF NOT EXISTS care_admin_notice (
      scope TEXT NOT NULL, ticket TEXT NOT NULL, state TEXT NOT NULL,
      PRIMARY KEY(scope,ticket));
  `)
  const run=(sql,...p)=>db.prepare(sql).run(...p)
  const one=(sql,...p)=>db.prepare(sql).get(...p)
  const all=(sql,...p)=>db.prepare(sql).all(...p)
  function tx(fn){
    db.exec("BEGIN IMMEDIATE")
    try{const value=fn();db.exec("COMMIT");return value}
    catch(err){db.exec("ROLLBACK");throw err}
  }
  function cancel(e){
    return run("UPDATE care_batches SET state='cancelled' WHERE scope=? AND state='open'",scope(e)).changes
  }
  // Call after storing inbound events, before normal run creation.
  // Return 'urgent' to the immediate safety/handoff path, never to an ordinary sales reply.
  function ingest(e){
    const key=scope(e)
    if(e.system===true||e.self===true)return {result:"ignore"}
    if(!ref(e.event)||e.system!==false||e.self!==false)return {result:"review"}
    return tx(()=>{
      if(one("SELECT batch FROM care_inputs WHERE scope=? AND event=?",key,e.event))return {result:"duplicate"}
      if(e.stop===true||e.ownerPresent===true||e.urgent===true||e.botAllowed===false){
        cancel(e)
        run("INSERT INTO care_inputs VALUES(?,?,?)",key,e.event,"immediate")
        return {result:"urgent"}
      }
      if(e.optIn!==true){cancel(e);return {result:"native"}}
      if(!enabled(e)||e.urgent!==false){cancel(e);return {result:"review"}}
      let pending=one("SELECT * FROM care_batches WHERE scope=? AND state='open'",key)
      if(pending && (pending.revision!==e.revision||pending.seconds!==e.seconds)){
        cancel(e)
        pending=null
      }
      const id=pending?.id??randomUUID(),due=now()+e.seconds*1000
      if(pending)run("UPDATE care_batches SET due=? WHERE id=?",due,id)
      else run("INSERT INTO care_batches VALUES(?,?,?,?,?,'open')",id,key,e.revision,e.seconds,due)
      run("INSERT INTO care_inputs VALUES(?,?,?)",key,e.event,id)
      return {result:"held",id,due}
    })
  }
  // Scheduler and receiver must share the native per-chat lock. The callback queues
  // a normal, idempotent run, never a customer send. Recheck freshness at delivery too.
  async function flush(host){
    const results=[]
    for(const {id,scope:key} of all("SELECT id,scope FROM care_batches WHERE state='open' AND due<=? ORDER BY due LIMIT 100",now())){
      try{
        results.push(await host.withChat(JSON.parse(key),async live=>{
          const pending=tx(()=>{
            const b=one("SELECT * FROM care_batches WHERE id=? AND state='open' AND due<=?",id,now())
            if(!b)return null
            const events=all("SELECT event FROM care_inputs WHERE batch=? ORDER BY rowid",id).map(r=>r.event)
            if(!enabled(live)||scope(live)!==key||live.revision!==b.revision||live.seconds!==b.seconds||
                live.urgent!==false||live.latest!==events.at(-1)||!events.length){
              run("UPDATE care_batches SET state='cancelled' WHERE id=?",id)
              return "cancelled"
            }
            run("UPDATE care_batches SET state='claimed' WHERE id=?",id)
            return events
          })
          if(!pending)return "superseded"
          if(pending==="cancelled")return pending
          let state="uncertain"
          try{
            const result=await host.enqueueRun({id,events:pending,scope:JSON.parse(key)})
            if(result?.accepted===true && result.id===id)state="queued"
          }catch{}
          run("UPDATE care_batches SET state=? WHERE id=?",state,id)
          return state
        }))
      }catch{results.push("review")}
    }
    return results
  }

  // A committed ticket event from the host, not a tool callable by customers.
  // Resolve sender and destination inside the same authorization boundary.
  async function notify(ticket,host){
    if(!ref(ticket))return "blocked"
    try{
      return await host.withTicket(ticket,async record=>{
        const {source:s,target:t,policy:p}=record
        if(!s || !t || !p || p.automatic!==true || p.approved!==true ||
           s.ticket!==ticket || s.committed!==true || s.status!=="pending" ||
           s.fresh!==true || s.noticeAllowed!==true || s.manualForwarded!==false ||
           s.origin!=="shop" || !["HT","NV","DH"].includes(s.kind) ||
           (s.kind==="DH" && s.confirmed!==true) ||
           !Array.isArray(p.kinds) || !p.kinds.includes(s.kind) ||
           !ref(t.chat)||!ref(t.account)||!ref(p.revision)||t.provider!=="zalo"||
           t.internal!==true||t.verified!==true||t.active!==true||
           !["admin","group"].includes(t.type)||t.type!==p.type||
           t.space!==s.space||s.space!==p.space||s.account!==p.sourceAccount||
           t.account!==p.senderAccount||t.chat!==p.destination||t.chat===s.chat||
           t.revision!==p.revision||s.policyRevision!==p.revision)return "blocked"
        const key=scope(s)
        const text=adminBrief(s,t,p)
        if(!run("INSERT OR IGNORE INTO care_admin_notice VALUES(?,?,'claimed')",key,ticket).changes)return "duplicate"
        let state="uncertain"
        try{
          const out=await host.sendAdmin({ticket,space:s.space,account:t.account,chat:t.chat,type:t.type,revision:p.revision,text})
          if(out?.accepted===true && ref(out.messageId) && out.chat===t.chat && out.account===t.account)state="sent"
        }catch{}
        run("UPDATE care_admin_notice SET state=? WHERE scope=? AND ticket=?",state,key,ticket)
        return state
      })
    }catch{return "review"}
  }
  return {ingest,flush,cancel,notify}
}

// No forwarding of arbitrary customer text. Only identifiers of pre-approved public
// products in the host's own catalog can contribute structured order details.
function adminBrief(s,t,p){
  const label={HT:"Cần xác minh thông tin",NV:"Khách cần gặp nhân viên",DH:"Khách đã xác nhận bản tóm tắt, cần kiểm đơn"}[s.kind]
  const lines=["["+s.kind+"] "+label]
  if(t.type==="admin"&&p.includeOrder===true&&s.kind==="DH"&&s.detailsApproved===true&&Array.isArray(s.items)){
    const items=s.items
    if(items.length>0&&items.length<=6&&items.every(x=>typeof x?.sku==="string"&&/^[A-Z][A-Z0-9_-]{0,19}$/.test(x.sku)
      && !/\d{7}/.test(x.sku)&&Array.isArray(p.catalogCodes)&&p.catalogCodes.includes(x.sku)&&Number.isSafeInteger(x.quantity)&&x.quantity>0&&x.quantity<=9999))
      lines.push(items.map(x=>x.sku+" × "+x.quantity).join(" · "))
  }
  lines.push("Mở VNBot → Cửa hàng → Hôm nay để xem phiếu.")
  return lines.join("\n")
}
