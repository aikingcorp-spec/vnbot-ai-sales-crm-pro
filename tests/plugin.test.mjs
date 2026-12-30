import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, readdirSync} from "node:fs";

const read = p=>readFileSync(new URL("../"+p,import.meta.url),"utf8").replaceAll("\r\n","\n");
const command = n=>read("commands/"+n+".md");
const jsx = read("page/ban-hang.jsx");

test("Plugin has nine owner commands and six sales skills with unique names",()=>{
  const seen=new Set();
  for(const dir of ["commands","skills"]){
    const entries=readdirSync(new URL("../"+dir,import.meta.url)).filter(x=>!x.startsWith("."));
    assert.equal(entries.length,dir==="commands"?9:6);
    for(const x of entries){
      const text=read(dir+"/"+x+(dir==="skills"?"/SKILL.md":""));
      assert.match(text,/^---\n(?:name: [^\n]+\n)?description: .+\n---\n/);
      const key=x.replace(/\.md$/,"");
      if(dir==="skills")assert.equal(text.match(/^name: (.+)$/m)?.[1],key);
      assert(!seen.has(key));seen.add(key);
      assert(Buffer.byteLength(text)<100000);
    }
  }
});
test("Onboarding asks for storage before upload, then image rights and style before saving",()=>{
  const s=command("cai-ban-hang");
  let index=-1;
  for(const label of ["## 1/5","**Nhanh trên VNBot**","**Thêm Google Drive**","Sau lựa chọn","## 2/5","anh-san-pham","## 4/5","Trà xanh","Bàn trực khách","save_collection","## 5/5"]){
    const next=s.indexOf(label,index+1);
    assert(next>index,label);
    index=next;
  }
  assert.match(command("kho-drive"),/Kết nối ứng dụng/);
  assert(command("kho-drive").includes(read("templates/04_DEMO_MEDIA_LIBRARY/MEDIA_LIBRARY.csv").trim()));
});
test("Shop image command keeps separate rights and seller uses file by name",()=>{
  const instructions=command("anh-san-pham");
  for(const term of ["shop_care","shop_setup","20 tệp","read_every_reply","chỉ lập bản nháp","Chỉ Trang","Cho khách"])assert(instructions.includes(term),term);
  const skill=read("skills/product-advisor/SKILL.md");
  assert.match(skill,/send_shop_file với \{"file":/);
  assert.doesNotMatch(skill,/https?:\/\/|shop_setup/);
  const [real,illustration]=skill.split("## Minh họa theo yêu cầu");
  assert.doesNotMatch(real,/make_customer_image/);
  assert.match(illustration,/make_customer_image/);
  assert.match(illustration,/Không thay ảnh thật bằng ảnh dựng/);
  assert.match(skill,/chỉ gọi một lần/);
});
test("Embedded page equals JSX and reads only declared collections",()=>{
  assert.equal(command("trang-ban-hang").split("~~~jsx\n")[1].split("\n~~~")[0],jsx.trimEnd());
  const model=JSON.parse(jsx.split("\n")[0].slice("/* page-sources ".length,-3));
  assert.equal(model.people.collection,"shop-customers");
  assert.equal(model.work.collection,"shop-actions");
  assert.equal(model.catalog.fields.join(","),read("templates/PUBLIC.csv").trim());
  assert(!Object.values(model).some(s=>s.allow));
  assert.doesNotMatch(jsx,/fetch\(|dangerouslySetInnerHTML|localStorage|https?:\/\/|send_shop_file|\.remove\(|\.update\(/);
});

test("Profile confirmation precedes the optional upgrade",()=>{
  const setup=command("cai-ban-hang");
  let last=0;
  for(const marker of ["## 5/5", "🎉 Chúc mừng", "### Hồ sơ nhận việc", "update_bot", "Kiểm tra lại cả hai ô", "### Mời nâng cao"]){
    const n=setup.indexOf(marker,last);
    assert(n>last,marker);last=n;
  }
  const profile=command("ho-so-tro-ly");
  for(const t of ["Chỉ dẫn","Mục đích","instructions_offset","không ghi","chưa đọc được"])assert(profile.includes(t));
  assert(command("nang-cao").includes("xác minh đủ Chỉ dẫn và Mục đích"));
});
test("Ticket option and native boundaries",()=>{
  const policy=read("skills/pricing-gate-and-handoff/SKILL.md");
  for(const s of ["[HT]","[NV]","[DH]","ask_shop","waiting","Hỗ trợ nâng cao đã chọn ="])assert(policy.includes(s));
  assert(!policy.includes("message_customer"));
  assert(jsx.includes("const ticketDesk=false"));
  assert(command("phieu-ho-tro").includes("message_customer"));
  assert(command("nang-cao").includes("Chờ tích hợp"));
});
