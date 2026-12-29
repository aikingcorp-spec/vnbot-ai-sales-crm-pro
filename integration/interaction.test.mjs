import test from "node:test"
import assert from "node:assert/strict"
import {createInteractions,bindZca} from "./zalo-interactions.mjs"
export function fixture(overrides={}){
 const log=[],keys=new Set()
 const event={provider:"zca",privateChat:true,self:false,live:true,textMessage:true,latest:true,botAllowed:true,sensitive:false,review:false,account:"1",threadId:"2",msgId:"3",cliMsgId:"4",text:"Cảm ơn em!",replyState:"sent",typing:true,reactions:true,...overrides}
 const host={withCurrentEvent:async(k,fn)=>fn(event),claimOnce:async k=>{if(keys.has(k))return false;keys.add(k);return true},
 ...bindZca({getOwnId:()=>"1",sendTypingEvent:(...a)=>log.push(a),addReaction:(...a)=>log.push(a)},0,{HEART:"heart",LIKE:"like"},()=>true)}
 return {log,host,run:()=>createInteractions(host)("key","afterReply")}
}
for(const [key,value] of Object.entries({provider:"oa",privateChat:false,self:true,live:false,textMessage:false,latest:false,botAllowed:false,sensitive:true,review:true,account:"8",cliMsgId:"",msgId:null,threadId:"",reactions:false,replyState:"sending",text:"Cảm ơn nhưng không mua"})){
 test(key,async()=>{const f=fixture({[key]:value});await f.run();assert.equal(f.log.length,0)})
}
test("typing",async()=>{const f=fixture({replyState:"generating"});const call=createInteractions(f.host);await Promise.all([call("key","composing"),call("key","composing")]);assert.deepEqual(f.log,[["2",0]])})
test("typing disabled",async()=>{const f=fixture({replyState:"generating",typing:false});await createInteractions(f.host)("key","composing");assert.equal(f.log.length,0)})
for(const [text,icon] of [["cảm ơn em","heart"],["OK","like"]])test(icon,async()=>{const f=fixture({text});await Promise.all([f.run(),f.run()]);assert.deepEqual(f.log,[[icon,{data:{msgId:"3",cliMsgId:"4"},threadId:"2",type:0}]])})
test("uncertain",async()=>{const f=fixture();f.host.react=()=>{throw Error()};assert.equal(await f.run(),"uncertain");assert.equal(await f.run(),"duplicate")})
