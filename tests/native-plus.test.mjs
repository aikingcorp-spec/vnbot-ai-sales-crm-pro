import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const read = p => readFileSync(new URL("../"+p,import.meta.url),"utf8").replaceAll("\r\n","\n");
const manifest=JSON.parse(read("plugin.json"));
const cmd=n=>read("commands/"+n+".md");
const skill=n=>read("skills/"+n+"/SKILL.md");
const plan=cmd("nang-cao");
const dashboard=read("page/ban-hang.jsx");
const contains=(s,...terms)=>terms.forEach(t=>assert(s.includes(t),"missing "+t));
const groups=["Săn cơ hội","Chăm khách","Điều phối","Quản lý","Sáng tạo","Tự học","Quản lý chi phí AI"];
const menu=s=>s.split("\n").filter(l=>/^> [1-7]\. /.test(l));

test("RC7 VNBot workflow has valid references, approvals and no executable plugin server",()=>{
 const {examples,workflow}=manifest.extensions.vnbot;
 assert.equal(manifest.version,"3.0.0-rc.7");
 assert.equal(workflow.skill,"nang-cao");
 assert(!workflow.server);
 assert(examples.length>0&&examples.length<=3&&examples.every(s=>s.length<=160));
 const data=new Set(workflow.inputs), ids=new Set();
 for (const step of workflow.steps){
   assert(step.needs.every(n=>data.has(n)));
   assert(!data.has(step.output)&&!ids.has(step.id));
   assert(step.accept.length>0&&step.accept.length<=400);
   data.add(step.output);ids.add(step.id);
 }
 assert.deepEqual(workflow.steps.map(s=>s.kind),["guide","guide","guide","approval","guide"]);
 assert.deepEqual([...ids],["eligibility","choose","preview","consent","verify"]);
 assert(Buffer.byteLength(plan+JSON.stringify(workflow))<99000);
});
test("Both entry points offer the identical seven choices once and only after verification",()=>{
 const expected=menu(plan);
 assert.equal(expected.length,7);
 groups.forEach((g,i)=>{
   assert(expected[i].startsWith("> "+(i+1)+". "));
   contains(expected[i],"**"+g+"**");
   contains(plan,"## "+(i+1)+" · "+g+"\n");
 });
 for (const name of ["ho-so-tro-ly","cai-ban-hang"]){
   const s=cmd(name);
   assert.deepEqual(menu(s),expected);
   assert(s.indexOf("Kiểm tra lại cả hai ô")<s.indexOf(expected[0]));
   contains(s,"đang chờ một trong hai ô","chỉ sửa hồ sơ","đã từ chối","cả 7","để sau");
   assert(!s.slice(0,s.indexOf("### Mời nâng cao")).includes(expected[0]));
 }
 contains(plan,"cả bảy","không đồng nghĩa bật","không đọc, ghi","một quyết định mỗi lượt");
});
test("Real bot settings and simulated sessions remain separate",()=>{
 for(const name of ["cai-ban-hang","ho-so-tro-ly","nang-cao"]){
  contains(cmd(name),"xác nhận buổi thử giả","hai ô hồ sơ giả","Không dùng kết quả giả","không gọi công cụ");
 }
 assert(!cmd("cai-ban-hang").includes("Chưa đạt hoặc chỉ mô phỏng"));
 contains(plan,"Đọc shop_care","guide ≤ 8.000","files ≤ 20","skills ≤ 6","Nếu không khác","không thử ghi lại mù","Không tự gỡ kỹ năng khác");
});
test("Customer-facing skills stay within the suggested budget, without owner tools",()=>{
 const pack=readdirSync(new URL("../skills",import.meta.url)).map(skill);
 assert.equal(pack.length,6);
 assert(pack.join("").length<15000);
 assert.doesNotMatch(pack.join(""),/\b(shop_setup|shop_customer|update_bot|shop_care|shop_overview|message_customer|schedule_create|schedule_cancel|schedule_update|search_history|save_page|save_collection)\b/);
});
test("Stage labels are consistent across shop instructions, seller and the dashboard",()=>{
 const s=skill("consultative-sales-discovery");
 const labels=JSON.parse(dashboard.match(/const stages=(\[.*\])/)[1]);
 assert.equal(labels.length,10);
 for(const l of labels.slice(0,8)){contains(s,"- "+l+" ·");contains(plan,l)}
 for(const m of ["Cơ hội = RÕ","Cơ hội = ĐỦ"]){contains(plan,m);contains(s,m)}
 contains(s,"note_customer","30 ký tự","400 ký tự","300 ký tự","không ghi đè");
});
test("Each supported cadence is an alternative approved follow-up, not a scheduled campaign",()=>{
 const s=skill("sales-next-step");
 for (const delay of ["1","3","7","THEO KHÁCH"]){
   contains(plan,"Hẹn khách = "+delay+"”");contains(s,"Hẹn khách = "+delay+"”");
 }
 contains(s,"ask_shop","kind follow_up","send_at","draft","+07:00","30 ngày","08:00","21:00","chưa hẹn","không hứa đã xếp lịch","chủ shop duyệt từng lần");
 contains(plan,"suggest_follow_ups=true","Không dùng schedule_create để chăm riêng","sau duyệt","tiếp quản");
});
test("A pending ticket, order and admin delivery have independent boundaries",()=>{
 const s=skill("pricing-gate-and-handoff");
 contains(s,"[HT]","[NV]","[DH]","không tạo giao dịch","không nhân đôi","Không đặt send_at","không nói đã tạo mới");
 contains(cmd("phieu-ho-tro"),"không gửi nội dung từng phiếu","ID thật","Không tự gửi lại","đúng đích này");
});
function schedule(n){return JSON.parse(cmd(n).split("~~~json\n")[1].split("\n~~~")[0])}
test("Group reporting is recurring, group-only, aggregate and explicitly approved",()=>{
 const s=cmd("bao-cao-nhom"),a=schedule("bao-cao-nhom");
 assert.equal(a.groupReport,true);assert.equal(a.inChat,false);
 assert.equal(a.postToGroup,"<ID nhóm nội bộ đã duyệt>");
 assert(!a.sendToMessagingApp&&!a.watch&&!a.on);
 assert.equal(a.cron,"0 17 * * *");
 assert.equal(a.timezone,"Asia/Ho_Chi_Minh");
 contains(a.prompt,"<ID kênh nguồn>","shop_overview","Không nêu tên","Không tệp","không tự thử lại");
 contains(s,"15 phút","schedule_list","schedule_create","schedule_cancel","routineId","duyệt thẻ","group=true","không tự tạo","không gửi");
});
test("Learning has no group post and the scheduled prompt reads summaries only",()=>{
 const s=cmd("ra-soat"),a=schedule("ra-soat");
 assert(a.inChat&&!a.sendToMessagingApp&&!a.postToGroup&&!a.groupReport);
 assert.equal(a.cron,"0 9 * * 1");
 contains(a.prompt,"shop_overview","<ID kênh nguồn>","waiting","recent","mở lịch sử");
 assert.doesNotMatch(a.prompt,/message_customer|search_history|shop_setup/);
 contains(s,"scope my_chats","Không tự ghi FAQ","schedule_list","schedule_cancel","routineId");
});
test("Catalogue, incoming document and opt-in image generation use distinct routes",()=>{
 const s=skill("product-advisor");
 for(const m of ["Đọc tài liệu khách = KHI KHÁCH NHỜ","Catalogue đã duyệt = ","Minh họa AI = THEO YÊU CẦU"]){contains(plan,m);contains(s,m)}
 contains(s,"read_customer_file","Không hứa đọc PDF","send_shop_file","make_customer_image","use_their_photos mặc định false","shop_photos","Ảnh AI minh họa");
 assert.equal((s.match(/make_customer_image/g)||[]).length,1);
});
test("Settings include verification aliases, quota bounds and off-state protection",()=>{
 for(const pair of ["replies_a_day → repliesADay","pictures_a_day → picturesADay","pictures_per_customer → picturesPerCustomerADay","new_customers → newCustomers","read_every_reply → ownerReadsReplies","suggest_follow_ups → suggestsFollowUps"])contains(plan,pair);
 contains(plan,"1–2.000","không vượt tổng kênh","answersCustomers=false giữ tắt","Không tự hạ mức kiểm duyệt","không cam kết trần tiền");
});
test("Dashboard independently opts into three owner sections and never treats creation as due time",()=>{
 for(const f of ["leadDesk","careDesk","ticketDesk"]){
   contains(dashboard,"const "+f+"=false");
   contains(cmd("trang-ban-hang").split("~~~jsx")[0],f+"=true");
 }
 contains(dashboard,'x.kind==="follow_up"',"Giờ trên bảng là lúc tạo","Nhãn khác","Chưa có nhãn","Dừng liên hệ");
 assert.doesNotMatch(dashboard,/message_customer|schedule_create|shop_setup|\.delete\(|\.insert\(/);
});
