process.on('uncaughtException',err=>{console.error('ASYNC UNCAUGHT',err.name,err.message);process.exitCode=1});
process.on('unhandledRejection',err=>{console.error('ASYNC REJECTION',err?.name,err?.message);process.exitCode=1});
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const html=fs.readFileSync('index.html','utf8');
const lessonPack01=fs.readFileSync('lesson-pack-01.js','utf8');
const packs=fs.readFileSync('lesson-packs-08-10.js','utf8');
const lesson23=fs.readFileSync('lesson-listening-02-03.js','utf8');
const lesson11=fs.readFileSync('lesson-pack-11.js','utf8');
const lesson12=fs.readFileSync('lesson-pack-12.js','utf8');
const lesson13=fs.readFileSync('lesson-pack-13.js','utf8');
const lesson14=fs.readFileSync('lesson-pack-14.js','utf8');
const lesson15=fs.readFileSync('lesson-pack-15.js','utf8');
const lesson16=fs.readFileSync('lesson-pack-16.js','utf8');
const lesson17=fs.readFileSync('lesson-pack-17.js','utf8');
const lesson18=fs.readFileSync('lesson-pack-18.js','utf8');
const lesson19=fs.readFileSync('lesson-pack-19.js','utf8');
const lesson20=fs.readFileSync('lesson-pack-20.js','utf8');
const lesson21=fs.readFileSync('lesson-pack-21.js','utf8');
const lesson22=fs.readFileSync('lesson-pack-22.js','utf8');
const lessonPack23=fs.readFileSync('lesson-pack-23.js','utf8');
const lessonPack24=fs.readFileSync('lesson-pack-24.js','utf8');
const lessonPack25=fs.readFileSync('lesson-pack-25.js','utf8');
const lessonPack26=fs.readFileSync('lesson-pack-26.js','utf8');
const lessonPack27=fs.readFileSync('lesson-pack-27.js','utf8');
const lessonPack28=fs.readFileSync('lesson-pack-28.js','utf8');
const lessonPack29=fs.readFileSync('lesson-pack-29.js','utf8');
const lessonPack30=fs.readFileSync('lesson-pack-30.js','utf8');
const lessonPack31=fs.readFileSync('lesson-pack-31.js','utf8');
const lessonPack32=fs.readFileSync('lesson-pack-32.js','utf8');
const lessonPack33=fs.readFileSync('lesson-pack-33.js','utf8');
const lessonPack34=fs.readFileSync('lesson-pack-34.js','utf8');
const lessonPack35=fs.readFileSync('lesson-pack-35.js','utf8');
const lessonPack36=fs.readFileSync('lesson-pack-36.js','utf8');
const ui=fs.readFileSync('lesson-ui-08-10.js','utf8');
const app=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).filter(Boolean).at(-1);
assert(app,'Main inline script not found');
const errors=[];
const dom=new JSDOM(html,{url:'https://example.test',runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window;w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.HTMLMediaElement.prototype.load=()=>{};
const fakeDB={transaction:()=>({objectStore:()=>({get:()=>{let req={result:undefined};setTimeout(()=>req.onsuccess?.(),0);return req}})})};w.indexedDB={open:()=>{const req={result:fakeDB};setTimeout(()=>req.onsuccess?.(),0);return req}};
w.addEventListener('error',e=>errors.push(e.error||e.message));
w.eval(lesson23);w.eval(lessonPack01);w.eval(packs);w.eval(lesson11);w.eval(lesson12);w.eval(lesson13);w.eval(lesson14);w.eval(lesson15);w.eval(lesson16);w.eval(lesson17);w.eval(lesson18);w.eval(lesson19);w.eval(lesson20);w.eval(lesson21);w.eval(lesson22);w.eval(lessonPack23);w.eval(lessonPack24);w.eval(lessonPack25);w.eval(lessonPack26);w.eval(lessonPack27);w.eval(lessonPack28);w.eval(lessonPack29);w.eval(lessonPack30);w.eval(lessonPack31);w.eval(lessonPack32);w.eval(lessonPack33);w.eval(lessonPack34);w.eval(lessonPack35);w.eval(lessonPack36);w.eval(ui);w.eval(app);
const document=w.document;
assert.equal(document.querySelectorAll('#lessonList .lesson').length,36);
assert.equal(document.getElementById('volumeSwitch').value,'upper','default course stays HSK5 Upper');
for(let n of [2,3]){
  for(let part of [1,2]){
    for(let type of ['workbook','textbook']){
      let path='audio/'+type+'/'+String(n).padStart(2,'0')+'-'+part+'.mp3';
      assert(fs.existsSync(path),'lesson '+n+' source audio missing: '+path);
      assert(fs.statSync(path).size>250000,'lesson '+n+' MP3 file too small: '+path);
    }
  }
  document.querySelectorAll('#lessonList .lesson')[n-1].click();
  assert.equal(document.getElementById('lessonSwitch').value,String(n),'lesson switch '+n);
  w.page('workbook');
  const listening=document.querySelectorAll('#l2body .wbQuestion');
  assert(listening.length>=31,'lesson '+n+' workbook >=31 interactive questions');
  const q1=[...listening].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 1 ·'));
  assert(q1,'lesson '+n+' listening question 1 present');
  const part2button=[...document.querySelectorAll('#l2body button')].find(x=>x.textContent.includes('Phần 2 · Câu 7–14'));
  assert(part2button,'workbook part 2 available lesson '+n);
  part2button.click();
  assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/0'+n+'-2.mp3'),'workbook original playback lesson '+n);

  assert(q1.querySelector('strong').textContent.length>15,'lesson '+n+' shows full prompt');
  assert.equal(q1.querySelectorAll('.wbChoices button').length,4,'all A-D options');
  assert([...q1.querySelectorAll('button')].some(b=>b.textContent==='Kiểm tra'),'lesson '+n+' has grading');
  const q14=[...listening].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 14 ·'));
  assert(q14,'lesson '+n+' question 14 present');
  const q28=[...listening].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 28 ·'));
  assert(q28,'lesson '+n+' reading question 28 present');
  assert([...listening].some(el=>el.querySelector('strong')?.textContent.startsWith('Câu 31')),'lesson '+n+' writing question 31');
  q1.querySelector('.wbChoices button').click();
  [...q1.querySelectorAll('button')].find(b=>b.textContent==='Kiểm tra').click();
  assert(q1.textContent.includes(n===2?'Đáp án':'Đáp án'),'lesson '+n+' grades wrong answer');
  assert(document.getElementById('l2body').textContent.includes('Câu 32'),'lesson '+n+' writing 32');
  w.page('audio');
  const textbookBtn=[...document.querySelectorAll('#dictTrackControls button')].find(x=>x.textContent.includes('Phần 1'));
  assert(textbookBtn,'textbook part 1 original audio lesson '+n);
  textbookBtn.click();
  assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/0'+n+'-1.mp3'),'textbook original playback lesson '+n);

}
for(let n=8;n<=20;n++){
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
  for(const part of [1,2]){
    const name=String(n).padStart(2,'0')+'-'+part+'.mp3';
    for(const type of ['workbook','textbook']){
      const filename='audio/'+type+'/'+name;
      assert(fs.existsSync(filename),'missing original audio '+filename);
      assert(fs.statSync(filename).size>250000,'too small or invalid audio '+filename);
    }
  }
  let workbookPlay=[...document.querySelectorAll('#l2body button')].find(el=>el.textContent.includes('Phần 2 · Câu 7–14'));
  assert(workbookPlay,'workbook original audio controls for lesson '+n);
  workbookPlay.click();
  assert(document.querySelector('#l2body audio').src.includes('audio/workbook/'+String(n).padStart(2,'0')+'-2.mp3'),'original workbook part 2');
  w.page('audio');
  const btn=[...document.querySelectorAll('#dictTrackControls button')].find(el=>el.textContent.includes('Phần 1'));
  assert(btn,'dictation original audio controls lesson '+n);
  btn.click();
  assert(document.getElementById('audioPlayer').src.includes('audio/textbook/'+String(n).padStart(2,'0')+'-1.mp3'),'original textbook audio part 1');
  w.page('workbook');
  if(n>=11){
    assert(content.includes('Câu 15'),'cloze lesson '+n);
    assert(content.includes('Câu 19'),'original lesson '+n+' reading');
    const q19=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 19'));
    assert(q19,'lesson '+n+' question 19 present');
    q19.querySelector('.wbChoices button').click();
    [...q19.querySelectorAll('button')].find(x=>x.textContent==='Kiểm tra').click();
    assert(q19.textContent.includes('Dịch đoạn'),'wrong answer shows translation');
    assert(document.querySelectorAll('#l2body mark').length>0,'highlight evidence');
    w.page('audio');
    assert(document.getElementById('dictReference').value.length>400,'dictation full passage for lesson '+n);
    w.page('progress');
    assert(document.getElementById('progressInfo').textContent.includes((n>=19?'18 / 18':'18 / 18')),'progress for lesson '+n);
  }
  if(n===14){
    const data=w.ZHIYU_PACKS[14];
    assert.equal(data.words.filter(w=>!w.extra).length,41,'official 41 word entries');
    assert.equal(data.words.filter(w=>w.extra).length,12,'12 extended words');
    assert.equal(data.officialReading.flatMap(g=>g.qs).length,14,'14 original reading questions');
    assert.equal(data.listeningOptions.length,14,'14 listening prompts');
    assert.equal(data.grammarPractice.length,5,'interactive grammar');
    assert.equal(data.writingChunks.length,3,'three drag drop writing tasks');
    assert.equal(data.readingKeys,'CADBDACBCADCBC','official workbook reading key');
    assert.equal(data.listeningKeys,'BADCABBCDCCADD','official listening key');
    const b19=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 19'));
    assert(b19,'reading question 19 visible');
    assert.equal(b19.querySelectorAll('.wbChoices button').length,4,'reading answer choices A-D');
    b19.querySelectorAll('.wbChoices button')[3].click();
    [...b19.querySelectorAll('button')].find(el=>el.textContent==='Kiểm tra').click();
    assert(b19.textContent.includes('Chính xác'),'correct answer graded');
  }
  if(n===15){
    const d=w.ZHIYU_PACKS[15];
    assert.equal(d.words.filter(w=>!w.extra).length,39,'lesson 15 has 39 textbook words');
    assert.equal(d.words.filter(w=>w.extra).length,10,'lesson 15 has 10 historical terms');
    assert.equal(d.listeningQuestions.length,14,'14 listening questions');
    assert.equal(d.listeningOptions.length,14,'14 A-D choices');
    assert.equal(d.officialReading.flatMap(g=>g.qs).length,14,'14 original reading questions');
    assert.equal(d.grammarPractice.length,4,'four grammar exercises');
    assert.equal(d.writingChunks.length,3,'3 writing drag-and-drop questions');
    assert.equal(d.listeningKeys,'BDACBCDBCDCDBC','official listening answers');
    assert.equal(d.readingKeys,'BCADCBCCCBDADD','official reading answers');
    const readingQ28=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 28'));
    assert(readingQ28,'original reading question 28');
    assert.equal(readingQ28.querySelectorAll('.wbChoices button').length,4,'four original answer choices for q28');
    readingQ28.querySelectorAll('.wbChoices button')[0].click();
    [...readingQ28.querySelectorAll('button')].find(el=>el.textContent==='Kiểm tra').click();
    assert(readingQ28.textContent.includes('Dịch đoạn'),'wrong answer explanation for 28');
  }
  if(n===16){
    const d=w.ZHIYU_PACKS[16];
    assert.equal(d.words.filter(w=>!w.extra).length,41,'lesson 16 has 41 textbook words');
    assert.equal(d.words.filter(w=>w.extra).length,10,'lesson 16 extended words');
    assert.equal(d.officialReading.flatMap(g=>g.qs).length,14,'lesson 16 has 14 reading tasks');
    assert.equal(d.listeningOptions.length,14,'lesson 16 has 14 listening choices');
    assert.equal(d.grammarPractice.length,4,'lesson 16 grammar');
    assert.equal(d.writingChunks.length,3,'lesson 16 drag and drop');
    assert.equal(d.listeningKeys,'BBACCAACDBABCD','verified listening key');
    assert.equal(d.readingKeys,'CBCABDCDABADAD','verified reading key');
    const q28=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 28'));
    assert(q28,'lesson 16 original question 28 visible');
    assert.equal(q28.querySelectorAll('.wbChoices button').length,4,'lesson 16 A-D choices');
    q28.querySelectorAll('.wbChoices button')[0].click();
    [...q28.querySelectorAll('button')].find(el=>el.textContent==='Kiểm tra').click();
    assert(q28.textContent.includes('Dịch đoạn'),'lesson 16 shows reading explanation');
  }
  if(n===17){
    const d=w.ZHIYU_PACKS[17];
    assert.equal(d.words.filter(w=>!w.extra).length,33,'lesson 17 textbook vocabulary');
    assert.equal(d.words.filter(w=>w.extra).length,8,'lesson 17 extended vocabulary');
    assert.equal(d.textbookPassage.length,5,'lesson 17 textbook sections');
    assert.equal(d.officialReading.flatMap(g=>g.qs).length,14,'lesson 17 original reading 15-28');
    assert.equal(d.listeningQuestions.length,14,'lesson 17 original listening questions');
    assert.equal(d.listeningOptions.length,14,'lesson 17 A-D options');
    assert.equal(d.grammarPractice.length,4,'lesson 17 grammar exercises');
    assert.equal(d.writingChunks.length,3,'lesson 17 draggable writing tasks');
    assert.equal(d.listeningKeys,'DDACCDACBACBCA','verified listening key');
    assert.equal(d.readingKeys,'DABCCBCDCBCCDA','verified reading key');
    for(const g of d.officialReading)for(const q of g.qs){
      assert.equal(q.options.length,4,'four options for reading '+q.n);
      assert(g.passage.includes(q.keyword),'keyword evidence for reading '+q.n);
    }
    const q28=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 28'));
    assert(q28,'lesson 17 reading question 28 visible');
    q28.querySelectorAll('.wbChoices button')[1].click();
    [...q28.querySelectorAll('button')].find(el=>el.textContent==='Kiểm tra').click();
    assert(q28.textContent.includes('Dịch đoạn'),'reading wrong-answer explanation');
  }
  if(n===18){
    const d=w.ZHIYU_PACKS[18];
    assert.equal(d.words.filter(w=>!w.extra).length,40,'lesson 18 40 textbook words');
    assert.equal(d.words.filter(w=>w.extra).length,10,'lesson 18 10 extended words');
    assert.equal(d.textbookPassage.length,5,'lesson 18 passage');
    assert.equal(d.officialReading.flatMap(g=>g.qs).length,14,'lesson 18 reading questions');
    assert.equal(d.listeningOptions.length,14,'lesson 18 listening questions');
    assert.equal(d.listeningQuestions.length,14,'lesson 18 listening prompts');
    assert.equal(d.grammarPractice.length,4,'lesson 18 grammar practice');
    assert.equal(d.writingChunks.length,3,'lesson 18 drag-and-drop writing');
    assert.equal(d.listeningKeys,'DABBACBBCAACAD','official lesson 18 listening answer key');
    assert.equal(d.readingKeys,'DBABDCDBCDBBCB','official lesson 18 reading answer key');
    for(const g of d.officialReading)for(const q of g.qs){
      assert.equal(q.options.length,4,'four choices for reading '+q.n);
      assert(g.passage.includes(q.keyword),'highlight evidence '+q.n);
    }
    const q28=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 28'));
    assert(q28,'lesson 18 q28 visible');
    q28.querySelectorAll('.wbChoices button')[0].click();
    [...q28.querySelectorAll('button')].find(el=>el.textContent==='Kiểm tra').click();
    assert(q28.textContent.includes('Dịch đoạn'),'wrong reading answer has translation');
  }
  if(n===19){
    const d=w.ZHIYU_PACKS[19];
    assert.equal(document.getElementById('volumeSwitch').value,'lower','HSK5 Lower auto-selected for lesson 19');
    assert.equal(document.getElementById('volumeBadge').textContent,'🌿 HSK 5 · Hạ','volume badge switched');
    assert.equal(d.words.filter(w=>!w.extra).length,44,'lesson 19 official words');
    assert.equal(d.words.filter(w=>w.extra).length,12,'lesson 19 expanded words');
    assert.equal(d.textbookPassage.length,4,'lesson 19 four textbook sections');
    assert.equal(d.listeningOptions.length,14,'lesson 19 official listening');
    assert.equal(d.officialReading.flatMap(g=>g.qs).length,14,'lesson 19 original reading');
    assert.equal(d.grammarPractice.length,4,'lesson 19 grammar exercises');
    assert.equal(d.writingChunks.length,3,'lesson 19 draggable sentence rearrangement');
    assert.equal(d.listeningKeys,'CBDCBBBDCBADAC','lesson 19 verified listening answers');
    assert.equal(d.readingKeys,'CDCBDDCABDBDBC','lesson 19 verified reading answers');
    for(const g of d.officialReading)for(const q of g.qs){
      assert.equal(q.options.length,4,'A-D choice for original reading '+q.n);
      assert(g.passage.includes(q.keyword),'keyword grounded in passage for reading '+q.n);
    }
    const q28=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 28'));
    assert(q28,'reading question 28 visible');
    q28.querySelectorAll('.wbChoices button')[0].click();
    [...q28.querySelectorAll('button')].find(el=>el.textContent==='Kiểm tra').click();
    assert(q28.textContent.includes('Dịch đoạn'),'wrong answer highlights translation');
    assert(document.querySelectorAll('#l2body mark').length>0,'evidence highlighted in reading');
  }
  if(n===20){
    const d=w.ZHIYU_PACKS[20];
    assert.equal(document.getElementById('volumeSwitch').value,'lower','HSK5 Lower active');
    assert.equal(d.words.filter(w=>!w.extra).length,36,'official HSK5 Lower textbook words');
    assert.equal(d.words.filter(w=>w.extra).length,10,'extended topic words');
    assert.equal(d.textbookPassage.length,5,'all 5 original textbook paragraphs');
    assert.equal(d.listeningQuestions.length,14,'all 14 listening prompts');
    assert.equal(d.listeningOptions.length,14,'all 14 original A-D choices');
    assert.equal(d.officialReading.flatMap(g=>g.qs).length,14,'14 reading questions 15-28');
    assert.equal(d.writing.length,3,'three writing answers');
    assert.equal(d.writingChunks.length,3,'three drag and drop writing questions');
    assert.equal(d.listeningKeys,'AADDCAADBBBCCD','official listening answer key');
    assert.equal(d.readingKeys,'ABDCCDBCDCADDB','official reading answer key');
    for(const g of d.officialReading)for(const q of g.qs){
      assert.equal(q.options.length,4,'4 options reading '+q.n);
      assert(g.passage.includes(q.keyword),'evidence passage reading '+q.n);
    }
    const q28=[...document.querySelectorAll('#l2body .wbQuestion')].find(el=>el.querySelector('strong')?.textContent.startsWith('Câu 28'));
    assert(q28,'last original reading question visible');
    q28.querySelectorAll('.wbChoices button')[0].click();
    [...q28.querySelectorAll('button')].find(el=>el.textContent==='Kiểm tra').click();
    assert(q28.textContent.includes('Dịch đoạn'),'wrong reading feedback');
  }
  w.page('review');
  assert(document.getElementById('l2body').textContent.includes('flashcard'),'flashcards '+n);
}
document.querySelectorAll('#lessonList .lesson')[0].click();w.page('vocab');assert(document.querySelectorAll('#words .vocabrow').length>10,'lesson 1 stays available');
assert.equal(errors.length,0,'Browser script errors: '+errors.map(String).join('; '));
assert.equal(document.getElementById('volumeSwitch').value,'upper','return from Lower to Upper preserves course');
document.querySelectorAll('#lessonList .lesson')[20].click();
assert.equal(document.getElementById('lessonSwitch').value,'21','lesson 21 opens from sidebar without not-digitized alert');
w.page('vocab');assert(document.querySelectorAll('#words .vocabrow').length>=40,'lesson 21 vocabulary visible');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 21 grammar visible');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 28'),'lesson 21 workbook visible');
assert.equal(w.ZHIYU_PACKS[21].listeningQuestions.length,14,'lesson 21 listening questions');
assert.equal(w.ZHIYU_PACKS[21].officialReading.flatMap(g=>g.qs).length,14,'lesson 21 reading questions');
assert.equal(w.ZHIYU_PACKS[21].writingChunks.length,3,'lesson 21 writing questions');
// Regression: HSK5 Lower Lesson 21 must open from the lesson list, not display the old placeholder.
for(const part of [1,2])for(const type of ['textbook','workbook']){
  const file='audio/'+type+'/21-'+part+'.mp3';
  assert(fs.existsSync(file),'lesson 21 source audio missing: '+file);
  assert(fs.statSync(file).size>250000,'lesson 21 audio too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[20].click();
assert.equal(document.getElementById('lessonSwitch').value,'21','click lesson 21 opens content');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 21 selects lower volume');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('汉字叔叔'),'lesson 21 correct title');
w.page('vocab');
assert.equal(document.querySelectorAll('#words .vocabrow').length,45,'lesson 21 vocabulary example rows');
w.page('workbook');
assert(document.getElementById('l2body').textContent.includes('Câu 28'),'lesson 21 full workbook navigation');
const wb21=[...document.querySelectorAll('#l2body button')].find(x=>x.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb21,'lesson 21 workbook audio playback visible');wb21.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/21-1.mp3'),'lesson 21 original workbook audio path');
w.page('audio');
const txt21=[...document.querySelectorAll('#dictTrackControls button')].find(x=>x.textContent.includes('Phần 1'));
assert(txt21,'lesson 21 original textbook audio button');txt21.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/21-1.mp3'),'lesson 21 original textbook audio path');
// Lesson 22 regression: original MP3 files, full selection, independently authored drills.
for(const part of [1,2])for(const type of ['textbook','workbook']){
  const file='audio/'+type+'/22-'+part+'.mp3';
  assert(fs.existsSync(file),'lesson 22 original MP3 missing: '+file);
  assert(fs.statSync(file).size>250000,'lesson 22 MP3 too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[21].click();
assert.equal(document.getElementById('lessonSwitch').value,'22','select lesson 22');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 22 in HSK5 Lower');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('阅读与思考'),'lesson 22 title');
assert.equal(w.ZHIYU_PACKS[22].words.length,39,'lesson 22 vocabulary count');
assert.equal(w.ZHIYU_PACKS[22].listeningQuestions.length,14,'lesson 22 original listening prompts');
assert.equal(w.ZHIYU_PACKS[22].readingPractice.length,14,'lesson 22 authored reading exercises');
assert.equal(w.ZHIYU_PACKS[22].listeningKeys,'DBCACACBACAABC','lesson 22 SBT listening answer key');
assert.equal(w.ZHIYU_PACKS[22].readingKeys,'BDCBBCDBCDBADC','lesson 22 SBT reading answer key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,39,'lesson 22 vocab rows');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 22 grammar');
w.page('workbook');
assert(document.getElementById('l2body').textContent.includes('Câu 14'),'lesson 22 listening interface');
assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 22 writing');
let audio22=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(audio22,'lesson 22 workbook original audio controls');audio22.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/22-1.mp3'),'lesson 22 workbook audio URL');
w.page('audio');let tb22=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb22,'lesson 22 textbook original audio controls');tb22.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/22-1.mp3'),'lesson 22 textbook audio URL');
// Lesson 23 regression: navigation, interactive grammar, reading, and original audio.
for(const part of [1,2])for(const type of ['textbook','workbook']){
  const file='audio/'+type+'/23-'+part+'.mp3';
  assert(fs.existsSync(file),'lesson 23 original MP3 missing: '+file);
  assert(fs.statSync(file).size>250000,'lesson 23 MP3 too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[22].click();
assert.equal(document.getElementById('lessonSwitch').value,'23','lesson 23 selection');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 23 HSK5 lower volume');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('放手'),'lesson 23 title');
assert(w.ZHIYU_PACKS[23].words.length>=40,'lesson 23 vocabulary');
assert.equal(w.ZHIYU_PACKS[23].listeningQuestions.length,14,'lesson 23 listening questions');
assert.equal(w.ZHIYU_PACKS[23].readingPractice.length,14,'lesson 23 authored reading practice');
assert.equal(w.ZHIYU_PACKS[23].listeningKeys,'DCCCBDCBCCADCB','lesson 23 verified listening key');
assert.equal(w.ZHIYU_PACKS[23].readingKeys,'BACDBACDCBDCCB','lesson 23 verified reading key');
w.page('vocab');assert(document.querySelectorAll('#words .vocabrow').length>=40,'lesson 23 vocabulary UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 23 grammar UI');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 23 writing UI');
let wb23=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb23,'lesson 23 workbook original audio controls');wb23.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/23-1.mp3'),'lesson 23 workbook audio URL');
w.page('audio');let tb23=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb23,'lesson 23 textbook original audio controls');tb23.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/23-1.mp3'),'lesson 23 textbook audio URL');
// Lesson 24 integration and original audio regression.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const file='audio/'+type+'/24-'+part+'.mp3';
 assert(fs.existsSync(file),'lesson 24 original audio missing: '+file);
 assert(fs.statSync(file).size>250000,'lesson 24 audio too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[23].click();
assert.equal(document.getElementById('lessonSwitch').value,'24','lesson 24 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 24 volume');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('支教行动'),'lesson 24 correct title');
assert.equal(w.ZHIYU_PACKS[24].words.length,37,'lesson 24 vocabulary');
assert.equal(w.ZHIYU_PACKS[24].listeningQuestions.length,14,'lesson 24 listening questions');
assert.equal(w.ZHIYU_PACKS[24].readingPractice.length,14,'lesson 24 authored reading');
assert.equal(w.ZHIYU_PACKS[24].listeningKeys,'BDBCADABCCDCBA','lesson 24 listening keys');
assert.equal(w.ZHIYU_PACKS[24].readingKeys,'CACDCBDDBCDBAC','lesson 24 reading keys');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,37,'lesson 24 vocab UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 24 grammar UI');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 24 workbook writing');
const wb24=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb24,'lesson 24 workbook audio buttons');wb24.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/24-1.mp3'),'lesson 24 workbook audio URL');
w.page('audio');const tb24=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb24,'lesson 24 textbook audio buttons');tb24.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/24-1.mp3'),'lesson 24 textbook audio URL');
// Lesson 25: navigation, exercises and original textbook/workbook MP3 links.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const file='audio/'+type+'/25-'+part+'.mp3';
 assert(fs.existsSync(file),'lesson 25 original audio missing: '+file);
 assert(fs.statSync(file).size>250000,'lesson 25 original audio too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[24].click();
assert.equal(document.getElementById('lessonSwitch').value,'25','lesson 25 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 25 lower course');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('给自己加满水'),'lesson 25 heading');
assert.equal(w.ZHIYU_PACKS[25].words.length,44,'lesson 25 word count');
assert.equal(w.ZHIYU_PACKS[25].listeningQuestions.length,14,'lesson 25 listening');
assert.equal(w.ZHIYU_PACKS[25].readingPractice.length,14,'lesson 25 authored reading');
assert.equal(w.ZHIYU_PACKS[25].listeningKeys,'ABCADBDCBBBCAD','lesson 25 answer key');
assert.equal(w.ZHIYU_PACKS[25].readingKeys,'BADCDCACCBCACB','lesson 25 reading key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,44,'lesson 25 vocabulary interface');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 25 grammar');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 25 writing');
const audioButton25=[...document.querySelectorAll('#l2body button')].find(x=>x.textContent.includes('Phần 1 · Câu 1–6'));
assert(audioButton25,'lesson 25 workbook audio control');audioButton25.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/25-1.mp3'),'lesson 25 workbook audio URL');
w.page('audio');
const textButton25=[...document.querySelectorAll('#dictTrackControls button')].find(x=>x.textContent.includes('Phần 1'));
assert(textButton25,'lesson 25 textbook audio control');textButton25.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/25-1.mp3'),'lesson 25 textbook audio URL');
// HSK5 Lower 26: course navigation, study sections and actual original audio paths.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const file='audio/'+type+'/26-'+part+'.mp3';
 assert(fs.existsSync(file),'lesson 26 audio missing: '+file);
 assert(fs.statSync(file).size>250000,'lesson 26 audio too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[25].click();
assert.equal(document.getElementById('lessonSwitch').value,'26','lesson 26 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 26 lower volume');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('你属于哪一种'),'lesson 26 heading');
assert.equal(w.ZHIYU_PACKS[26].words.length,38,'lesson 26 word count');
assert.equal(w.ZHIYU_PACKS[26].listeningQuestions.length,14,'lesson 26 listening questions');
assert.equal(w.ZHIYU_PACKS[26].readingPractice.length,14,'lesson 26 authored reading');
assert.equal(w.ZHIYU_PACKS[26].listeningKeys,'CACDABCDBABDBC','lesson 26 listening answer key');
assert.equal(w.ZHIYU_PACKS[26].readingKeys,'ADCBDCDDCBDCBD','lesson 26 reading answer key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,38,'lesson 26 vocabulary rows');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 26 grammar');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 26 writing');
const wb26=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb26,'lesson 26 workbook MP3 control');wb26.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/26-1.mp3'),'lesson 26 workbook path');
w.page('audio');const tb26=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb26,'lesson 26 textbook MP3 control');tb26.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/26-1.mp3'),'lesson 26 textbook path');
// HSK5 Lower 27: original audio file presence, pages and navigation.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const path='audio/'+type+'/27-'+part+'.mp3';
 assert(fs.existsSync(path),'lesson 27 original audio missing: '+path);
 assert(fs.statSync(path).size>250000,'lesson 27 audio too small: '+path);
}
document.querySelectorAll('#lessonList .lesson')[26].click();
assert.equal(document.getElementById('lessonSwitch').value,'27','lesson 27 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 27 HSK5 lower');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('下棋'),'lesson 27 title');
assert.equal(w.ZHIYU_PACKS[27].words.length,38,'lesson 27 vocabulary data');
assert.equal(w.ZHIYU_PACKS[27].listeningQuestions.length,14,'lesson 27 listening');
assert.equal(w.ZHIYU_PACKS[27].readingPractice.length,14,'lesson 27 authored reading');
assert.equal(w.ZHIYU_PACKS[27].listeningKeys,'DBACBDCADBDDDC','lesson 27 listening key');
assert.equal(w.ZHIYU_PACKS[27].readingKeys,'CBABCBABDACABD','lesson 27 reading key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,38,'lesson 27 vocab UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 27 grammar');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 27 writing');
const wb27=[...document.querySelectorAll('#l2body button')].find(x=>x.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb27,'lesson 27 workbook play button');wb27.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/27-1.mp3'),'lesson 27 workbook audio path');
w.page('audio');const tb27=[...document.querySelectorAll('#dictTrackControls button')].find(x=>x.textContent.includes('Phần 1'));
assert(tb27,'lesson 27 textbook play button');tb27.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/27-1.mp3'),'lesson 27 textbook audio path');
// HSK5 Lower 28: original MP3 and interactive study UI.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const path='audio/'+type+'/28-'+part+'.mp3';
 assert(fs.existsSync(path),'lesson 28 original audio missing: '+path);
 assert(fs.statSync(path).size>250000,'lesson 28 MP3 too small: '+path);
}
document.querySelectorAll('#lessonList .lesson')[27].click();
assert.equal(document.getElementById('lessonSwitch').value,'28','lesson 28 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 28 HSK5 lower');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('最受欢迎的毕业生'),'lesson 28 title');
assert.equal(w.ZHIYU_PACKS[28].words.length,41,'lesson 28 vocabulary count');
assert.equal(w.ZHIYU_PACKS[28].listeningQuestions.length,14,'lesson 28 listening questions');
assert.equal(w.ZHIYU_PACKS[28].readingPractice.length,14,'lesson 28 authored reading');
assert.equal(w.ZHIYU_PACKS[28].listeningKeys,'DACBACBBCCDABC','lesson 28 listening keys');
assert.equal(w.ZHIYU_PACKS[28].readingKeys,'CACBBCCDADCBDC','lesson 28 reading keys');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,41,'lesson 28 vocab rows');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 28 grammar');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 28 writing');
const wb28=[...document.querySelectorAll('#l2body button')].find(x=>x.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb28,'lesson 28 workbook audio control');wb28.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/28-1.mp3'),'lesson 28 workbook audio path');
w.page('audio');const tb28=[...document.querySelectorAll('#dictTrackControls button')].find(x=>x.textContent.includes('Phần 1'));
assert(tb28,'lesson 28 textbook audio control');tb28.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/28-1.mp3'),'lesson 28 textbook audio path');
// HSK5 Lower lesson 29 full study and source audio check.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const file='audio/'+type+'/29-'+part+'.mp3';
 assert(fs.existsSync(file),'lesson 29 original audio missing: '+file);
 assert(fs.statSync(file).size>250000,'lesson 29 MP3 too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[28].click();
assert.equal(document.getElementById('lessonSwitch').value,'29','lesson 29 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 29 lower volume');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('培养对手'),'lesson 29 correct heading');
assert.equal(w.ZHIYU_PACKS[29].words.length,37,'lesson 29 vocabulary');
assert.equal(w.ZHIYU_PACKS[29].listeningQuestions.length,14,'lesson 29 listening questions');
assert.equal(w.ZHIYU_PACKS[29].readingPractice.length,14,'lesson 29 reading');
assert.equal(w.ZHIYU_PACKS[29].listeningKeys,'BCBDCBBAACADCD','lesson 29 listening key');
assert.equal(w.ZHIYU_PACKS[29].readingKeys,'CDABCBDBBACCBC','lesson 29 reading key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,37,'lesson 29 vocabulary UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 29 grammar');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 29 writing');
const wb29=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb29,'lesson 29 workbook audio button');wb29.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/29-1.mp3'),'lesson 29 workbook MP3 URL');
w.page('audio');const tb29=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb29,'lesson 29 textbook audio button');tb29.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/29-1.mp3'),'lesson 29 textbook MP3 URL');
// HSK5 Lower lesson 30 full content and original MP3 check.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const file='audio/'+type+'/30-'+part+'.mp3';
 assert(fs.existsSync(file),'lesson 30 original audio missing: '+file);
 assert(fs.statSync(file).size>250000,'lesson 30 MP3 too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[29].click();
assert.equal(document.getElementById('lessonSwitch').value,'30','lesson 30 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 30 lower volume');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('竞争让市场更高效'),'lesson 30 correct heading');
assert.equal(w.ZHIYU_PACKS[30].words.length,41,'lesson 30 vocabulary');
assert.equal(w.ZHIYU_PACKS[30].listeningQuestions.length,14,'lesson 30 listening questions');
assert.equal(w.ZHIYU_PACKS[30].readingPractice.length,14,'lesson 30 reading');
assert.equal(w.ZHIYU_PACKS[30].listeningKeys,'DBDCACCBCBCDCD','lesson 30 listening key');
assert.equal(w.ZHIYU_PACKS[30].readingKeys,'BDCBBBDCCADCDC','lesson 30 reading key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,41,'lesson 30 vocabulary UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 30 grammar');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 30 writing');
const wb30=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb30,'lesson 30 workbook audio button');wb30.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/30-1.mp3'),'lesson 30 workbook MP3 URL');
w.page('audio');const tb30=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb30,'lesson 30 textbook audio button');tb30.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/30-1.mp3'),'lesson 30 textbook MP3 URL');
// Lesson 31 integration check: navigation, source audio, study exercises.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const f='audio/'+type+'/31-'+part+'.mp3';
 assert(fs.existsSync(f),'lesson 31 MP3 missing: '+f);
 assert(fs.statSync(f).size>250000,'lesson 31 MP3 too small: '+f);
}
document.querySelectorAll('#lessonList .lesson')[30].click();
assert.equal(document.getElementById('lessonSwitch').value,'31','lesson 31 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 31 HSK5 Lower');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('登门槛效应'),'lesson 31 title');
assert.equal(w.ZHIYU_PACKS[31].words.length,42,'lesson 31 vocabulary');
assert.equal(w.ZHIYU_PACKS[31].listeningQuestions.length,14,'lesson 31 listening');
assert.equal(w.ZHIYU_PACKS[31].readingPractice.length,14,'lesson 31 reading practice');
assert.equal(w.ZHIYU_PACKS[31].listeningKeys,'BACBDABDBCDACB','lesson 31 listening answer key');
assert.equal(w.ZHIYU_PACKS[31].readingKeys,'CABBBDABACCACC','lesson 31 reading key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,42,'lesson 31 vocab display');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 31 grammar UI');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 31 workbook writing');
const wb=[...document.querySelectorAll('#l2body button')].find(x=>x.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb,'lesson 31 workbook audio controls');wb.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/31-1.mp3'),'lesson 31 workbook audio path');
w.page('audio');const tb=[...document.querySelectorAll('#dictTrackControls button')].find(x=>x.textContent.includes('Phần 1'));
assert(tb,'lesson 31 textbook audio controls');tb.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/31-1.mp3'),'lesson 31 textbook audio path');
// Lesson 32: original audio and content smoke tests.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const f='audio/'+type+'/32-'+part+'.mp3';
 assert(fs.existsSync(f),'lesson 32 MP3 missing: '+f);
 assert(fs.statSync(f).size>250000,'lesson 32 audio too small: '+f);
}
document.querySelectorAll('#lessonList .lesson')[31].click();
assert.equal(document.getElementById('lessonSwitch').value,'32','lesson 32 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 32 Lower course');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('身边的环保'),'lesson 32 heading');
assert.equal(w.ZHIYU_PACKS[32].words.length,42,'lesson 32 word count');
assert.equal(w.ZHIYU_PACKS[32].listeningQuestions.length,14,'lesson 32 listening');
assert.equal(w.ZHIYU_PACKS[32].readingPractice.length,14,'lesson 32 reading');
assert.equal(w.ZHIYU_PACKS[32].listeningKeys,'CCBCCBCDDACBCA','lesson 32 listening keys');
assert.equal(w.ZHIYU_PACKS[32].readingKeys,'DCBAADBDBDCADC','lesson 32 reading keys');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,42,'lesson 32 vocabulary UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 32 grammar');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 32 writing');
const wb32=[...document.querySelectorAll('#l2body button')].find(x=>x.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb32,'lesson 32 workbook audio');wb32.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/32-1.mp3'),'lesson 32 workbook MP3 path');
w.page('audio');const tb32=[...document.querySelectorAll('#dictTrackControls button')].find(x=>x.textContent.includes('Phần 1'));
assert(tb32,'lesson 32 textbook audio');tb32.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/32-1.mp3'),'lesson 32 textbook MP3 path');
// Lesson 33 integration: correct course selection, word drills, audio file and URL checks.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const f='audio/'+type+'/33-'+part+'.mp3';
 assert(fs.existsSync(f),'lesson 33 source audio missing: '+f);
 assert(fs.statSync(f).size>250000,'lesson 33 MP3 too small: '+f);
}
document.querySelectorAll('#lessonList .lesson')[32].click();
assert.equal(document.getElementById('lessonSwitch').value,'33','lesson 33 selection');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 33 lower volume');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('以堵治堵'),'lesson 33 title');
assert.equal(w.ZHIYU_PACKS[33].words.length,42,'lesson 33 vocabulary');
assert.equal(w.ZHIYU_PACKS[33].listeningQuestions.length,14,'lesson 33 listening');
assert.equal(w.ZHIYU_PACKS[33].readingPractice.length,14,'lesson 33 reading practice');
assert.equal(w.ZHIYU_PACKS[33].listeningKeys,'CABBCCAADBDBCA','lesson 33 listening keys');
assert.equal(w.ZHIYU_PACKS[33].readingKeys,'DCBAABAADBCDCD','lesson 33 reading keys');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,42,'lesson 33 vocab UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 33 grammar UI');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 33 writing');
const wb33=[...document.querySelectorAll('#l2body button')].find(x=>x.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb33,'lesson 33 workbook audio button');wb33.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/33-1.mp3'),'lesson 33 workbook audio path');
w.page('audio');const tb33=[...document.querySelectorAll('#dictTrackControls button')].find(x=>x.textContent.includes('Phần 1'));
assert(tb33,'lesson 33 textbook audio button');tb33.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/33-1.mp3'),'lesson 33 textbook audio path');
// HSK5 Lower lesson 34 functional and source audio regression.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const f='audio/'+type+'/34-'+part+'.mp3';
 assert(fs.existsSync(f),'lesson 34 original MP3 missing: '+f);
 assert(fs.statSync(f).size>250000,'lesson 34 audio size too small: '+f);
}
document.querySelectorAll('#lessonList .lesson')[33].click();
assert.equal(document.getElementById('lessonSwitch').value,'34','lesson 34 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 34 lower volume');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('鸟儿的护肤术'),'lesson 34 correct heading');
assert.equal(w.ZHIYU_PACKS[34].words.length,43,'lesson 34 vocabulary');
assert.equal(w.ZHIYU_PACKS[34].listeningQuestions.length,14,'lesson 34 listening');
assert.equal(w.ZHIYU_PACKS[34].readingPractice.length,14,'lesson 34 reading');
assert.equal(w.ZHIYU_PACKS[34].listeningKeys,'CBDCDADACCDABD','lesson 34 listening key');
assert.equal(w.ZHIYU_PACKS[34].readingKeys,'ADBBBDCDCADCDB','lesson 34 reading key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,43,'lesson 34 vocab UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 34 grammar UI');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 34 writing');
const wb34=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb34,'lesson 34 workbook MP3 play button');wb34.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/34-1.mp3'),'lesson 34 workbook audio path');
w.page('audio');const tb34=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb34,'lesson 34 textbook MP3 play button');tb34.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/34-1.mp3'),'lesson 34 textbook MP3 path');
// Lesson 35 integration: study sections, textbook and workbook MP3 files.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const file='audio/'+type+'/35-'+part+'.mp3';
 assert(fs.existsSync(file),'lesson 35 MP3 missing: '+file);
 assert(fs.statSync(file).size>250000,'lesson 35 MP3 too small: '+file);
}
document.querySelectorAll('#lessonList .lesson')[34].click();
assert.equal(document.getElementById('lessonSwitch').value,'35','lesson 35 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 35 HSK5 lower');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('植物会出汗'),'lesson 35 title');
assert.equal(w.ZHIYU_PACKS[35].words.length,44,'lesson 35 vocabulary count');
assert.equal(w.ZHIYU_PACKS[35].listeningQuestions.length,14,'lesson 35 listening questions');
assert.equal(w.ZHIYU_PACKS[35].readingPractice.length,14,'lesson 35 reading practice');
assert.equal(w.ZHIYU_PACKS[35].listeningKeys,'CDBCDCCDCDADBD','lesson 35 listening keys');
assert.equal(w.ZHIYU_PACKS[35].readingKeys,'CADABCDCACDBCC','lesson 35 reading keys');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,44,'lesson 35 vocabulary UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 35 grammar UI');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 35 writing');
const wb35=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb35,'lesson 35 workbook MP3');wb35.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/35-1.mp3'),'lesson 35 workbook MP3 URL');
w.page('audio');const tb35=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb35,'lesson 35 textbook MP3');tb35.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/35-1.mp3'),'lesson 35 textbook MP3 URL');
// HSK5 Lower lesson 36 source audio and interface regression.
for(const part of [1,2])for(const type of ['textbook','workbook']){
 const sourceFile='audio/'+type+'/36-'+part+'.mp3';
 assert(fs.existsSync(sourceFile),'lesson 36 original MP3 missing: '+sourceFile);
 assert(fs.statSync(sourceFile).size>250000,'lesson 36 MP3 too small: '+sourceFile);
}
document.querySelectorAll('#lessonList .lesson')[35].click();
assert.equal(document.getElementById('lessonSwitch').value,'36','lesson 36 navigation');
assert.equal(document.getElementById('volumeSwitch').value,'lower','lesson 36 HSK5 lower');
assert(document.querySelector('[data-view="lesson2"] h2').textContent.includes('老舍与养花'),'lesson 36 title');
assert.equal(w.ZHIYU_PACKS[36].words.length,44,'lesson 36 vocabulary count');
assert.equal(w.ZHIYU_PACKS[36].listeningQuestions.length,14,'lesson 36 listening count');
assert.equal(w.ZHIYU_PACKS[36].readingPractice.length,14,'lesson 36 reading count');
assert.equal(w.ZHIYU_PACKS[36].listeningKeys,'DCBBACBBABCBDB','lesson 36 listening key');
assert.equal(w.ZHIYU_PACKS[36].readingKeys,'DBABADBBCADCDB','lesson 36 reading key');
w.page('vocab');assert.equal(document.querySelectorAll('#words .vocabrow').length,44,'lesson 36 vocab UI');
w.page('grammar');assert(document.getElementById('l2body').textContent.includes('Ngữ pháp'),'lesson 36 grammar');
w.page('workbook');assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 36 writing');
const wb36=[...document.querySelectorAll('#l2body button')].find(b=>b.textContent.includes('Phần 1 · Câu 1–6'));
assert(wb36,'lesson 36 workbook audio button');wb36.click();
assert(document.querySelector('#l2body audio').src.includes('/audio/workbook/36-1.mp3'),'lesson 36 workbook audio path');
w.page('audio');const tb36=[...document.querySelectorAll('#dictTrackControls button')].find(b=>b.textContent.includes('Phần 1'));
assert(tb36,'lesson 36 textbook audio button');tb36.click();
assert(document.getElementById('audioPlayer').src.includes('/audio/textbook/36-1.mp3'),'lesson 36 textbook audio path');
// Regression: every lesson, including previously missing 01 and 04–07,
// exposes both original textbook and workbook MP3 parts in the dictation screen.
for(let n=1;n<=36;n++){
 const num=String(n).padStart(2,'0');
 for(const kind of ['textbook','workbook'])for(const part of [1,2]){
   const f='audio/'+kind+'/'+num+'-'+part+'.mp3';
   assert(fs.existsSync(f),'all lessons need source MP3: '+f);
   assert(fs.statSync(f).size>50000,'MP3 too small: '+f);
 }
 document.querySelectorAll('#lessonList .lesson')[n-1].click();
 w.page('audio');
 const buttons=[...document.querySelectorAll('#dictTrackControls button')];
 assert.equal(buttons.length,4,'four original audio controls for lesson '+n);
 buttons[3].click();
 assert(document.getElementById('audioPlayer').src.includes('/audio/workbook/'+num+'-2.mp3'),'workbook part two audio URL for lesson '+n);
}
for(let n of [8,9,10]){
 document.querySelectorAll('#lessonList .lesson')[n-1].click();
 w.page('reading');
 const pack=w.ZHIYU_PACKS[n];
 assert(pack.textbookPassage.length>=2,'lesson '+n+' needs clear, Chinese study guide');
 assert(document.querySelector('[data-view="lesson2"]').textContent.includes('Tóm tắt tự biên soạn'),'lesson '+n+' must not claim original textbook');
}
document.querySelectorAll('#lessonList .lesson')[21].click();
w.page('audio');
assert.equal(document.getElementById('dictReference').value,'','do not grade original audio against invented lesson 22 synopsis');
// Lesson 1 now has the full practice shell, while keeping its original mini-lecture.
assert.equal(w.ZHIYU_PACKS[1].words.length,45,'lesson 1 unique vocabulary');
assert.equal(w.ZHIYU_PACKS[1].listeningKeys,'DBDCABCBDCADCA','lesson 1 official listening key');
assert.equal(w.ZHIYU_PACKS[1].readingKeys,'BDCBBCDBACBADC','lesson 1 official reading key');
assert.equal(w.ZHIYU_PACKS[1].listeningQuestions.length,14,'lesson 1 original listening prompts');
document.querySelectorAll('#lessonList .lesson')[0].click();
w.page('workbook');
assert(document.querySelectorAll('#l2body .wbQuestion').length>=28,'lesson 1 expanded listening and reading workbook');
assert(document.getElementById('l2body').textContent.includes('Câu 31'),'lesson 1 writing 29-31');
w.page('lessonDetail');
assert(!document.querySelector('[data-view="classroom"]').classList.contains('hide'),'lesson 1 teaching slide route preserved');
console.log('ZHIYU smoke test passed: HSK5 Upper 1–18 and Lower 19–36, lesson 21 text pack and prior audio, navigation, reading and writing.');
