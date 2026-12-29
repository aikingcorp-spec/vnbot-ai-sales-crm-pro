---
description: Dùng khi chủ muốn làm dashboard, chỉnh Trang, làm bàn bán hàng hoặc xem danh mục tư vấn.
---
Chỉ tạo một Trang riêng Bàn bán hàng cho mỗi shop và nguồn đã xác nhận. Kiểm tra quyền, ID Trang cũ, nguồn thật, công cụ lưu Trang và khả năng của phiên bản hiện tại. Nếu đã có, cho chủ xem khác biệt và xin duyệt cập nhật đúng ID, không ghi đè tùy chỉnh, không tạo bản trùng. Không tự xóa Trang khác. Nếu thiếu quyền, chưa có bảng, không hỗ trợ JSX hoặc không lưu được thì báo rõ, không giả link hay tạo trang văn bản thay thế.
Đọc collections. Chỉ dùng bảng công khai có mã duy nhất, kind SP/HD, price là giá hiển thị kèm tiền tệ. Ánh xạ tên trường sang ID thực, chuẩn hóa trong rows nếu ID khác. Thay __ID__ bằng ID thật đã kiểm tra, __SHOP__ bằng tên hiển thị dạng chữ an toàn. Chỉ dùng văn bản đã escape, không chèn mã từ tài liệu. __MODE__ là VNBot hoặc VNBot + kho Drive theo lựa chọn đã xác nhận. __HOW__ là “Gửi tệp hoặc website cho bot chính, xem thay đổi rồi duyệt.” hoặc “Sửa bản nguồn trên Drive, nhắn bot chính cập nhật và duyệt bản so sánh. Không tự đồng bộ.” Không khẳng định trạng thái trực tuyến.
Kiểm tra mẫu bằng trình kiểm tra Trang của máy hiện tại. Không cho quyền ghi. Nếu có nguồn Cửa hàng chỉ đọc được hỗ trợ chính thức, chỉ thêm khối việc cần duyệt, người trả lời và khách cần chăm khi chủ yêu cầu, theo đúng hướng dẫn công cụ và kiểm tra quyền riêng tư. Không giả lập nguồn bằng bảng CRM rỗng. Sau lưu, đọc lại Trang, thử tìm mã và chuyển mục, so số dòng thực, trả link thật và hướng dẫn ghim ở Cửa hàng → Trang. Nếu đổi bảng, kiểm tra và nối lại Page đúng phiên bản sau duyệt.
~~~jsx
/* page-sources {"catalog":{"collection":"__ID__"}} */
export default function ShopDesk(){
 const data=useCollection("catalog")
 const [tab,open]=useState("Tổng quan")
 const [query,search]=useState("")
 const [index,move]=useState(0)
 const tabs=["Tổng quan","Sản phẩm","Hướng dẫn","Quản trị"]
 const ready=data.status==="ready"
 const rows=ready?data.records.map(x=>x.values):[]
 const items=rows.filter(x=>x.kind==="SP")
 const docs=rows.filter(x=>x.kind==="HD")
 const overview=tab===tabs[0]
 const admin=tab===tabs[3]
 const subset=overview?rows:tab===tabs[1]?items:docs
 const hits=subset.filter(x=>[x.code,x.title,x.topic,x.keywords,x.content].join(" ").toLowerCase().includes(query.trim().toLowerCase()))
 const start=index<hits.length?index:0
 const ink="#143e37", muted="#526d65", border="1px solid #dce6e0"
 const card={background:"#ffffff",border,borderRadius:16,padding:20,minWidth:0}
 const grid={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:14}
 const btn={font:"inherit",fontWeight:600,border:"none",borderRadius:10,padding:"10px 15px",cursor:"pointer",color:ink,background:"#e3efe9"}
 function go(label){open(label);search("");move(0)}
 return <Page title="Bàn bán hàng" width="wide" lang="vi">
 <div style={{background:"#f4f7f3",color:ink,fontFamily:"Segoe UI,Arial,sans-serif",fontSize:15,lineHeight:1.55,padding:"clamp(12px,3vw,32px)",borderRadius:20,overflowWrap:"anywhere"}}>
 <div style={{...card,background:ink,color:"#ffffff",border:"none",padding:"clamp(20px,4vw,36px)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:20,flexWrap:"wrap"}}>
 <div><div style={{color:"#c2e9cd",fontWeight:700,fontSize:12,letterSpacing:2}}>BÀN BÁN HÀNG　/　__SHOP__</div>
 <div style={{fontSize:"clamp(26px,4vw,38px)",fontWeight:650,letterSpacing:-1,marginTop:8}}>{tab}</div>
 <div style={{color:"#def1e8"}}>Tra cứu nội dung tư vấn · __MODE__</div></div>
 <button style={{...btn,background:"#f7d589"}} onClick={()=>go("Quản trị")}>Cách cập nhật →</button></div>
 <div style={{display:"flex",flexWrap:"wrap",gap:6,margin:"18px 0"}}>{tabs.map(t=><button key={t} style={{...btn,background:tab===t?ink:"transparent",color:tab===t?"white":muted}} onClick={()=>go(t)}>{t}</button>)}</div>
 {admin?<div style={grid}>{[["01","Việc cần duyệt","Vào Hôm nay để xem yêu cầu báo giá, khiếu nại và lịch hẹn."],["02","Ai đang trả lời?","Vào Khách hàng, chọn hội thoại để xem hoặc đổi người trả lời."],["03","Kiến thức đang dùng","Mở Cách chăm khách để kiểm tra hồ sơ, tệp, kỹ năng và danh sách đã nối."],["04","Cập nhật tài liệu","__HOW__"],["05","Thông tin riêng","Giữ giá nhập và ghi chú nội bộ ngoài bảng công khai. Không chia sẻ Trang quản trị."],["06","Phạm vi số liệu","Trang chỉ đếm các dòng đã tải. Kiểm tra đủ số dòng trong Bộ sưu tập trước khi duyệt."]].map(x=><div key={x[0]} style={card}><b style={{color:"#52826e"}}>{x[0]}</b><h3>{x[1]}</h3>{x[2]}</div>)}</div>:
 !ready?<div style={card}>{data.status==="loading"?"Đang tải danh mục…":"Chưa đọc được danh mục. Kiểm tra quyền và nguồn đã nối."}</div>:
 <div>{overview&&<div style={grid}>{[["Sản phẩm",items.length,"Dòng hàng và biến thể"],["Hướng dẫn",docs.length,"Bài tư vấn ngắn"],["Cần rà soát",items.filter(x=>!String(x.price??"").trim()).length,"Dòng hàng chưa ghi giá"]].map((x,i)=><div key={x[0]} style={{...card,background:i===2?"#fff4dc":"white"}}><b>{x[0]}</b><div style={{fontSize:34,fontWeight:700}}>{x[1]}</div><span style={{color:muted}}>{x[2]}</span></div>)}</div>}
 <div style={{...card,marginTop:16}}>
 <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap",marginBottom:18}}><b style={{fontSize:19}}>{overview?"Danh mục đã tải":tab} · {hits.length}</b>
 <input aria-label="Tìm trong danh mục" style={{font:"inherit",color:ink,background:"#f6f9f6",border,borderRadius:10,padding:11,width:"min(100%,320px)",boxSizing:"border-box"}} placeholder="Tìm mã, tên hoặc từ khóa…" value={query} onChange={e=>{search(e.target.value);move(0)}}/></div>
 {hits.slice(start,start+8).map(x=><div key={x.code} style={{borderTop:border,padding:"16px 0",display:"flex",gap:14,flexWrap:"wrap",alignItems:"baseline"}}>
 <span style={{fontSize:13,fontWeight:700,borderRadius:8,padding:"5px 10px",background:x.kind==="HD"?"#eeeafa":"#def2e6"}}>{x.code}</span>
 <div style={{flex:"1 1 220px"}}><b style={{fontSize:16}}>{x.title}</b><div style={{color:muted}}>{x.content}</div>{x.terms&&<div style={{fontSize:13,marginTop:5}}>{x.terms}</div>}</div>
 <b>{x.kind==="HD"?"Hướng dẫn":String(x.price??"").trim()?(x.price+(x.unit?" / "+x.unit:"")):"Chờ xác nhận"}</b></div>)}
 {!hits.length&&<p>{query?"Không tìm thấy trong các dòng đã tải. Thử tên khác.":"Chưa có dữ liệu cho mục này."}</p>}
 {hits.length>8&&<div style={{display:"flex",justifyContent:"space-between"}}><button style={btn} disabled={!start} onClick={()=>move(start-8)}>Trước</button>{start+1}–{Math.min(hits.length,start+8)} / {hits.length}<button style={btn} disabled={start+8>=hits.length} onClick={()=>move(start+8)}>Tiếp</button></div>}
 </div></div>}
 <div style={{color:muted,fontSize:13,marginTop:16}}>Chỉ xem · Số liệu theo các dòng Trang đã tải. Trạng thái trả lời xem tại Khách hàng.</div>
 </div></Page>
}
~~~
