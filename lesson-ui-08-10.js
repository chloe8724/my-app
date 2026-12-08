/* ZHIYU · Bài 8–10: modules tương tác, nguồn giáo trình và bài tập; luyện đọc bổ trợ tự biên soạn. */
(function(){
"use strict";
function render(tab,append,api){
  var n=api.activeLesson,pack=window.ZHIYU_PACKS&&window.ZHIYU_PACKS[n];
  if(!pack){return}
  var root=api.id("l2body");
  var heading=document.querySelector('[data-view="lesson2"] h2');
  if(heading)heading.textContent="Bài "+n+" · "+pack.title;
  if(!append){root.replaceChildren();root.classList.toggle("lesson-home",tab==="home")}
  function add(tag,txt,parent){var e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;(parent||root).appendChild(e);return e}
  function button(txt,fn,parent){var b=add("button",txt,parent);b.className="btn secondary";b.type="button";b.onclick=fn;return b}
  var storageKey="zhiyuLesson"+n;
  var answers=api.localGet(storageKey,{});
  function save(){api.localPut(storageKey,answers)}
  function contentCard(label){var e=add("div");e.className="wbQuestion";if(label)add("h3",label,e);return e}
  function choice(nq,question,opts,key,explain,parent){
    var card=add("div","",parent);card.className="wbQuestion";
    add("strong","Câu "+String(nq).replace(/^R/,"")+" · "+question,card);
    var group=add("div","",card);group.className="wbChoices";
    var feedback=add("div","",card);feedback.setAttribute("aria-live","polite");
    opts.forEach(function(opt,i){
      var letter="ABCD"[i];
      var b=button(letter+". "+opt,function(){
        answers[nq]=letter;save();
        Array.from(group.querySelectorAll("button")).forEach(function(el){el.classList.toggle("selected",el===b)});
        feedback.replaceChildren();
      },group);
      b.classList.toggle("selected",answers[nq]===letter);
    });
    button("Kiểm tra",function(){
      feedback.replaceChildren();
      if(!answers[nq]){add("p","Chọn A, B, C hoặc D trước.",feedback);return}
      var correct=answers[nq]===key;
      var p=add("strong",correct?"✓ Chính xác":"✗ Đáp án: "+key+". "+opts["ABCD".indexOf(key)],feedback);
      p.style.color=correct?"#396d50":"#a34737";
      if(typeof explain==="function")explain(feedback,correct);
    },card);
    return card;
  }
  function lessonButtons(){
    add("p","Chọn nội dung học theo thứ tự:");
    var grid=add("div","");grid.className="dashgrid";
    [["🀄 Từ vựng","vocab"],["📝 Ngữ pháp","grammar"],["📖 Đọc hiểu","reading"],["🎧 Nghe – viết","audio"],["✍️ Luyện tập","practice"],["📚 Sách bài tập","workbook"],["🃏 Ôn tập & kiểm tra","review"]].forEach(function(x){
      button(x[0],function(){api.page(x[1])},grid);
    });
    add("p","Dữ liệu bài "+n+" lưu riêng trên trình duyệt. "+((n<=10||n>=21)?"Bài khóa hiện là phần dẫn đọc/tóm tắt tự biên soạn, không phải nguyên văn giáo trình.":"Bài khóa đã được nhập từ giáo trình; nên đối chiếu bản in khi học."));
  }
  function grammar(){
    add("h3","语法 · Ngữ pháp Bài "+n);
    pack.grammar.forEach(function(g){
      var c=contentCard(g[0]);
      add("p",g[1],c);
      var zh=add("p",g[2],c);zh.style.fontSize="19px";
      button("🔊 Nghe ví dụ",function(){api.voice(g[2],"zh-CN")},c);
    });
    if(Array.isArray(pack.grammarPractice)&&pack.grammarPractice.length){
      add("h3","练习 · Luyện ngữ pháp tương tác");
      pack.grammarPractice.forEach(function(item,i){
        choice("G"+(i+1),item.question,item.options,item.answer,function(f,correct){
          if(!correct)add("p","Giải thích: "+item.explanation,f);
        });
      });
    }
    add("h3","Luyện tập vận dụng");
    var items=pack.grammar.map(function(g,i){
      return {sentence:g[2],answer:g[0],i:i};
    });
    items.forEach(function(it,i){
      var card=contentCard("Ví dụ "+(i+1));
      add("p",it.sentence,card);
      button("Hiện giải thích",function(){add("p",pack.grammar[i][1],card)},card);
    });
  }
  function readingIntro(){
    if(Array.isArray(pack.textbookPassage)&&pack.textbookPassage.length){
      add("h3",((n>=21||n<=10)?"课文导读 · Tóm tắt tự biên soạn (chưa phải nguyên văn) · Bài ":"课文 · Bài khóa từ giáo trình · Bài ")+n);
      add("p",(n>=21||n<=10?"Lưu ý: đây là đoạn đọc bổ trợ, không phải bài khóa gốc. ":"")+"Bấm “Hiện dịch” ở từng đoạn khi cần.");
      pack.textbookPassage.forEach(function(par,i){
        var block=contentCard("Đoạn "+(i+1));
        var zh=add("p",par,block);
        zh.style.cssText="font-size:19px;line-height:2.15;white-space:pre-wrap;margin:12px 0";
        var meaning=add("p","",block);meaning.style.cssText="color:#506a5a;white-space:pre-wrap";
        button("Hiện / ẩn dịch đoạn này",function(){meaning.textContent=meaning.textContent?"":pack.textbookTranslations[i]||"Chưa có bản dịch"},block);
      });
      if(pack.scienceTerms){
        var terms=contentCard("科学名词 · Thuật ngữ khoa học");
        pack.scienceTerms.forEach(function(w){
          var p=add("p",w.zh+" · "+w.py+" · "+w.vi,terms);
          button("🔊",function(){api.voice(w.zh,"zh-CN")},p);
        });
      }
      button("🎧 Nghe và viết chính tả",function(){api.page("audio")});
      button("📚 Làm sách bài tập",function(){api.page("workbook")});
      return;
    }

    add("h3","课文 · Nội dung bài khóa");
    pack.summary.forEach(function(section){
      var card=contentCard(section[0]);
      add("p",section[1],card);
    });
    add("p","Ghi chú: phần này là tóm tắt biên soạn bằng tiếng Việt, không phải bản chép nguyên văn từ giáo trình.");
    button("Đi đến nghe – viết chính tả",function(){api.page("audio")});
    button("Đọc hiểu có chữa bài",function(){api.page("workbook")});
  }
  function listen(){
    add("h3","听力 · Nghe sách bài tập (14 câu)");
    add("p","Audio gốc từ bộ NGHE BÀI TẬP HSK5-"+(n>=19?"HẠ":"THƯỢNG")+" bạn đã cung cấp. Chọn Phần 1 (câu 1–6) hoặc Phần 2 (câu 7–14), nghe rồi đánh đáp án A/B/C/D; không cần đặt mốc thời gian.");
    var player=add("audio");player.controls=true;player.preload="metadata";player.style.width="100%";
    var status=add("p","Chọn Phần 1 hoặc Phần 2 để nghe audio gốc.");status.className="muted";status.setAttribute("aria-live","polite");
    var controls=add("div");controls.className="actions";
    var currentUrl=null, activePart=1;
    function originalUrl(part){return "./audio/workbook/"+String(n).padStart(2,"0")+"-"+part+".mp3"}
    function playPart(part){
      activePart=part;
      if(currentUrl){URL.revokeObjectURL(currentUrl);currentUrl=null}
      player.src=originalUrl(part);
      player.playbackRate=Number(speed.value);
      status.textContent="Audio SBT gốc · Bài "+n+" · Phần "+part;
      player.play().catch(function(){status.textContent="Chưa phát được audio từ website. Bạn có thể chọn file MP3 gốc từ thiết bị bên dưới."});
    }
    button("▶ Phần 1 · Câu 1–6",function(){playPart(1)},controls);
    button("▶ Phần 2 · Câu 7–14",function(){playPart(2)},controls);
    button("↶ Lùi 5 giây",function(){if(player.src)player.currentTime=Math.max(0,player.currentTime-5)},controls);
    button("⟲ Nghe lại",function(){if(player.src){player.currentTime=0;player.play().catch(function(){})}},controls);
    var speed=add("select","",controls);
    [["0.75×",0.75],["1×",1],["1.25×",1.25]].forEach(function(x){var o=add("option",x[0],speed);o.value=x[1]});
    speed.value="1";speed.onchange=function(){player.playbackRate=Number(speed.value)};
    player.addEventListener("error",function(){if(!currentUrl)status.textContent="File audio gốc chưa được xuất bản hoặc không tải được. Bạn vẫn có thể chọn MP3 từ thiết bị.";});
    var fallback=add("details"),title=add("summary","Dùng file audio MP3 gốc từ máy khi cần",fallback);
    var input=add("input","",fallback);input.type="file";input.accept="audio/*,.mp3,.m4a,.wav";input.style.margin="10px 0";
    input.onchange=async function(){
      var file=input.files&&input.files[0];if(!file)return;
      if(currentUrl)URL.revokeObjectURL(currentUrl);
      currentUrl=URL.createObjectURL(file);player.src=currentUrl;status.textContent="Audio do bạn chọn: "+file.name;
      try{var db=await api.dbOpen();var tx=db.transaction("audio","readwrite");tx.objectStore("audio").put(file,"zhiyu-workbook-"+n);}catch(e){status.textContent+=" (không lưu được vào trình duyệt)"}
    };
    pack.listeningOptions.forEach(function(options,i){
      var card=choice(i+1,(pack.listeningQuestions&&pack.listeningQuestions[i])||"Nghe audio, chọn đáp án phù hợp.",options,pack.listeningKeys[i],function(f,ok){
        if(!ok&&pack.listeningExplanations&&pack.listeningExplanations[i]){
          var ex=pack.listeningExplanations[i];
          add("p","🔎 Từ khóa: "+ex[0],f);
          add("p","Dịch: "+ex[1],f);
          add("p","Giải thích: "+ex[2],f);
        }else if(!ok)add("p","Nghe lại phần tương ứng và chú ý từ khóa trong hội thoại.",f);
      });
      button("🎧 Nghe phần "+(i<6?1:2),function(){playPart(i<6?1:2)},card);
    });
    add("p","Nguồn audio: bộ MP3 SBT HSK5 "+(n>=19?"Hạ":"Thượng")+" do người học cung cấp. Không sử dụng website nghe bên thứ ba.");
  }
  function readingPractice(){
    if(Array.isArray(pack.officialReading)&&pack.officialReading.length){
      add("h3","阅读 · Đọc hiểu sách bài tập gốc (15–28)");
      add("p","Làm từng câu trước khi kiểm tra. Khi trả lời sai, hệ thống tô vàng ngay đoạn chứa từ khóa, chỉ dịch đoạn liên quan và giải thích đáp án.");
      pack.officialReading.forEach(function(group,g){
        var block=contentCard("Đoạn đọc "+(g+1));
        var passage=add("p",group.passage,block);
        passage.style.cssText="white-space:pre-wrap;line-height:2.15;font-size:19px;background:#eef4ed;padding:18px;border-radius:12px;margin:12px 0";
        group.qs.forEach(function(q){
          var key=pack.readingKeys[q.n-15];
          choice("R"+q.n,q.question,q.options,key,function(feedback,correct){
            passage.replaceChildren();
            var offset=group.passage.indexOf(q.keyword);
            if(!correct&&offset>=0){
              passage.append(document.createTextNode(group.passage.slice(0,offset)));
              var mark=add("mark",q.keyword,passage);
              mark.style.cssText="background:#ffe49a;color:#382c1d;font-weight:700";
              passage.append(document.createTextNode(group.passage.slice(offset+q.keyword.length)));
            }else passage.textContent=group.passage;
            if(!correct){
              add("p","🔎 关键词 · "+q.keyword,feedback);
              add("p","Dịch đoạn: "+q.translation,feedback);
              add("p","Giải thích: "+q.explanation,feedback);
            }
          },block);
        });
      });
      return;
    }

    if(pack.officialReadingInfo){
      var original=contentCard("📘 Đối chiếu sách bài tập gốc · Câu 15–28");
      add("p","Đáp án bên dưới lấy từ sách đáp án chính thức. Các đoạn định vị chỉ tóm ý của bài đọc, không phải bài đọc nguyên văn.",original);
      var keyBox=add("p","Đáp án đọc hiểu: "+Array.from(pack.readingKeys).map(function(k,i){return (i+15)+k}).join(" · "),original);
      keyBox.style.fontWeight="700";
      var details=add("details","",original);
      var summary=add("summary","Xem từ khóa và cách định vị câu 19–28 (theo sách)",details);
      summary.style.cursor="pointer";
      pack.officialReadingInfo.items.forEach(function(it){
        var item=add("div","",details);item.className="wbQuestion";
        add("strong","Câu "+it.n+" · Đáp án "+pack.readingKeys[it.n-15],item);
        var passage=add("p",it.passage,item);passage.style.lineHeight="2";
        var pos=it.passage.indexOf(it.keyword);
        if(pos>=0){
          passage.replaceChildren();
          passage.append(document.createTextNode(it.passage.slice(0,pos)));
          var h=add("mark",it.keyword,passage);h.style.background="#ffe49a";
          passage.append(document.createTextNode(it.passage.slice(pos+it.keyword.length)));
        }
        add("p","Dịch từ khóa: "+it.translation,item);
        add("p","Cách suy luận: "+it.explanation,item);
      });
    }
    if(!pack.readingPractice||!pack.readingPractice.length){add("p","Đoạn sách đọc hiểu gốc chưa được số hóa đủ để chấm trắc nghiệm một cách tin cậy. Phần trên chỉ hiển thị đáp án đã đối chiếu và từ khóa tham khảo; không tự tạo câu hỏi giả.");return;}
    add("h3","阅读 · Luyện đọc hiểu có giải thích (14 câu)");
    add("p","Đây là 14 đoạn luyện đọc NGẮN tự biên soạn cho Bài "+n+", không phải nguyên văn 14 câu hỏi của sách bài tập. Đáp án chấm theo các câu luyện tập này.");
    pack.readingPractice.forEach(function(item,i){
      var block=contentCard("阅读 "+(i+15));
      var paragraph=add("p",item.passage,block);
      paragraph.style.cssText="font-size:19px;line-height:2;padding:14px;border-radius:12px;background:#eff4ed;white-space:pre-wrap";
      choice("R"+(i+15),item.question,item.options,item.answer,function(feedback,correct){
        var pos=item.passage.indexOf(item.keyword);
        paragraph.replaceChildren();
        if(!correct&&pos>=0){
          paragraph.append(document.createTextNode(item.passage.slice(0,pos)));
          var mark=add("mark",item.keyword,paragraph);
          mark.style.background="#ffe49a";
          paragraph.append(document.createTextNode(item.passage.slice(pos+item.keyword.length)));
        }else{paragraph.textContent=item.passage}
        if(!correct){
          add("p","Từ khóa: "+item.keyword,feedback);
          add("p","Dịch ý: "+item.translation,feedback);
          add("p","Giải thích: "+item.explanation,feedback);
        }
      },block);
    });
  }
  function writing(){
    add("h3","书写 · Sắp xếp câu kéo thả (29–31)");
    add("p","Kéo từng cụm vào ô hoặc nhấn vào cụm theo thứ tự. Nhấn lại cụm đã chọn để bỏ ra.");
    var chunks=pack.writingChunks||[];
    chunks.forEach(function(parts,i){
      var index=29+i,card=contentCard("Câu "+index);
      var bank=add("div","",card),target=add("div","",card);
      bank.className="actions";target.className="actions";
      target.style.cssText="min-height:60px;padding:12px;margin:10px 0;border:2px dashed #a1b9a4;border-radius:12px";
      var chosen=Array.isArray(answers[index])?answers[index].slice():[];
      var feedback=add("p","",card);
      function draw(){
        bank.replaceChildren();target.replaceChildren();
        parts.forEach(function(w,j){
          if(!chosen.includes(j)){
            var b=button(w,function(){chosen.push(j);draw()},bank);
            b.draggable=true;
            b.ondragstart=function(e){e.dataTransfer.setData("text/plain",String(j))};
          }
        });
        chosen.forEach(function(j){
          button(parts[j],function(){chosen=chosen.filter(function(x){return x!==j});draw()},target);
        });
        answers[index]=chosen.slice();save();
      }
      target.ondragover=function(e){e.preventDefault()};
      target.ondrop=function(e){
        e.preventDefault();
        var j=Number(e.dataTransfer.getData("text/plain"));
        if(Number.isInteger(j)&&j>=0&&j<parts.length&&!chosen.includes(j)){chosen.push(j);draw()}
      };
      draw();
      button("Kiểm tra",function(){
        var answer=chosen.map(function(j){return parts[j]}).join("").replace(/[。！？，、\s]/g,"");
        var ref=pack.writing[i].replace(/[。！？，、\s]/g,"");
        feedback.textContent=answer===ref?"✓ Đúng":"Đáp án tham chiếu: "+pack.writing[i];
      },card);
    });
    add("h3","Viết đoạn văn · khoảng 80 chữ");
    add("p","Gợi ý từ bắt buộc: "+pack.writingTopic);
    var area=add("textarea");area.rows=7;area.style.cssText="width:100%;font-size:18px;line-height:1.8";
    area.placeholder="请用汉字写一段话……";area.value=answers[32]||"";
    var count=add("p");count.className="muted";
    area.oninput=function(){
      answers[32]=area.value;save();
      count.textContent=(area.value.match(/[\u3400-\u9fff]/g)||[]).length+" chữ Hán / khoảng 80";
    };area.oninput();
  }
  function review(){
    add("h3","Ôn từ vựng bằng flashcard");
    var arr=pack.words.filter(function(w){return !w.extra});var i=0;
    var c=contentCard(),h=add("h2","",c),meaning=add("p","",c),example=add("p","",c);
    function refresh(){h.textContent=arr[i].zh;meaning.textContent="";example.textContent="";}refresh();
    button("🔊 Nghe",function(){api.voice(arr[i].zh,"zh-CN")},c);
    button("Hiện nghĩa",function(){meaning.textContent=arr[i].py+" · "+arr[i].vi;example.textContent=arr[i].ex?arr[i].ex+" — "+arr[i].exvi:""},c);
    button("Tiếp theo",function(){i=(i+1)%arr.length;refresh()},c);
    var known=api.localGet("zhiyuKnown"+n,[]);
    button("✓ Đã thuộc",function(){if(!known.includes(arr[i].zh)){known.push(arr[i].zh);api.localPut("zhiyuKnown"+n,known)}i=(i+1)%arr.length;refresh()},c);
    add("p","Tiến độ được lưu theo từng bài trên trình duyệt.");
  }
  if(tab==="home")lessonButtons();
  else if(tab==="g")grammar();
  else if(tab==="r")readingIntro();
  else if(tab==="l")listen();
  else if(tab==="d")readingPractice();
  else if(tab==="w")writing();
  else if(tab==="review")review();
  else if(tab==="all"){listen();readingPractice();writing()}
  else lessonButtons();
}
window.ZHIYU_renderLesson=render;
})();
