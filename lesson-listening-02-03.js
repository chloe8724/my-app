/* Bài 2–3: câu hỏi nghe và phương án từ SBT HSK5 Thượng trang 15–16, 22–23; lời nghe và đáp án từ sách đáp án trang 5–12. */
window.ZHIYU_LISTEN_23={"2":{"title":"留串钥匙给父母","questions":["男的是什么意思？","女的是什么意思？","女的觉得姥爷怎么样？","女的为什么要做牛肉？","男的是什么意思？","女的是什么意思？","对于给她帮忙，男的是什么态度？","钥匙可能在哪儿？","他们因为什么事情吵架？","婆婆是什么人？","说话的两个人是什么关系？","妈妈最后的决定是什么？","这段话主要想告诉我们什么？","根据这段话，谁最应该微笑？"],"options":[["家里不会太脏","一年没回家了","今天别收拾了","今天到不了家"],["行李太重了","姑姑带行李","她有人帮忙","她自己拿得动"],["身体非常好","走路不方便","不经常锻炼","应该多走路"],["牛肉味道很香","儿子出差回来","丈夫出差回来","她最爱吃牛肉"],["不想换工作","很想换工作","工作很开心","快要退休了"],["小李已经知道了","小李应该告诉她","小李已经告诉她了","她谁也不会告诉"],["支持","同意","反对","犹豫"],["卧室里","床头柜上","钥匙柜里","妈妈不知道"],["孩子的自由","孩子的教育","孩子的工作","孩子的想象力"],["丈夫的爸爸","丈夫的妈妈","妻子的爸爸","妻子的妈妈"],["兄弟","夫妻","父子","母子"],["回自己家住","去姥姥家住","去舅舅家住","在儿子家住"],["微笑是一种语言","每个人都会微笑","微笑会让人快乐","微笑的基本要求"],["父母","客户","服务者","演员"]],"key":"CDBCADCCBBDACC","clues":["今天太晚了，明天再收拾","姑姑自己能行","我天天锻炼，身体好着呢","你爸今天出差回来","我都在这个厂里待了大半辈子了","我就当不知道","这种忙我坚决不能帮","就在门口的钥匙柜里","孩子的学习你到底管不管","我婆婆来了以后","妈，您和爸爸今天就在这儿住吧","现在走还能赶上最后一班车","微笑能够让我们的生活和心情变得愉快","对服务从业人员来说，微笑是最基本的职业要求"]},"3":{"title":"人生有选择，一切可改变。","questions":["男的是什么意思？","他们的鱼是怎么来的？","今天是什么天气？","男的为什么现在不走？","关于男的的母亲，下列哪项正确？","他们家怎么安排家务？","对于男的辞职，女的是什么态度？","女的为什么没参加聚会？","女的为什么不让男的抽烟？","关于女的，可以知道什么？","男的给女的什么建议？","女的是什么态度？","朋友是从哪儿给他打电话？","朋友为什么要给他打电话？"],"options":[["现在没有打算","刚刚开始准备","还有新的计划","没到时候出发"],["超市买的","自己钓的","别人送的","餐厅做的"],["下雨","晴天","闪电","有雾"],["天气不好","还没下班","还有工作","打不到车"],["她很平静","她受伤了","她来电话了","她没什么问题"],["丈夫做","妻子做","轮着做","一起做"],["十分支持","不能理解","觉得很有道理","觉得应该再考虑"],["没听说","不想去","有考试","要上课"],["这里近来着火了","最近天气不好","这里不能抽烟","抽烟有害健康"],["她姓丁","她生病了","她也是护士","她家里有事"],["做手工","开网店","搞装修","挣大钱"],["有点儿犹豫","很想试一试","准备开始做","觉得不可能"],["宿舍","墨尔本","西班牙","不知道"],["朋友心情不好","朋友需要帮助","他们约好打电话","他说过想去西班牙"]],"key":"CBDADCBDCCBACD","clues":["我们将再次出发","你今天下午不是钓回来好几条鱼吗","有大雾，航班取消了","外面又打雷又闪电的","只是被自行车蹭了一下，没受伤","我们会轮流做家务","你疯了吗？为什么突然要辞职？","报了个辅导班，周末要上课","这里挂着“请勿吸烟”的牌子","我跟丁护士换了个班","你可以开一家网店","也许可以考虑考虑","我现在在西班牙","那时候跟他说，我将来一定要去一次"]}};
window.ZHIYU_renderListening23=function(n,root,context){
  var d=window.ZHIYU_LISTEN_23[n],storageKey="zhiyuLesson"+n;
  if(!d)throw Error("Lesson 2/3 listening pack missing");
  var state=context.localGet(storageKey,{});
  function save(){context.localPut(storageKey,state)}
  function element(tag,value,parent){var e=document.createElement(tag);if(value!==undefined)e.textContent=value;(parent||root).appendChild(e);return e}
  function button(label,handler,parent){var b=element("button",label,parent);b.className="btn secondary";b.type="button";b.onclick=handler;return b}
  element("h3","听力 · Bài "+n+" · 14 câu hỏi gốc");
  element("p","Đọc câu hỏi, nghe audio gốc của sách bài tập rồi chọn A, B, C hoặc D. Sau khi chọn, nhấn Kiểm tra để xem đúng/sai và từ khóa.");
  var audio=element("audio");audio.controls=true;audio.preload="metadata";audio.style.width="100%";
  var status=element("p","Audio sách bài tập HSK5 Thượng, Bài "+n);status.className="muted";status.setAttribute("aria-live","polite");
  var bar=element("div");bar.className="actions";
  function trackUrl(part){return "./audio/workbook/"+String(n).padStart(2,"0")+"-"+part+".mp3?v=0412"}
  function playPart(part){
    audio.pause();audio.src=trackUrl(part);
    audio.load();
    status.textContent="Đang tải audio gốc Bài "+n+" · Phần "+part+"...";
    audio.play().then(function(){status.textContent="Đang phát audio gốc · Bài "+n+" · Phần "+part}).catch(function(err){
      status.textContent="Không phát được trong trình duyệt ("+(err&&err.name||"lỗi tải")+"). Dùng liên kết MP3 bên dưới để nghe trực tiếp.";
    });
  }
  button("▶ Phần 1 · Câu 1–6",function(){playPart(1)},bar);
  button("▶ Phần 2 · Câu 7–14",function(){playPart(2)},bar);
  for(var part of [1,2]){
    var direct=element("a","Mở MP3 gốc phần "+part,bar);
    direct.href=trackUrl(part);direct.target="_blank";direct.rel="noopener noreferrer";
    direct.style.cssText="display:inline-flex;align-items:center;padding:10px;color:#37634f;text-decoration:underline";
  }
  button("↶ Lùi 5 giây",function(){if(audio.src)audio.currentTime=Math.max(0,audio.currentTime-5)},bar);
  var speed=element("select","",bar);[0.75,1,1.25].forEach(function(v){var o=element("option",v+"×",speed);o.value=v});speed.value="1";speed.onchange=function(){audio.playbackRate=Number(speed.value)};
  audio.addEventListener("error",function(){
    if(audio.src.indexOf("/audio/workbook/")>=0)status.textContent="Không tải được audio trên trình duyệt. Hãy thử bấm Mở MP3 gốc phần 1/2 ngay phía trên.";
  });
  var fallback=element("details");element("summary","Chọn MP3 gốc từ máy nếu cần",fallback);
  var input=element("input","",fallback);input.type="file";input.accept="audio/*,.mp3,.m4a,.wav";var objectUrl=null;
  input.onchange=function(){var file=input.files&&input.files[0];if(!file)return;if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(file);audio.src=objectUrl;status.textContent="Audio: "+file.name};
  d.questions.forEach(function(prompt,i){
    var number=i+1,card=element("div");card.className="wbQuestion";
    element("strong","Câu "+number+" · "+prompt,card);
    var choices=element("div","",card);choices.className="wbChoices";
    var feedback=element("div","",card);feedback.setAttribute("aria-live","polite");
    d.options[i].forEach(function(option,j){
      var letter="ABCD"[j],b=button(letter+". "+option,function(){
        state[number]=letter;save();
        Array.from(choices.querySelectorAll("button")).forEach(function(x){x.classList.toggle("selected",x===b)});
        feedback.replaceChildren();
      },choices);
      b.classList.toggle("selected",state[number]===letter);
    });
    button("Kiểm tra",function(){
      feedback.replaceChildren();
      if(!state[number]){element("p","Hãy chọn một đáp án trước.",feedback);return}
      var answer=d.key[i],ok=state[number]===answer;
      var title=element("strong",ok?"✓ Chính xác":"✗ Đáp án: "+answer+". "+d.options[i]["ABCD".indexOf(answer)],feedback);
      title.style.color=ok?"#3e7652":"#b24c42";
      if(!ok){
        var mark=element("mark",d.clues[i],feedback);
        mark.style.cssText="background:#ffe49a;color:#32322d;display:inline-block;margin:8px 0;padding:4px;border-radius:5px";
        element("p","Từ khóa trích từ lời thoại chính thức, nghe lại đoạn này để đối chiếu câu trả lời.",feedback);
      }
    },card);
    button("🎧 Nghe lại phần "+(i<6?1:2),function(){playPart(i<6?1:2)},card);
  });
};