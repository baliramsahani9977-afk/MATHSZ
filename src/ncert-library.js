import { ncertContent } from './data.js';
import { workedExamples } from './worked-examples.js';
import { importedQuestionBank } from './imported-question-bank.js';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const steps=s=>Array.isArray(s)?s.map(x=>typeof x==='string'?x:(x.explanation||x.step||'')).filter(Boolean):[];
const bank=[
  ...importedQuestionBank,
  ...workedExamples.map(q=>({...q,recordType:'original'})),
  ...ncertContent.map(q=>({...q,recordType:'ncert'}))
];
const searchable=q=>`${q.class||''} ${q.chapter||''} ${q.topic||''} ${q.exercise||''} ${q.number||''} ${q.question||''} ${steps(q.solution).join(' ')}`.toLowerCase();

function searchInput(value){return `<label class="searchbox ncert-search"><span>⌕</span><input data-ncert-question-search value="${esc(value)}" placeholder="Search any maths question or topic across Classes 9–12…" aria-label="Search all mathematics questions"></label>`;}
function provenance(q){
  if(q.recordType==='user-pdf')return `<span class="badge">SUPPLEMENTARY · USER-PROVIDED PDF</span><p class="help-text">Source: ${esc(q.sourceFile)}, page ${esc(q.sourcePage)}. This is supplementary practice content, not an official NCERT solution.</p>`;
  if(q.recordType==='original')return `<span class="badge">MATHSZ ORIGINAL EXAMPLE</span><p class="help-text">An original worked example, not an official NCERT question.</p>`;
  return `<span class="badge">LOCAL NCERT RECORD</span>`;
}
function detail(q,query){
  const solution=steps(q.solution);
  return `<div class="view-header solution-heading"><div><div class="eyebrow">CLASS ${esc(q.class||'—')} · ${esc(q.topic||q.chapter||'MATHEMATICS')}</div><h1 class="page-heading">Question ${esc(q.number||'')}</h1><p class="subheading">${esc(q.exercise||'Question bank')}</p></div><button class="btn soft" data-library-back>Back to results</button></div>${searchInput(query)}<article class="ncert-question">${provenance(q)}<h2>Question</h2><p class="ncert-question-text">${esc(q.question)}</p><h3>Solution</h3>${solution.length?`<ol>${solution.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:`<p class="help-text">A solution has not been imported for this question yet.</p>`}</article>`;
}
export function ncertLibraryView(searchTerm='',selectedId=''){
  const term=String(searchTerm||'').trim(), selected=bank.find(q=>q.id===selectedId);
  if(selected)return detail(selected,term);
  const found=term?bank.filter(q=>searchable(q).includes(term.toLowerCase())):[];
  const results=found.map(q=>`<button class="chapter-row source-row question-result" data-open-question="${esc(q.id)}"><span class="class-pill">CLASS ${esc(q.class||'—')}</span><div><div class="row-title">${esc(q.question)}</div><div class="row-sub">${esc(q.topic||q.chapter||'Mathematics')} · ${esc(q.exercise||'Question')} · ${q.recordType==='user-pdf'?'Supplementary PDF':q.recordType==='original'?'MATHSZ original':'NCERT record'}</div></div><span class="row-arrow">Open</span></button>`).join('');
  const body=term?found.length?`<div class="list-card ncert-chapters">${results}</div>`:`<section class="panel empty-state"><div class="empty-icon">⌕</div><h3>No matching questions found</h3><p>Try a different word, expression, topic, or class number.</p></section>`:`<section class="panel empty-state"><div class="empty-icon">Q</div><h3>Search the full question bank</h3><p>${bank.length} local questions and worked examples are searchable across Classes 9–12. Enter a question phrase, topic, or mathematical term to begin.</p></section>`;
  return `<div class="view-header"><div><div class="eyebrow">LEARNING LIBRARY · CLASSES 9–12</div><h1 class="page-heading">Search mathematics questions</h1><p class="subheading">Find a question and open its solution here in MATHSZ.</p></div><button class="btn green" data-export-maths-pdf>Print / Save PDF</button></div>${searchInput(term)}${term?`<div class="section-head"><h2>${found.length} result${found.length===1?'':'s'}</h2></div>`:''}${body}<p class="help-text">Supplementary PDF records are identified with their source page. They are not represented as official NCERT solutions.</p>`;
}
