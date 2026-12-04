process.on('uncaughtException',err=>{console.error('ASYNC UNCAUGHT',err.name,err.message);process.exitCode=1});
process.on('unhandledRejection',err=>{console.error('ASYNC REJECTION',err?.name,err?.message);process.exitCode=1});
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const html=fs.readFileSync('index.html','utf8');
const packs=fs.readFileSync('lesson-packs-08-10.js','utf8');
const lesson11=fs.readFileSync('lesson-pack-11.js','utf8');
const lesson12=fs.readFileSync('lesson-pack-12.js','utf8');
const lesson13=fs.readFileSync('lesson-pack-13.js','utf8');
const ui=fs.readFileSync('lesson-ui-08-10.js','utf8');
const app=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).filter(Boolean).at(-1);
assert(app,'Main inline script not found');
const errors=[];
const dom=new JSDOM(html,{url:'https://example.test',runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window;w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.HTMLMediaElement.prototype.load=()=>{};
const fakeDB={transaction:()=>({objectStore:()=>({get:()=>{let req={result:undefined};setTimeout(()=>req.onsuccess?.(),0);return req}})})};w.indexedDB={open:()=>{const req={result:fakeDB};setTimeout(()=>req.onsuccess?.(),0);return req}};
w.addEventListener('error',e=>errors.push(e.error||e.message));
w.eval(packs);w.eval(lesson11);w.eval(lesson12);w.eval(lesson13);w.eval(ui);w.eval(app);
const document=w.document;
assert.equal(document.querySelectorAll('#lessonList .lesson').length,18);
for(let n=8;n<=13;n++){
  document.querySelectorAll('#lessonList .lesson')[n-1].click();
  assert.equal(document.getElementById('lessonSwitch').value,String(n),'switch lesson '+n);
  assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('Bài '+n),'heading '+n);
  w.page('vocab');
  assert(document.querySelectorAll('#words .vocabrow').length>=35,'vocab rows '+n);
  w.page('grammar');
  assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'grammar '+n);
  w.page('workbook');
  const content=document.getElementById('l2body').textContent;
  assert(content.includes('Câu 14'),'listening '+n);
  assert(content.includes(n>=11?'Câu 28':'阅读 28'),'reading '+n);
  assert(content.includes('Câu 31'),'writing '+n);
  if(n===13){
    assert(content.includes('đáp án chính thức')||content.includes('Đáp án đọc hiểu'),'lesson 13 official key shown');
    assert(content.includes('không phải bài đọc nguyên văn'),'lesson 13 source limitation shown');
    w.page('progress');
    assert(document.getElementById('progressInfo').textContent.includes('13 / 18'),'13 lessons progress');
    w.page('workbook');
  }
  if(n>=11&&n<=12){
    assert(content.includes('Câu 15'),'cloze lesson '+n);
    assert(content.includes('Câu 19'),'original lesson '+n+' reading');
    const q19=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 19'));
    assert(q19,'lesson '+n+' question 19 present');
    q19.querySelector('.wbChoices button').click();
    [...q19.querySelectorAll('button')].find(x=>x.textContent==='Kiểm tra').click();
    assert(q19.textContent.includes('Dịch đoạn'),'wrong answer shows translation');
    assert(document.querySelectorAll('#l2body mark').length>0,'highlight evidence');
    w.page('audio');
    assert(document.getElementById('dictReference').value.length>400,'dictation full passage');
    w.page('progress');
    assert(document.getElementById('progressInfo').textContent.includes('13 / 18'),'lesson '+n+' progress');
  }
  w.page('review');
  assert(document.getElementById('l2body').textContent.includes('flashcard'),'flashcards '+n);
}
document.querySelectorAll('#lessonList .lesson')[0].click();w.page('vocab');assert(document.querySelectorAll('#words .vocabrow').length>10,'lesson 1 stays available');
assert.equal(errors.length,0,'Browser script errors: '+errors.map(String).join('; '));
console.log('ZHIYU smoke test passed: lessons 1 and 8-13, navigation, vocab, grammar, workbook, reading, writing, review.');
