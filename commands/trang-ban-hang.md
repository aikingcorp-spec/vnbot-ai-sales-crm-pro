---
description: Dùng khi chủ muốn làm dashboard, chỉnh Trang, làm bàn bán hàng, xem khách, việc cần duyệt hoặc danh mục.
---
Chỉ trong chat riêng với chủ shop. Xác nhận phạm vi trước khi đọc. Nếu chủ muốn bot độc lập và Không gian còn nguồn dùng chung, không nối shop-customers hay shop-actions vì có thể lẫn shop. Chỉ đề xuất bản nháp trong chat cho đến khi có Không gian riêng đã xác minh. Xin duyệt một Trang riêng cho chủ, kiểm tra phiên bản có shop-customers, shop-actions chỉ đọc và hỗ trợ Page Kit. Hai nguồn có thể tổng hợp nhiều kênh, không được gắn số liệu cho riêng một Zalo. Kiểm tra Trang đã ghim và ID cũ, giữ tùy chỉnh, trình thay đổi trước khi lưu. Không dựng thêm CRM rỗng, không chèn hồ sơ, tin hoặc số liệu thật vào mã, không chia sẻ Trang. Không suy ra bật AI toàn shop từ tên bot.
Chỉ dùng danh mục có toàn bộ dữ liệu công khai, trường kind SP/HD và mã riêng. Đổi __ID__ thành ID thật, ánh xạ fields và values theo mã cột thực, không dùng nhãn. Nếu không có bảng hoặc thiếu quyền, bỏ catalog khỏi page-sources và thay useCollection("catalog") bằng {status:"unavailable",records:[]} để vẫn xem được khách và việc. Không dùng dữ liệu minh họa thay nguồn. Thay __SHOP__ bằng tiêu đề chung đã kiểm tra an toàn, __MODE__ bằng VNBot hoặc VNBot + Drive theo lựa chọn, không chèn mã từ nguồn. Nếu không có nguồn shop thật thì dừng và báo thiếu quyền hoặc phiên bản.
Kiểm tra JSX bằng trình kiểm tra Page. Chỉ lưu sau duyệt, kiểm tra đúng ID, quyền riêng, lọc danh sách và trạng thái lỗi. Trả link thật và cách ghim ở Cửa hàng → Trang. Đổi bảng thì nối lại nguồn sau duyệt. Không dùng Trang để gửi, bật bot hoặc duyệt. Khi ai hỏi typing hay reaction, không báo đã bật, chưa có công cụ trên native 0.8.0.
~~~jsx
/* page-sources {"people":{"collection":"shop-customers"},"work":{"collection":"shop-actions"},"catalog":{"collection":"__ID__","fields":["code","kind","title","topic","keywords","content","price","unit","terms"]}} */
export default function Desk(){
 const people=useCollection("people"),work=useCollection("work"),catalog=useCollection("catalog")
 const [tab,set]=useState(0),[q,search]=useState(""),[filter,select]=useState(""),[pos,move]=useState(0)
 const tabs=["Tổng quan","Khách hàng","Việc cần duyệt","Sản phẩm","Kiến thức","Cấu hình"]
 const rows=x=>x.status==="ready"?x.records.map(r=>({...r.values,id:r.id})):[]
 const clients=rows(people),actions=rows(work),library=rows(catalog)
 const todo=actions.filter(x=>x.status==="pending"),risk=actions.filter(x=>["failed","unknown"].includes(x.status))
 const source=tab===1?people:tab<3?work:catalog
 const statuses={pending:"Chờ duyệt",sent:"Đã gửi",sending:"Đang gửi",scheduled:"Đã hẹn",failed:"Lỗi gửi",unknown:"Chưa rõ",declined:"Từ chối",skipped:"Đã bỏ qua",refused:"Bị chặn"}
 const types={reply:"Phản hồi",file:"Tệp",question:"Câu hỏi",delivery:"Giao hàng",discount:"Ưu đãi",image:"Hình ảnh",follow_up:"Chăm lại",new_customer:"Khách mới",other:"Khác"}
 const normalize=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d")
 function go(t,f=""){set(t);select(f);move(0);search("")}
 const opts=tab===1?["Tất cả","Chủ shop","Được giao bot","Có bước tiếp"]:tab===2?["Tất cả","Chờ duyệt","Cần kiểm tra","Đã hẹn","Đã gửi"]:tab===3?["Tất cả","Chưa có giá"]:[]
 const base=tab===0?[...todo,...risk]:tab===1?clients:tab===2?actions:library.filter(x=>x.kind===(tab===3?"SP":"HD"))
 const hits=base.filter(x=>!filter||filter==="Tất cả"||(tab===1?(filter==="Chủ shop"?x.answering==="owner":filter==="Có bước tiếp"?!!x.next_step:x.answering&&x.answering!=="owner"):tab===2?(filter==="Cần kiểm tra"?risk.includes(x):statuses[x.status]===filter):!String(x.price??"").trim())).filter(x=>normalize([x.name,x.customer,x.channel,x.label,x.need,x.next_step,x.summary,x.title,x.topic,x.content,x.keywords,x.code].join(" ")).includes(normalize(q.trim())))
 const start=pos<hits.length?pos:0
 const ink="#103f38",muted="#516963",line="1px solid #d9e4df",flex={display:"flex",alignItems:"center",flexWrap:"wrap",gap:10},between={...flex,justifyContent:"space-between"}
 const box={padding:18,border:line,borderRadius:16,background:"white",minWidth:0}
 const grid={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,205px),1fr))",gap:12}
 const btn={font:"inherit",fontWeight:600,cursor:"pointer",padding:"9px 13px",borderRadius:10,color:ink,background:"#e8f3ee",border:"none"}
 const hint={color:muted,fontSize:13}
 const counts=[[work,todo.length,"Chờ chủ duyệt",2,"Chờ duyệt"],[work,risk.length,"Cần kiểm tra",2,"Cần kiểm tra"],[people,clients.length,"Hội thoại",1,""],[catalog,library.filter(x=>x.kind==="SP").length,"Dòng sản phẩm",3,""]]
 const info=[["Ai đang trả lời?","Cửa hàng → Khách hàng → mở hội thoại. Kiểm tra công tắc chung và riêng trước khi để bot tiếp quản."],["Quy tắc tư vấn","Cách chăm khách → chọn đúng kênh, sửa hồ sơ và kỹ năng rồi bấm Lưu. Tối đa 6 kỹ năng."],["Ảnh và bảng giá","Hàng và giá dùng bảng đã nối. Tệp chỉ để gửi. Đặt tên ảnh theo mã và kiểm tra quyền gửi."],["Nguồn tài liệu","__MODE__ · Nhắn bot chính cập nhật, đọc bản so sánh và duyệt. Không tự đồng bộ."],["Đang soạn tin","Chưa hỗ trợ trên kết nối native 0.8.0. Không gửi dòng chữ giả vào cuộc chat."],["Thả cảm xúc","Chưa hỗ trợ trên kết nối native 0.8.0. Không gửi emoji thay cho reaction."]]
 const stamp=s=>s?new Date(s).toLocaleString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh",hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit"}):""
 return <Page title="Bàn bán hàng" width="wide" lang="vi"><div style={{font:"15px/1.55 Segoe UI,Arial,sans-serif",color:ink,background:"#f3f6f2",padding:"clamp(10px,2.4vw,30px)",borderRadius:20,overflowWrap:"anywhere"}}>
 <div style={{...between,padding:"clamp(19px,3vw,34px)",color:"white",background:ink,borderRadius:18}}>
 <div><div style={{letterSpacing:2,fontSize:12,fontWeight:700,color:"#b9e5cd"}}>__SHOP__　 /　 BÀN BÁN HÀNG</div>
 <div style={{fontSize:"clamp(25px,3vw,36px)",fontWeight:650,letterSpacing:-1,marginTop:6}}>{tabs[tab]}</div>
 <div style={{color:"#d3eee1"}}>{["Ưu tiên việc cần chủ shop quyết định","Nhu cầu và bước tiếp theo","Theo dõi kết quả xử lý tại Cửa hàng","Tra cứu mã hàng và điều kiện bán","Bài hướng dẫn trong bảng đang nối","Hướng dẫn quản trị trong VNBot"][tab]}</div></div>
 <button style={{...btn,background:"#f8d78b"}} onClick={()=>go(2,"Chờ duyệt")}>Xem việc chờ duyệt →</button></div>
 <div style={{...flex,margin:"16px 0",gap:4}}>{tabs.map((t,i)=><button key={t} style={{...btn,background:tab===i?ink:"transparent",color:tab===i?"white":muted}} onClick={()=>go(i)}>{t}</button>)}</div>
 {tab===0&&<div style={grid}>{counts.map(([src,n,title,t,f],i)=><button key={title} style={{...box,font:"inherit",textAlign:"left",cursor:"pointer",color:ink,background:i===0?"#fff2d7":i===2?"#daf1e6":"white"}} onClick={()=>go(t,f)}><div style={between}><b>{title}</b>↗</div><div style={{fontWeight:700,fontSize:32}}>{src.status==="ready"?n:"—"}</div><span style={hint}>{src.status==="ready"?"Xem danh sách":src.status==="loading"?"Đang tải":"Chưa đọc được"}</span></button>)}</div>}
 {tab===5?<div style={grid}>{info.map(([name,text],i)=><div key={name} style={box}><div style={{...hint,fontWeight:700}}>0{i+1}</div><h3>{name}</h3>{text}</div>)}</div>:
 <div style={{...box,marginTop:14}}>
 {source.status!=="ready"?<p>{source.status==="loading"?"Đang tải…":"Chưa đọc được nguồn. Kiểm tra quyền chủ shop và danh sách đã nối."}</p>:<div>
 <div style={between}><b style={{fontSize:19}}>{tab===0?"Cần xử lý":"Kết quả"} · {hits.length}</b>
 <input aria-label="Tìm kiếm" placeholder={tab<3?"Tìm khách hoặc nội dung…":"Tìm mã hoặc từ khóa…"} style={{font:"inherit",padding:10,border:line,color:ink,background:"#f8faf8",borderRadius:10,width:"min(100%,300px)",boxSizing:"border-box"}} value={q} onChange={e=>{search(e.target.value);move(0)}}/></div>
 <div style={{...flex,margin:"14px 0"}}>{opts.map(f=><button key={f} onClick={()=>{select(f);move(0)}} style={{...btn,fontSize:13,background:(filter||"Tất cả")===f?"#bce7d3":"#f3f6f2"}}>{f}</button>)}</div>
 {hits.slice(start,start+8).map(x=>{
 const person=tab===1,product=tab>=3
 const name=person?x.name:product?x.title:x.customer
 const label=person?(x.answering==="owner"?"Chủ shop":x.answering||"Chưa rõ"):product?x.code:statuses[x.status]||"Chưa rõ"
 return <div key={x.id} style={{...flex,borderTop:line,padding:"15px 0",gap:14}}>
 <div style={{width:42,height:42,background:product?"#e8e8fb":"#e3f2ea",borderRadius:product?10:22,display:"grid",placeItems:"center",fontWeight:700}}>{product?x.kind:(name||"?").slice(0,1).toUpperCase()}</div>
 <div style={{flex:"1 1 190px"}}><b style={{fontSize:16}}>{name||"Chưa có tên"}</b><div style={hint}>{person?[x.channel,x.label,x.need].filter(Boolean).join(" · "):product?x.content:[types[x.kind]||"Khác",x.summary].filter(Boolean).join(" · ")}</div>
 {person&&x.next_step&&<div>Tiếp theo · {x.next_step}</div>}{product&&x.terms&&<div>{x.terms}</div>}</div>
 <div style={{textAlign:"right"}}><span style={{background:risk.includes(x)?"#ffdfdc":x.status==="pending"?"#ffedc4":"#e6f1ec",padding:"5px 10px",borderRadius:12,fontWeight:600,fontSize:13}}>{label}</span><div style={{...hint,marginTop:6}}>{tab===3?(String(x.price??"").trim()?(x.price+(x.unit?" / "+x.unit:"")):"Chưa có giá"):stamp(x.last_at||x.at)}</div></div></div>})}
 {!hits.length&&<p>{q||filter?"Không có kết quả phù hợp.":tab===0?"Không có việc cần xử lý trong dữ liệu đã tải.":"Chưa có dữ liệu trong mục này."}</p>}
 {hits.length>8&&<div style={between}><button style={btn} disabled={!start} onClick={()=>move(start-8)}>Trước</button>{start+1}–{Math.min(start+8,hits.length)} / {hits.length}<button style={btn} disabled={start+8>=hits.length} onClick={()=>move(start+8)}>Tiếp</button></div>}</div>}
 <div style={{...hint,marginTop:12}}>{tab===1?"Tên bot là phân công theo hội thoại. Kiểm tra công tắc chung ở Cửa hàng.":tab<3?"Duyệt tại Cửa hàng → Hôm nay. Nếu chưa rõ kết quả gửi, kiểm tra hội thoại trước khi gửi lại.":"Đối chiếu số dòng với Bộ sưu tập trước khi báo giá."}</div></div>}
 <div style={{...hint,marginTop:16}}>Chỉ xem · Số liệu theo các dòng đã tải. Hội thoại và việc có thể gồm nhiều tài khoản của chủ shop.</div>
 </div></Page>
}
~~~
