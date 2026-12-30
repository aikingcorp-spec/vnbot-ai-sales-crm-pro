import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, readdirSync} from "node:fs";

const read = p=>readFileSync(new URL("../"+p,import.meta.url),"utf8").replaceAll("\r\n","\n");
const command = n=>read("commands/"+n+".md");
const jsx = read("page/ban-hang.jsx");

test("Plugin has six owner commands and six sales skills with unique names",()=>{
  const seen=new Set();
  for(const dir of ["commands","skills"]){
    const entries=readdirSync(new URL("../"+dir,import.meta.url)).filter(x=>!x.startsWith("."));
    assert.equal(entries.length,6);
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
  assert.doesNotMatch(skill,/https?:\/\/|shop_setup|make_customer_image/);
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
