import {DatabaseSync} from "node:sqlite"
import {advancedCare} from "./advanced-care.mjs"
import {createInteractions} from "./zalo-interactions.mjs"
import test from "node:test"
import assert from "node:assert/strict"

function setup(t){
 const db=new DatabaseSync(":memory:")
 t.after(()=>db.close())
 const live={space:"shop",account:"shop1",chat:"client",privateChat:true,ownerPresent:false,
  botAllowed:true,stop:false,urgent:false,revision:"v1",optIn:true,seconds:3,system:false,self:false}
 const runs=[],notices=[]
 const source={...live,origin:"shop",kind:"DH",ticket:"case1",committed:true,status:"pending",fresh:true,noticeAllowed:true,
  manualForwarded:false,confirmed:true,detailsApproved:true,items:[{sku:"DEMO",quantity:2}],policyRevision:"v1",summary:"private"}
 const target={space:"shop",account:"shop1",chat:"staff",provider:"zalo",type:"admin",active:true,internal:true,verified:true,revision:"v1"}
 const policy={space:"shop",sourceAccount:"shop1",senderAccount:"shop1",destination:"staff",revision:"v1",type:"admin",approved:true,
  automatic:true,kinds:["HT","NV","DH"],includeOrder:true,catalogCodes:["DEMO"]}
 let time=0
 const clock=()=>time,care=advancedCare(db,clock)
 const host={
  withChat:async(key,cb)=>cb(live),
  enqueueRun:async r=>{runs.push(r);return {accepted:true,id:r.id}},
  withTicket:async(id,cb)=>cb({source,target,policy}),
  sendAdmin:async r=>{notices.push(r);return {accepted:true,account:r.account,chat:r.chat,messageId:"receipt"}}
 }
 const arrive=(event,over={})=>care.ingest({...live,event,...over})
 return {host,care,advance:n=>time+=n,arrive,live,runs,notices,source,target,policy,db,clock}
}
for(const seconds of [3,5])test("Trailing "+seconds+"s, dedup, restart and concurrent delivery",async t=>{
 const a=setup(t)
 a.live.seconds=seconds
 a.arrive("a");a.advance(2500);a.arrive("b");a.live.latest="b"
 a.advance(seconds*1000-1)
 assert.equal(a.arrive("a").result,"duplicate")
 assert.deepEqual(await a.care.flush(a.host),[])
 a.advance(1)
 await Promise.all([advancedCare(a.db,a.clock).flush(a.host),a.care.flush(a.host)])
 assert.equal(a.runs.length,1)
 assert.deepEqual(a.runs[0].events,["a","b"])
 assert.equal(a.arrive("b").result,"duplicate")
})
test("A changed deadline supersedes a timer already being processed",async t=>{
 const a=setup(t)
 a.arrive("e");a.advance(3000)
 const host={...a.host,withChat:async(k,fn)=>{a.arrive("more");return fn(a.live)}}
 assert.deepEqual(await a.care.flush(host),["superseded"])
 a.live.latest="more";a.advance(3000);await a.care.flush(a.host)
 assert.equal(a.runs.length,1)
})
test("Different scopes never pool events",async t=>{
 const a=setup(t)
 a.arrive("e");a.arrive("e",{account:"another"});a.live.latest="e"
 a.advance(3000)
 await a.care.flush(a.host)
 assert.equal(a.runs.length,1)
 assert.deepEqual(a.runs[0].scope,["shop","shop1","client"])
})
test("No implicit opt-in, invalid delays, self and system ignored",t=>{
 const a=setup(t)
 assert.equal(a.arrive("e",{optIn:false}).result,"native")
 assert.equal(a.arrive("e",{seconds:4}).result,"review")
 assert.equal(a.arrive("e",{system:true}).result,"ignore")
 assert.equal(a.arrive("e",{self:true}).result,"ignore")
})
for(const flag of ["urgent","stop","ownerPresent"])test(flag+" cancels stale batch",async t=>{
 const a=setup(t)
 a.arrive("a");a.live.latest="a"
 assert.equal(a.arrive("b",{[flag]:true}).result,"urgent")
 a.advance(9000);await a.care.flush(a.host)
 assert.equal(a.runs.length,0)
})
for(const field of ["botAllowed","latest","revision","seconds","optIn"])test("revalidate "+field,async t=>{
 const a=setup(t);a.arrive("x");a.live.latest="x";a.live[field]=false
 a.advance(3000);await a.care.flush(a.host)
 assert.equal(a.runs.length,0)
})
test("Admin brief once only, structured order data",async t=>{
 const a=setup(t)
 const states=await Promise.all([a.care.notify("case1",a.host),a.care.notify("case1",a.host)])
 assert.deepEqual(states.sort(),["duplicate","sent"])
 assert.equal(a.notices.length,1)
 assert.match(a.notices[0].text,/DEMO × 2/)
 assert(!a.notices[0].text.includes("private"))
})
test("Group alert minimises order data",async t=>{
 const a=setup(t);a.target.type=a.policy.type="group"
 assert.equal(await a.care.notify("case1",a.host),"sent")
 assert(!a.notices[0].text.includes("DEMO"))
})
test("Lost ack is never retried",async t=>{
 const a=setup(t)
 a.host.sendAdmin=async()=>{throw new Error("timeout")}
 assert.equal(await a.care.notify("case1",a.host),"uncertain")
 assert.equal(await advancedCare(a.db,a.clock).notify("case1",a.host),"duplicate")
})
for(const [obj,prop,value] of [["target","verified",false],["policy","automatic",false],["source","confirmed",false],
 ["source","manualForwarded",true],["target","chat","client"],["source","fresh",false],["target","space","other"],
 ["source","policyRevision","old"],["source","committed",false],["source","status","sent"],["policy","kinds",["HT"]]]){
 test("No admin dispatch for "+obj+"."+prop,async t=>{
  const a=setup(t);a[obj][prop]=value
  assert.equal(await a.care.notify("case1",a.host),"blocked")
  assert.equal(a.notices.length,0)
 })
}
test("Reactions obey choice and context",async()=>{
 let replies=[]
 const e={account:"1",threadId:"2",msgId:"3",cliMsgId:"4",provider:"zca",privateChat:true,live:true,self:false,
  textMessage:true,latest:true,botAllowed:true,sensitive:false,review:false,reactions:true,replyState:"sent",text:"OK",reactionMode:"heart"}
 const run=createInteractions({withCurrentEvent:(key,fn)=>fn(e),supports:()=>true,claimOnce:()=>true,react:(event,k)=>{replies.push(k);return true}})
 assert.equal(await run("ev","afterReply"),"off")
 e.reactionMode="like";e.orderContext=true
 assert.equal(await run("ev","afterReply"),"blocked")
 e.orderContext=false;assert.equal(await run("ev","afterReply"),"accepted")
 assert.deepEqual(replies,["LIKE"])
})
