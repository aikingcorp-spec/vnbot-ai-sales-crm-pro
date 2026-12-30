// Optional host integration. The VNBot plugin loader does not run this file.
// Host must supply authenticated current-event lookup, per-chat lock and durable atomic claims.
// Never attach this adapter to customer-accessible tools or accept raw chat identifiers from a model.
export function createInteractions(host) {
  return async function handle(eventKey, phase) {
    if (typeof eventKey !== "string" || !eventKey || !["composing","afterReply"].includes(phase)) return "blocked"
    try {
      return await host.withCurrentEvent(eventKey, async e => {
        if (!e || e.provider !== "zca" || e.privateChat !== true || e.self !== false ||
            e.live !== true || e.textMessage !== true || e.latest !== true ||
            e.botAllowed !== true || e.sensitive !== false || e.review !== false ||
            ![e.account,e.threadId,e.msgId,e.cliMsgId].every(n=>typeof n==="string" && /^[1-9][0-9]{0,24}$/.test(n))) return "blocked"
        const typing=phase==="composing"
        if (typing ? e.typing!==true || e.replyState!=="generating" :
          e.reactions!==true || e.replyState!=="sent") return "off"
        // Only complete, unambiguous acknowledgements qualify.
        const text=String(e.text||"").normalize("NFC").trim().toLowerCase().replace(/[.!]+$/,"").trim()
        const icon=/^(cảm ơn|cảm ơn em|cảm ơn shop|cám ơn|thanks)$/.test(text)?"HEART":
          /^(ok|đồng ý|đúng rồi|xác nhận)$/.test(text)?"LIKE":null
        if (!typing && !icon) return "skip"
        if (!typing && e.reactionMode !== undefined &&
            !["both",icon==="HEART"?"heart":"like"].includes(e.reactionMode)) return "off"
        if (!typing && (e.batchSensitive || e.orderContext || e.handoffPending)) return "blocked"
        if (!host.supports(e,typing?"typing":icon)) return "unsupported"
        const key=[e.account,e.threadId,e.msgId,phase].join(":")
        if (await host.claimOnce(key,[e.account,e.threadId,phase].join(":"),typing?8000:30000)!==true) return "duplicate"
        const outcome=typing ? await host.typing(e) : await host.react(e,icon)
        return outcome===true?"accepted":"uncertain"
      })
    } catch {return "uncertain"}
  }
}

// Bind only inside the native host that already owns the authenticated ZCA session.
// Icons must come from the installed SDK. Default to unavailable if not mapped.
export function bindZca(api,userThreadType,icons,accepted){
  return {
    supports:(e,k)=>String(api.getOwnId())===e.account && userThreadType!=null &&
      (k==="typing"?typeof api.sendTypingEvent==="function":icons?.[k]!=null && typeof api.addReaction==="function"),
    typing:async e=>accepted(await api.sendTypingEvent(e.threadId,userThreadType),"typing"),
    react:async (e,k)=>accepted(await api.addReaction(icons[k],{
      data:{msgId:e.msgId,cliMsgId:e.cliMsgId},threadId:e.threadId,type:userThreadType
    }),"reaction")
  }
}
