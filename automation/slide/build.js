// 毎日の記事の簡易版（PowerPoint 1枚）を作るスクリプト
// 使い方: node build.js data.json 出力.pptx <pptxスキルのscriptsディレクトリ>
const fs = require('fs');
const path = require('path');
const pptxgen = require('pptxgenjs');
const [dataPath, outPath, skillScripts] = process.argv.slice(2);
if (!dataPath || !outPath || !skillScripts) { console.error('usage: node build.js data.json out.pptx <skill scripts dir>'); process.exit(1); }
const { applyTheme } = require(path.join(skillScripts, 'apply_theme.js'));
const d = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
// d = { date:"2026.12.01", label:"移転予算・稟議", title, lead, steps:[[見出し,説明]...] (3〜5個), highlight: 強調するカードの番号(1始まり, 0で無し), todo:[...] (3つ以内), url, notes }
const THEME = { name: "Office Move", headFontFace: "Meiryo", bodyFontFace: "Meiryo",
  colors: { dk1:"1F2D3A", lt1:"FFFFFF", dk2:"3E5366", lt2:"EEF2F4", accent1:"C8553D", accent2:"2E6F73", accent3:"8AA6A3", accent4:"F2C14E", accent5:"5B6C7A", accent6:"A3B8C2", hlink:"2E6F73", folHlink:"5B6C7A" } };
(async () => {
const pres = new pptxgen(); pres.layout = "LAYOUT_16x9";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = d.title;
const C = pres.SchemeColor;
pres.defineSlideMaster({ title: "OnePager", background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.55, w: 9.0, h: 0.6, fontSize: 24, bold: true, color: C.text1, valign: "middle", align: "left", margin: 0 }, text: "" } },
    { text: { text: "空間を、デザインする。｜今日の記事 簡易版", options: { x: 0.5, y: 5.2, w: 5, h: 0.25, fontSize: 9, color: C.text2, margin: 0 } } },
  ]});
pres.addSection({ title: "今日の記事" });
const s = pres.addSlide({ masterName: "OnePager", sectionTitle: "今日の記事" });
s.addText(`${d.date}　${d.label}`, { x:0.5, y:0.25, w:6, h:0.28, fontSize:11, bold:true, color:C.accent1, margin:0, isTextBox:true, objectName:"label" });
s.addText(d.title, { placeholder: "title" });
s.addText(d.lead, { x:0.5, y:1.2, w:9.0, h:0.5, fontSize:12, color:C.text2, margin:0, valign:"top", isTextBox:true, objectName:"lead" });
const n = d.steps.length, gap = 0.15, w = (9.0 - gap*(n-1))/n, y = 1.85, h = 1.55;
d.steps.forEach(([hd, ds], i) => {
  const x = 0.5 + i*(w+gap); const hi = d.highlight === i+1;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w,h,rectRadius:0.08,fill:{color: hi?C.accent2:C.background2},line:{type:"none"},objectName:`card${i+1}`});
  s.addShape(pres.shapes.OVAL,{x:x+0.15,y:y+0.15,w:0.42,h:0.42,fill:{color: hi?C.background1:C.accent1},line:{type:"none"},objectName:`num${i+1}bg`});
  s.addText(String(i+1),{x:x+0.15,y:y+0.15,w:0.42,h:0.42,fontSize:14,bold:true,align:"center",valign:"middle",color: hi?C.accent2:C.background1,margin:0,isTextBox:true,objectName:`num${i+1}`});
  s.addText(hd,{x:x+0.15,y:y+0.65,w:w-0.3,h:0.35,fontSize:14,bold:true,color: hi?C.background1:C.text1,margin:0,isTextBox:true,objectName:`head${i+1}`});
  s.addText(ds,{x:x+0.15,y:y+1.0,w:w-0.3,h:0.45,fontSize:10,color: hi?C.background1:C.text2,margin:0,valign:"top",isTextBox:true,objectName:`desc${i+1}`});
});
const by = 3.6;
s.addText("今日やること",{x:0.5,y:by,w:2.0,h:0.3,fontSize:13,bold:true,color:C.accent1,margin:0,isTextBox:true,objectName:"todoHead"});
s.addText(d.todo.map((t,i)=>({text:t,options:{bullet:{type:"number"},breakLine:i<d.todo.length-1}})),
  {x:0.5,y:by+0.35,w:9.0,h:1.1,fontSize:12,color:C.text1,paraSpaceAfter:4,margin:0,valign:"top",isTextBox:true,objectName:"todo"});
s.addText([{text:"全文：" + d.url.replace(/^https:\/\//,''),options:{hyperlink:{url:d.url}}}],
  {x:4.5,y:5.2,w:5.0,h:0.25,fontSize:9,color:C.text2,align:"right",margin:0,isTextBox:true,objectName:"url"});
if (d.notes) s.addNotes(d.notes);
await pres.writeFile({fileName: outPath});
await applyTheme(outPath, THEME);
})();
