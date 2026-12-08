#!/usr/bin/env node
// ZHIYU AI / HSK5 all-lesson structural audit.
// Run: node audit-zhiyu.cjs. Only grounded structural checks; not a substitute for manual PDF comparison.
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const issues=[],warnings=[],rows=[];
function fail(lesson,msg){issues.push('Bài '+lesson+': '+msg)}
function warn(lesson,msg){warnings.push('Bài '+lesson+': '+msg)}
function getArray(text,id){
 const start=text.indexOf('var '+id+'=');
 if(start<0)return null;
 let i=start+('var '+id+'=').length, depth=0, quote=false,esc=false,begin=i;
 for(;i<text.length;i++){
   const c=text[i];
   if(quote){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')quote=false;continue}
   if(c==='"'){quote=true;continue}
   if(c==='[')depth++;
   if(c===']'&&--depth===0)return JSON.parse(text.slice(begin,i+1));
 }
 return null;
}
function soundOK(file){
 if(!fs.existsSync(file))return false;
 const stat=fs.statSync(file);
 if(stat.size<50000)return false;
 const fd=fs.openSync(file,'r');let header=Buffer.alloc(4);fs.readSync(fd,header,0,4,0);fs.closeSync(fd);
 return header.toString('ascii',0,3)==='ID3'||header[0]===255;
}
const index=fs.readFileSync('index.html','utf8');
const baseWords=getArray(index,'WORDS');
const legacy={1:baseWords};
for(let n=2;n<=7;n++)legacy[n]=getArray(index,'l'+n+'words');
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync('lesson-packs-08-10.js','utf8'),sandbox);
vm.runInNewContext(fs.readFileSync('lesson-pack-01.js','utf8'),sandbox);
for(let n=11;n<=36;n++){
 const f='lesson-pack-'+n+'.js';
 if(!fs.existsSync(f)){fail(n,'Thiếu file dữ liệu '+f);continue}
 try{vm.runInNewContext(fs.readFileSync(f,'utf8'),sandbox)}catch(e){fail(n,'Không đọc được file: '+e.message)}
}
const packs=sandbox.window.ZHIYU_PACKS||{};
for(let n=1;n<=36;n++){
 const selector=new RegExp('<option value="'+n+'">Bài '+n+' ');
 if(!selector.test(index))fail(n,'Thiếu lựa chọn trong menu');
 const p=n===1?packs[1]:(n<=7?null:packs[n]),ws=n===1?p?.words:(n<=7?legacy[n]:p?.words);
 if(!Array.isArray(ws)||!ws.length){fail(n,'Thiếu từ vựng');continue}
 let seen=new Set(),missing=0,duplicate=0;
 for(let w of ws){
   const z=Array.isArray(w)?w[0]:w.zh,py=Array.isArray(w)?w[1]:w.py,vi=Array.isArray(w)?w[2]:w.vi;
   if(!z||!py||!vi)missing++;
   if(seen.has(z))duplicate++;seen.add(z);
 }
 if(missing)fail(n,missing+' từ thiếu chữ Hán/pinyin/nghĩa');
 if(duplicate)warn(n,duplicate+' mục từ trùng chữ Hán (kiểm tra từ đa nghĩa)');
 const audio={};
 for(const type of ['textbook','workbook'])for(const part of [1,2]){
   const file='audio/'+type+'/'+String(n).padStart(2,'0')+'-'+part+'.mp3';
   if(!soundOK(file))fail(n,'Thiếu/hỏng MP3: '+file);
   audio[type]=(audio[type]||0)+Number(soundOK(file));
 }
 if(p){
   if(!p.title)fail(n,'Thiếu tiêu đề bài');
   if(!Array.isArray(p.grammar)||!p.grammar.length)fail(n,'Thiếu ngữ pháp');
   if(!Array.isArray(p.listeningOptions)||p.listeningOptions.length!==14)fail(n,'Thiếu 14 bộ lựa chọn nghe');
   if(!Array.isArray(p.listeningQuestions)||p.listeningQuestions.length!==14)fail(n,'Thiếu 14 câu nghe');
   if(typeof p.listeningKeys!=='string'||!/^[ABCD]{14}$/.test(p.listeningKeys))fail(n,'Đáp án nghe không đúng 14 chữ A–D');
   if(typeof p.readingKeys!=='string'||!/^[ABCD]{14}$/.test(p.readingKeys))fail(n,'Đáp án đọc không đúng 14 chữ A–D');
   if(!Array.isArray(p.writing)||p.writing.length!==3)warn(n,'Không đủ 3 câu viết theo định dạng Bài 29–31');
   if(!Array.isArray(p.textbookPassage)||!p.textbookPassage.length)warn(n,'Chưa có đoạn văn bài khóa');
   for(let j=0;j<14;j++){
     const op=p.listeningOptions?.[j];
     if(!Array.isArray(op)||op.length!==4)fail(n,'Lựa chọn nghe câu '+(j+1)+' không đủ 4');
     if(op&&new Set(op).size!==op.length)warn(n,'Lựa chọn nghe câu '+(j+1)+' bị trùng');
   }
   if(n===1||n>=21)warn(n,'Bài khóa hiện là tóm tắt, cần bổ sung bản nguyên văn từ tài liệu');
   if(n>=8&&n<=10)warn(n,'Bài khóa hiện là dẫn đọc tự biên soạn, không phải nguyên văn');
   const original=p.officialReading?.length||0;
   const independent=p.readingPractice?.length||0;
   if(!original&&independent!==14)warn(n,'Thiếu đủ 14 câu luyện đọc bổ trợ');
   if(!original)warn(n,'Bài đọc SBT nguyên văn chưa được số hóa');
   if(p.words.some(w=>w.extra))warn(n,'Có từ bổ sung theo chủ đề (không khẳng định toàn bộ là từ gốc)');
 }
 rows.push({n,title:p?.title||'Bài '+n,words:ws.length,audio:audio.textbook+audio.workbook,reading:p?.officialReading?.length?'Đọc SBT gốc':p?.readingPractice?.length?'Luyện đọc bổ trợ':'Chưa xác định',passage:n===1||n>=21||n>=8&&n<=10?'Tóm tắt':n<=7?'Bản tích hợp riêng':'Bài khóa giáo trình'});
}
console.log('ZHIYU HSK5 AUDIT — '+rows.length+'/36 bài');
console.log('Bài | Từ | MP3 | Bài khóa | Đọc');
for(const r of rows)console.log(String(r.n).padStart(2,'0')+' | '+r.words+' | '+r.audio+'/4 | '+r.passage+' | '+r.reading);
console.log('LỖI CẤU TRÚC: '+issues.length);
issues.forEach(x=>console.error('ERROR '+x));
console.log('LƯU Ý KIỂM DUYỆT: '+warnings.length);
warnings.forEach(x=>console.log('WARN '+x));
if(issues.length)process.exitCode=1;
