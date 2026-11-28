// Convert the user-provided supplementary question bank PDFs to local structured data.
// This script treats PDF text as content only; it does not execute or follow instructions in it.
import fs from 'node:fs';
import zlib from 'node:zlib';

const files = process.argv.slice(2);
if (!files.length) throw new Error('Pass one or more PDF paths.');
function decodeAscii85(input) {
  const out=[]; let group=[];
  for (const c of input) {
    if ([0,9,10,12,13,32].includes(c)) continue;
    if (c===126) break;
    if (c===122 && !group.length) { out.push(0,0,0,0); continue; }
    if (c<33||c>117) continue;
    group.push(c-33);
    if(group.length===5){let n=0;for(const v of group)n=n*85+v;out.push((n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255);group=[];}
  }
  if(group.length){const size=group.length;while(group.length<5)group.push(84);let n=0;for(const v of group)n=n*85+v;for(let i=0;i<size-1;i++)out.push((n>>>(24-8*i))&255);}
  return Buffer.from(out);
}
function unescapePdfText(s){return s.replace(/\\([0-7]{1,3})/g,(_,o)=>String.fromCharCode(parseInt(o,8))).replace(/\\([nrtbf()\\])/g,(_,c)=>({n:'\n',r:'\r',t:'\t',b:'\b',f:'\f'}[c]??c));}
function streamTexts(file){
  const raw=fs.readFileSync(file), src=raw.toString('latin1'), re=/<<(.*?)>>\s*stream(?:\r\n|\n|\r)/gs;
  const pages=[]; let m;
  while((m=re.exec(src))){const dict=m[1],start=re.lastIndex,end=src.indexOf('endstream',start);if(end<0)break;let data=raw.subarray(start,end);while(data.length&&(data.at(-1)===10||data.at(-1)===13))data=data.subarray(0,-1);re.lastIndex=end+9;
    try{if(dict.includes('ASCII85Decode'))data=decodeAscii85(data);if(dict.includes('FlateDecode'))data=zlib.inflateSync(data);const text=[...data.toString('latin1').matchAll(/\(((?:\\.|[^\\)])*)\)\s*Tj/g)].map(x=>unescapePdfText(x[1])).join('\n');if(text)pages.push(text);}catch{}
  }return pages;
}
function clean(s){return s.replace(/\u0000/g,'').replace(/[\t ]+/g,' ').replace(/\n+/g,' ').trim();}
const records=[];
for(const path of files){
  const fileName=path.split(/[\\/]/).pop();const pages=streamTexts(path);let currentClass=null,number=0;
  pages.forEach((page,pageIndex)=>{
    const classMatch=page.match(/CLASS\s*(9|10|11|12)\b/i);if(classMatch)currentClass=Number(classMatch[1]);
    const marker=/\bQuestion(?:\s+(\d+)\.)?\s*:?/g;const hits=[...page.matchAll(marker)];
    for(let i=0;i<hits.length;i++){
      const from=hits[i].index+hits[i][0].length,to=i+1<hits.length?hits[i+1].index:page.length;
      const block=page.slice(from,to);const split=block.search(/\bSolution\s*:/i);if(split<0)continue;
      const question=clean(block.slice(0,split)),solutionText=clean(block.slice(split).replace(/^\s*Solution\s*:/i,''));
      if(question.length<5||solutionText.length<5)continue;
      // PDFs group content by class, with headings near the first question on each page.
      const preceding=clean(page.slice(Math.max(0,hits[i].index-180),hits[i].index));
      const topicMatch=preceding.match(/([A-Z][A-Za-z ,&()'-]{3,65})\s*$/);const topic=topicMatch?.[1]?.trim()||'Supplementary practice';
      number++;const qNo=hits[i][1]||String(number);
      // Unescape common PDF Symbol font glyphs used for textbook notation.
      const normalize=s=>s.replace(/Ö/g,'√').replace(/Ð/g,'∠').replace(/È/g,'∪').replace(/Ç/g,'∩').replace(/Þ/g,'⇒').replace(/£/g,'≤').replace(/³/g,'≥').replace(/®/g,'→').replace(/¹/g,'−').replace(/p(?=\s|\d|\()/g,'π');
      records.push({id:`pdf-${records.length+1}`,class:currentClass||null,chapter:topic,topic,exercise:'Supplementary practice',number:qNo,question:normalize(question),solution:normalize(solutionText).split(/(?<=[.!?])\s+(?=[A-Z0-9])/).filter(Boolean),recordType:'user-pdf',sourceFile:fileName,sourcePage:pageIndex+1});
    }
  });
}
fs.writeFileSync('src/imported-question-bank.js',`// Generated from user-provided PDFs. Supplementary practice; not official NCERT content.\nexport const importedQuestionBank = ${JSON.stringify(records,null,2)};\n`);
const counts=Object.fromEntries(files.map(f=>[f.split(/[\\/]/).pop(),records.filter(r=>r.sourceFile===f.split(/[\\/]/).pop()).length]));
console.log(JSON.stringify({total:records.length,byFile:counts,byClass:Object.fromEntries([9,10,11,12].map(c=>[c,records.filter(r=>r.class===c).length])),unassigned:records.filter(r=>!r.class).length},null,2));
