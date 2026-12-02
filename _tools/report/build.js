// 用法：node _tools/report/build.js data.json 輸出資料夾
const fs=require('fs'),path=require('path');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,AlignmentType,LevelFormat,Footer,PageNumber,ExternalHyperlink}=require('docx');
const posts=JSON.parse(fs.readFileSync(process.argv[2]));const OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
const F='Microsoft JhengHei';
const styles={default:{document:{run:{font:F,size:22}}},paragraphStyles:[
 {id:'Title',name:'Title',basedOn:'Normal',run:{font:F,size:40,bold:true,color:'8C1C13'},paragraph:{spacing:{before:0,after:120},keepNext:true}},
 {id:'Heading1',name:'Heading 1',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:32,bold:true,color:'8C1C13'},paragraph:{spacing:{before:240,after:120},keepNext:true,outlineLevel:0}},
 {id:'Heading2',name:'Heading 2',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:28,bold:true,color:'1D1A17'},paragraph:{spacing:{before:280,after:100},keepNext:true,outlineLevel:1}},
 {id:'Heading3',name:'Heading 3',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:24,bold:true,color:'3A3632'},paragraph:{spacing:{before:200,after:80},keepNext:true,outlineLevel:2}},
 {id:'Heading4',name:'Heading 4',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font:F,size:22,bold:true,color:'5A524A'},paragraph:{spacing:{before:160,after:60},keepNext:true,outlineLevel:3}}]};
const numbering={config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]};
const P=(t,o={})=>new Paragraph({spacing:{after:100,line:320},...o,children:[new TextRun({text:t,font:F,...(o.run||{})})]});
const H=[HeadingLevel.HEADING_1,HeadingLevel.HEADING_2,HeadingLevel.HEADING_3,HeadingLevel.HEADING_4];
const footer=new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],size:18,font:F,color:'7A7068'})]})]});
(async()=>{for(const p of posts){
 const name=(p.title.split('｜')[0]||p.h1).replace(/[\\/:*?"<>|]/g,'');const ch=[];let skipped=false;
 ch.push(new Paragraph({style:'Title',children:[new TextRun({text:p.h1||p.title,font:F})]}));
 ch.push(P('網頁標題：'+p.title,{run:{size:18,color:'7A7068'},spacing:{after:40}}));
 ch.push(new Paragraph({spacing:{after:200},children:[new TextRun({text:'網址：',font:F,size:18,color:'7A7068'}),new ExternalHyperlink({link:p.url,children:[new TextRun({text:p.url,style:'Hyperlink',font:F,size:18})]})]}));
 for(const [k,t] of p.blocks){if(['複製','複製網址','複製連結'].includes(t))continue;
  if(/^h[1-5]$/.test(k)){const n=+k[1];if(n===1&&!skipped){skipped=true;continue}ch.push(new Paragraph({heading:H[Math.max(1,Math.min(3,n-1))],children:[new TextRun({text:t,font:F})]}))}
  else if(k==='li')ch.push(new Paragraph({numbering:{reference:'b',level:0},spacing:{after:60,line:300},children:[new TextRun({text:t,font:F})]}));
  else ch.push(P(t));}
 const doc=new Document({creator:'華南期貨',title:name,styles,numbering,sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1300,bottom:1300,left:1300,right:1300}}},footers:{default:footer},children:ch}]});
 fs.writeFileSync(path.join(OUT,name+'.docx'),await Packer.toBuffer(doc));console.log('wrote',name+'.docx');}})();
