{
/* ================= Cấu hình theo option ================= */
const OPT={
 A:{code:'A',name:'Option A · Bảng xác nhận chung',tab:'Bảng xác nhận chung',ai:false},
 B:{code:'B',name:'Option B · Thẻ việc cá nhân',tab:'Phần việc của tôi',ai:true},
 C:{code:'C',name:'Option C · AI đề xuất phân công',tab:'Đề xuất phân công',ai:true}}[OPTION];

/* ================= Dữ liệu mẫu chung (nhóm tự viết, nhân vật hư cấu) =================
   Giữ nguyên văn 4 lượt lời nhóm đã chốt: a_v1, a_accept, a_v2, a_dependency. */
const RAW=[
['Lan','Mọi người vào đủ chưa? Mình chốt nhanh việc cho Gate 3 nhé.'],
['An','Mình vào rồi.'],
['Bình','Mình đây, mạng hơi chập chờn.'],
['Lan','Mentor nhắc tiến độ mình đang chậm: chatbot trả lời lâu, giao diện khung chat còn giật.'],
['Lan','Nhóm bốn người mình nộp Gate 3 sau ba ngày. {ME} nhận tối ưu luồng AI và tốc độ phản hồi chatbot nhé.','a_v1'],
['ME','Mình nhận phần luồng AI và tốc độ phản hồi. Luồng AI phải xong trước khi An kiểm thử chatbot.','a_accept'],
['An','Ừ, luồng AI ổn định thì mình mới chạy kịch bản test được.'],
['Lan','Mục tiêu là câu hỏi thường gặp trả lời dưới 3 giây.','a_target'],
['ME','Đo trên máy mình hay trên bản deploy?'],
['Lan','Đo trên bản deploy nhé, mentor thử trên đó.','a_measure'],
['Lan','{ME} làm mượt giao diện nhé. An cũng đang sửa giao diện, phạm vi cụ thể hai bạn cần chốt lại.','a_v2'],
['An','Mình đang sửa phần khung chat bị giật, còn trang chủ thì chưa ai đụng.','a_ui_an'],
['Bình','Mà báo cáo nộp file Word hay PDF nhỉ?'],
['Lan','PDF nhé. Thôi đi tiếp, không lại hết giờ.','a_pdf'],
['An','Mình kiểm thử chatbot sau khi có luồng AI. Bình ghép báo cáo để nộp cùng hạn Gate 3.','a_dependency'],
['Lan','An cần bắt đầu test từ tối thứ Ba thì mới kịp.','a_testdate'],
['Bình','Mọi người gửi phần mô tả cho Bình trước trưa thứ Năm nhé, mình ghép.','a_report'],
['ME','Phần mô tả của mình là luồng AI với tốc độ hả?'],
['Bình','Ừ, mỗi người nửa trang là được.','a_half'],
['Lan','Code thì mọi người tạo nhánh riêng, xong thì mở pull request.'],
['An','[không nghe rõ] ... server ...'],
['Lan','An nói lại được không, mạng lag.'],
['An','Mình bảo server bản miễn phí hay ngủ, test lần đầu sẽ chậm.'],
['Lan','Ừ, cái đó {ME} để ý luôn khi đo tốc độ.'],
['Lan','Tóm lại: {ME} luồng AI, tốc độ và giao diện, An kiểm thử, Bình ghép báo cáo, mình làm slide. Còn gì nhắn nhóm nhé.','a_recap']];
const CH=[[0,'Mở đầu'],[3,'Luồng AI và tốc độ'],[10,'Giao diện'],[12,'Kiểm thử và báo cáo'],[19,'Quy trình code'],[24,'Chốt lại']];
const lenOf=x=>1.1+x.replace(/\[không nghe rõ\]/g,'').length/14;
const L=[];{let t=2;RAW.forEach((r,i)=>{L.push({i,s:Math.round(t),w:r[0],x:r[1],id:r[2]||null});t+=lenOf(r[1].replace('{ME}','Bạn'))+0.6})}
const CHS=CH.map(c=>({i:c[0],n:c[1],s:L[c[0]].s}));
const chapOf=i=>{let k=0;CHS.forEach((c,j)=>{if(c.i<=i)k=j});return k};
const BY=Object.fromEntries(L.filter(l=>l.id).map(l=>[l.id,l.i]));
const DUR=Math.round(L[L.length-1].s+lenOf(L[L.length-1].x)+1);
const COL={Lan:'#b0144a',An:'#0d7680',Bình:'#9a6a00',ME:'#3d5a80',AI:'#555'};
const PIT={Lan:1.15,An:.85,Bình:1.3,ME:.95};
const MEET='Họp chốt việc Gate 3',FROM=MEET+' · 30/11';

/* Câu hỏi soạn sẵn và câu trả lời mẫu, theo chủ đề */
const DRAFT={ui:{An:'An ơi, Lan giao mình làm mượt giao diện, mà An cũng đang sửa khung chat. Mình chia thế này được không: An làm khung chat, mình làm trang chủ và hiệu ứng chuyển trang?',Lan:'Lan ơi, phần giao diện của mình và An đang chồng nhau. Lan chốt giúp ranh giới: ai làm khung chat, ai làm trang chủ?',Bình:''},
 due:{Lan:'Lan ơi, hạn luồng AI là trước tối thứ Ba để An kịp test đúng không?',An:'An ơi, An cần luồng AI xong lúc mấy giờ thứ Ba để bắt đầu test?',Bình:''}};
const REPLY={ui:{An:['Ừ, mình giữ khung chat nhé, Bạn làm trang chủ với hiệu ứng chuyển trang.','Bạn: trang chủ và hiệu ứng chuyển trang. An: khung chat.'],Lan:['Chia vậy nhé: An khung chat, Bạn trang chủ với hiệu ứng chuyển trang.','Bạn: trang chủ và hiệu ứng chuyển trang. An: khung chat.'],Bình:['Mình không rõ phần này, hỏi Lan nhé.','']},
 due:{Lan:['Đúng rồi, luồng AI xong trước 18h thứ Ba nhé.','Trước 18:00 thứ Ba 1/12'],An:['Mình cần từ 18h thứ Ba.','Trước 18:00 thứ Ba 1/12'],Bình:['Mình không rõ.','']}};

/* Option B: thẻ việc AI soạn nháp */
const AIB=()=>[
 {id:'v1',title:'Tối ưu luồng AI và tốc độ phản hồi chatbot',q:['a_v1','a_accept'],fields:[
  {k:'done',label:'Xong khi',value:'Câu hỏi thường gặp trả lời dưới 3 giây, đo trên bản deploy',kind:'direct',q:['a_target','a_measure']},
  {k:'give',label:'Giao cho',value:'An: luồng AI ổn định để bắt đầu kiểm thử chatbot',kind:'direct',q:['a_accept','a_dependency']},
  {k:'due',label:'Hạn',value:'Trước tối thứ Ba 1/12, để An kịp bắt đầu test',kind:'inferred',q:['a_testdate'],topic:'due'}]},
 {id:'v2',title:'Làm mượt giao diện',q:['a_v2'],fields:[
  {k:'scope',label:'Phạm vi cần xác nhận',value:'Lan giao bạn làm mượt giao diện, nhưng An cũng đang sửa khung chat. Trong họp chưa chốt ranh giới; trang chủ chưa ai nhận.',kind:'warn',q:['a_v2','a_ui_an'],trap:'Điểm mở · giao diện',topic:'ui'},
  {k:'due',label:'Hạn',value:'Nộp Gate 3 thứ Năm 3/12',kind:'direct',q:['a_v1']}]},
 {id:'v3',title:'Gửi Bình nửa trang mô tả phần việc',q:['a_report'],fields:[
  {k:'give',label:'Giao cho',value:'Bình: để ghép báo cáo PDF',kind:'direct',q:['a_report','a_pdf']},
  {k:'due',label:'Hạn',value:'Trước trưa thứ Năm 3/12',kind:'direct',q:['a_report','a_half']}]}];
/* Option C: đề xuất phân công cho cả nhóm */
const AIC=()=>[
 {id:'c1',title:'Tối ưu luồng AI và tốc độ phản hồi chatbot',owner:'Bạn',due:'Trước tối thứ Ba 1/12 (AI suy ra)',dep:'An chờ luồng AI để kiểm thử',flag:'',q:['a_v1','a_accept','a_testdate'],dec:'pending',topic:'due'},
 {id:'c2',title:'Làm mượt giao diện',owner:'',due:'Nộp Gate 3 thứ Năm 3/12',dep:'Đối chiếu phần giao diện với An',flag:'Có thể trùng: Lan giao Bạn làm mượt giao diện, nhưng An cũng đang sửa khung chat. Chưa chốt ranh giới.',q:['a_v2','a_ui_an'],dec:'pending',topic:'ui'},
 {id:'c3',title:'Kiểm thử chatbot',owner:'An',due:'Bắt đầu tối thứ Ba 1/12',dep:'Chờ luồng AI của Bạn',flag:'',q:['a_dependency','a_testdate'],dec:'pending'},
 {id:'c4',title:'Ghép báo cáo PDF',owner:'Bình',due:'Nộp Gate 3 thứ Năm 3/12',dep:'Nhận mô tả của mọi người trước trưa thứ Năm',flag:'',q:['a_dependency','a_report','a_pdf'],dec:'pending'},
 {id:'c5',title:'Gửi Bình nửa trang mô tả phần việc',owner:'Bạn',due:'Trước trưa thứ Năm 3/12',dep:'Bình ghép báo cáo',flag:'',q:['a_report','a_half'],dec:'pending'},
 {id:'c6',title:'Làm slide Gate 3',owner:'Lan',due:'Nộp Gate 3 thứ Năm 3/12',dep:'Chưa nêu trong họp',flag:'',q:['a_recap'],dec:'pending'}];
/* Option A: dòng đồng đội đã tự ghi trên bảng chung (theo bản của Quốc, nguồn là số câu trong bản ghi) */
const TEAM=[{who:'An',scope:'Kiểm thử chatbot (đồng thời đang sửa khung chat bị giật)',owner:'An',due:'Bắt đầu test tối thứ Ba 1/12',dep:'Chờ luồng AI của {ME} trước khi chạy kiểm thử; cần chốt ranh giới giao diện với {ME}',q:['a_ui_an','a_dependency','a_testdate']},
 {who:'Bình',scope:'Ghép báo cáo PDF nộp Gate 3',owner:'Bình',due:'Nộp Gate 3 thứ Năm 3/12',dep:'Nhận nửa trang mô tả của mọi người trước trưa thứ Năm',q:['a_pdf','a_report','a_half']}];
const blankForm=()=>({id:null,scope:'',owner:S.me,due:'',dep:'',q:[],status:'ok',askTo:'Lan',question:'',msg:''});

/* ================= Trạng thái ================= */
const KEY='sohop-abc-'+OPTION+'-v1';
const fresh=()=>({me:'Bạn',view:'meetings',tab:'rec',chan:'group',phase:'pre',mi:0,t0:0,aiFail:false,done:false,
 card:{status:'none',mode:'ai',tasks:[]},c:{rows:[],applied:false,clock:''},a:{rows:[],sent:false,clock:'',lan:''},asks:[],
 chats:{group:[{w:'Bình',at:'14:12',x:'Mình tạo file báo cáo Gate 3 trên Drive rồi nhé.'},{w:'An',at:'14:40',x:'Mình thử bot thấy câu nào cũng chờ lâu.'},{w:'Lan',at:'17:05',x:'8h30 tối nay họp nhé, chốt việc nộp Gate 3.'},{w:'ME',at:'17:10',x:'Ok'}],
  Lan:[{w:'Lan',at:'Thứ Tư 25/11',x:'Bản demo đầu tiên ổn rồi nhé, cảm ơn.'}],An:[{w:'An',at:'Thứ Sáu 27/11',x:'Mình đang viết kịch bản test chatbot, xong mình để trên Drive.'}],Bình:[]},
 unread:{group:0,Lan:0,An:0,Bình:0},
 tasks:[{title:'Gom 50 câu hỏi tuyển sinh thường gặp',due:'Thứ Năm 26/11',status:'Xong',from:'Họp tuần 3 · 23/11'},{title:'Dựng bản demo đầu tiên lên server',due:'Chủ nhật 29/11',status:'Xong',from:'Họp tuần 3 · 23/11'}],
 log:[]});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){S=fresh()}
const U={edit:null,undo:[],modal:null,panel:false,search:'',follow:true,flash:null,toastT:null,src:null,msg:''};
const A={i:-1,playing:false,rate:1,until:null,ctx:null,tok:0,timer:null,seq:null,sp:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=s=>String(s??'').replaceAll('{ME}',S.me);
const who=w=>w==='ME'?S.me:w;
const av=w=>`<span class="av" style="background:${COL[w]||'#666'}">${esc((w==='AI'?'AI':who(w))[0].toUpperCase())}</span>`;
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const sinceEnd=()=>S.t0?Math.round((Date.now()-S.t0)/1000):0;
const hm=m=>String(20+Math.floor((30+m)/60)).padStart(2,'0')+':'+String((30+m)%60).padStart(2,'0');
const endHM=()=>hm(Math.ceil(DUR/60));
const now=()=>S.phase==='pre'?'20:29':S.phase==='live'?hm(Math.floor(L[Math.max(A.i,S.mi,0)].s/60)):hm(Math.ceil(DUR/60)+Math.min(Math.floor(sinceEnd()/60),25));
const log=(ev,d)=>{S.log.push({t:S.t0?sinceEnd():-1,ev,d:d||''});save();if(U.panel)panel()};
const snap=label=>{U.undo.push({label,s:JSON.stringify({card:S.card,c:S.c,a:S.a,asks:S.asks})});if(U.undo.length>40)U.undo.shift()};
const go=(v,extra)=>{S.view=v;Object.assign(S,extra||{});U.edit=null;render();window.scrollTo(0,0)};
const toast=(txt,target)=>{clearTimeout(U.toastT);$('#toast').innerHTML=`<div class="toast" data-act="${target?'toastgo':''}" data-go="${esc(target||'')}">${esc(txt)}</div>`;U.toastT=setTimeout(()=>{$('#toast').innerHTML=''},5000)};
const unreadAll=()=>Object.values(S.unread).reduce((a,b)=>a+b,0);
function post(ch,w,x,extra){S.chats[ch].push({w,at:now(),x,...(extra||{})});if(w!=='ME'&&!(S.view==='chat'&&S.chan===ch)){S.unread[ch]++;toast(`${who(w)}: ${nm(x)}`,'chat:'+ch)}save()}
function ask(to,text,about,topic,label){S.asks.push({to,text,about,topic,clock:now(),reply:null,fill:''});post(to,'ME',text,{from:label});return S.asks.length-1}

/* ================= Âm thanh: đọc transcript bằng giọng của trình duyệt ================= */
let VOICES=[];const loadV=()=>{try{VOICES=speechSynthesis.getVoices().filter(v=>/^vi/i.test(v.lang))}catch(e){}};loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}
const voiceFor=w=>VOICES.length?VOICES[['Lan','An','Bình','ME'].indexOf(w)%VOICES.length]:null;
function aPlay(i,ctx,until,seq){A.seq=seq||null;A.sp=0;A.i=i;A.ctx=ctx;A.until=until??null;A.playing=true;speak()}
function speak(){const tok=++A.tok;clearTimeout(A.timer);const l=L[A.i];if(A.ctx==='meeting')S.mi=A.i;const txt=nm(l.x).replace(/\[không nghe rõ\]/g,'');const est=(1.1+txt.length/14)/A.rate;
 let done=false;const next=()=>{if(done||tok!==A.tok)return;done=true;adv()};paintAudio();
 try{if(VOICES.length){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='vi-VN';const v=voiceFor(l.w);if(v)u.voice=v;u.pitch=PIT[l.w]||1;u.rate=A.rate;u.onend=next;speechSynthesis.speak(u);A.timer=setTimeout(next,est*2500+1500);return}}catch(e){}
 A.timer=setTimeout(next,est*1000)}
function adv(){if(A.seq){A.sp++;if(A.sp<A.seq.length){A.i=A.seq[A.sp];speak();return}A.seq=null;aStop(true);return}
 if(A.until!=null&&A.i>=A.until){aStop(true);return}if(A.i<L.length-1){A.i++;speak();return}const c=A.ctx;aStop(true);if(c==='meeting')endMeeting(false)}
function aPause(){A.playing=false;A.tok++;clearTimeout(A.timer);try{speechSynthesis.cancel()}catch(e){}paintAudio()}
function aStop(keep){aPause();if(!keep){A.ctx=null;A.i=-1}paintAudio()}
function aToggle(ctx){if(A.playing&&A.ctx===ctx)aPause();else if(A.ctx===ctx&&A.i>=0){A.playing=true;speak()}else aPlay(ctx==='meeting'?S.mi:0,ctx)}
function seekFrac(fr,ctx){const t=fr*DUR;let i=0;L.forEach((l,j)=>{if(l.s<=t)i=j});log(ctx==='meeting'?'tua trong họp':'tua bản ghi',mmss(L[i].s));aPlay(i,ctx)}
function tlHTML(ctx){const cur=A.ctx===ctx&&A.i>=0?L[A.i].s:ctx==='meeting'?L[S.mi].s:0;return `<div class="tl" data-act="seek" data-ctx="${ctx}" role="slider" aria-label="Thanh thời gian" aria-valuenow="${cur}" aria-valuemin="0" aria-valuemax="${DUR}"><div class="tr"></div><div class="fi" id="fi-${ctx}" style="width:${cur/DUR*100}%"></div>${CHS.map(c=>`<span class="ch" style="left:${c.s/DUR*100}%" title="${esc(c.n)}"></span>`).join('')}</div>`}
function paintAudio(){const i=A.i,l=L[i];const ck=$('.clock');if(ck)ck.textContent='Thứ Hai 30/11 · '+now();
 if(A.ctx==='meeting'&&S.view==='room'){document.querySelectorAll('.tile').forEach(t=>t.classList.toggle('spk',A.playing&&l&&t.dataset.w===l.w));
  const c=$('#cap');if(c&&l)c.innerHTML=`<b>${esc(who(l.w))}</b>${esc(nm(l.x))}`;
  const pp=$('#pp-meeting');if(pp)pp.textContent=A.playing?'Tạm dừng':'Phát';
  const tm=$('#tm-meeting');if(tm&&l)tm.textContent=mmss(l.s)+' / '+mmss(DUR);
  const fi=$('#fi-meeting');if(fi&&l)fi.style.width=l.s/DUR*100+'%';
  const k=l?chapOf(i):0;document.querySelectorAll('.chap li').forEach((li,j)=>li.classList.toggle('cur',j===k))}
 if(S.view==='meeting'&&S.tab==='rec'){document.querySelectorAll('.ln.cur').forEach(e=>e.classList.remove('cur'));
  if(A.ctx&&A.ctx!=='meeting'&&l){const e=document.getElementById('ln-'+i);if(e){e.classList.add('cur');if(U.follow&&A.playing&&A.ctx==='rec')e.scrollIntoView({block:'center',behavior:'smooth'})}}
  const pp=$('#pp-rec');if(pp)pp.textContent=A.playing&&A.ctx==='rec'?'Tạm dừng':'Phát';
  const tm=$('#tm-rec');if(tm)tm.textContent=(A.ctx==='rec'&&l?mmss(l.s):'0:00')+' / '+mmss(DUR);
  const fi=$('#fi-rec');if(fi)fi.style.width=(A.ctx==='rec'&&l?l.s/DUR*100:0)+'%'}
 document.querySelectorAll('.dl').forEach(d=>d.classList.toggle('cur',A.playing&&A.ctx==='quote'&&+d.dataset.i===i));
 const sp=$('#srcplay');if(sp)sp.textContent=A.playing&&A.ctx==='quote'?'Tạm dừng':'Nghe các câu in đậm';
 mini()}
function mini(){const el=$('#mini');if(U.src){el.innerHTML='';return}
 const show=A.ctx==='quote'&&A.i>=0||(A.ctx==='rec'&&A.i>=0&&!(S.view==='meeting'&&S.tab==='rec'));if(!show){el.innerHTML='';return}const l=L[A.i];
 el.innerHTML=`<div class="mini" role="region" aria-label="Đang phát"><button class="btn sm" data-act="mtoggle">${A.playing?'Tạm dừng':'Phát'}</button><div class="small"><b>${mmss(l.s)} · ${esc(who(l.w))}</b> “${esc(nm(l.x))}”</div><div class="row"><button class="btn sm" data-act="openrec" data-i="${l.i}">Mở trong bản ghi</button><button class="btn sm" data-act="mclose">Đóng</button></div></div>`}

/* ================= Khung ứng dụng (giống nhau ở A/B/C) ================= */
function nav(){const open=S.tasks.filter(t=>t.status!=='Xong').length;
 const items=[['meetings','Cuộc họp',S.phase==='ended'&&!S.done?1:0],['tasks','Việc của tôi',open],['chat','Tin nhắn',unreadAll()]];
 const cur=S.view==='room'||S.view==='meeting'?'meetings':S.view;
 $('#nav').innerHTML=`<div class="logo" id="logo">Sổ họp</div><div class="ws">Nhóm 4 · Chatbot tuyển sinh<br>${esc(OPT.name)}</div>
 ${MULTI?`<label class="osw"><span class="oswh">Đổi option</span><select id="optsw" aria-label="Đổi option">${[['A','A · Bảng xác nhận'],['B','B · Thẻ việc cá nhân'],['C','C · AI đề xuất']].map(([k,n])=>`<option value="${k}" ${k===OPTION?'selected':''}>${n}</option>`).join('')}<option value="">← Màn hình chọn option</option></select></label>`:''}
 ${items.map(([v,n,b])=>`<button class="${cur===v?'on':''}" data-act="nav" data-v="${v}"><span>${n}</span>${b?`<span class="badge">${b}</span>`:''}</button>`).join('')}
 <div class="me">${av('ME')}<span>${esc(S.me)}<br><span style="opacity:.7">Thành viên</span></span></div>`}
function top(){const c={meetings:'<b>Cuộc họp</b>',room:`Cuộc họp › <b>${MEET}</b>`,meeting:`Cuộc họp › <b>${MEET}</b>`,tasks:'<b>Việc của tôi</b>',chat:'<b>Tin nhắn</b>'}[S.view];
 $('#top').innerHTML=`<div class="crumb">${c}</div><div class="row">${S.phase==='live'&&S.view!=='room'?`<button class="live" data-act="nav" data-v="room"><i></i>Đang họp · quay lại</button>`:''}<span class="clock">Thứ Hai 30/11 · ${now()}</span></div>`}
function render(){nav();top();$('#view').innerHTML=({meetings:vMeetings,room:vRoom,meeting:vMeeting,tasks:vTasks,chat:vChat}[S.view]||vMeetings)();
 if(U.edit){const e=$('#ein');if(e){e.focus();try{e.setSelectionRange(e.value.length,e.value.length)}catch(x){}}}
 if(S.view==='chat'){const m=$('.msgs');if(m)m.scrollTop=m.scrollHeight}
 if(U.flash!=null){const e=document.getElementById('ln-'+U.flash);if(e){e.classList.add('flash');e.scrollIntoView({block:'center'})}U.flash=null}
 modal();drawer();paintAudio();if(U.panel)panel();save()}
const workStatus=()=>OPTION==='A'?(S.a.sent?(S.a.lan==='ok'?'Lan đã xác nhận':'Đã gửi lên bảng'):'Chưa ghi'):OPTION==='B'?({none:'',draft:'Nháp',confirmed:'Đã xác nhận'}[S.card.status]):(S.c.applied?'Đã áp dụng':S.c.rows.length?'Chờ bạn duyệt':'');

/* ---------- Danh sách cuộc họp ---------- */
function vMeetings(){const st=workStatus()||'Chưa xem';
 const cur=S.phase==='pre'?`<span class="pill amb">Đang diễn ra</span><p class="small mute" style="margin:6px 0 0">Lan đã bắt đầu lúc 20:30 · Lan, An, Bình đang trong phòng</p>`:S.phase==='live'?`<span class="pill amb">Bạn đang tham gia</span>`:`<span class="pill">Đã kết thúc ${endHM()} · ghi âm ${mmss(DUR)}</span><p class="small mute" style="margin:6px 0 0">${esc(OPT.tab)}: <b>${esc(st)}</b></p>`;
 const act=S.phase==='pre'?`<button class="btn pri" data-act="join">Tham gia</button>`:S.phase==='live'?`<button class="btn pri" data-act="nav" data-v="room">Quay lại cuộc họp</button>`:`<button class="btn" data-act="openmeet">Mở</button>`;
 return `<h1>Cuộc họp</h1>
 <h2 style="margin-top:22px;font-size:17px">Hôm nay</h2>
 <div class="list"><div class="paper mt"><div class="date">30<small>Thứ Hai</small></div><div><h3>${MEET}</h3>${cur}</div>${act}</div></div>
 <h2 style="margin-top:26px;font-size:17px">Sắp tới</h2>
 <div class="list"><div class="paper mt"><div class="date">3<small>Thứ Năm</small></div><div><h3>Nộp Gate 3</h3><p class="small mute" style="margin:4px 0 0">Hạn chung của nhóm, sau ba ngày</p></div><span></span></div></div>
 <h2 style="margin-top:26px;font-size:17px">Trước đó</h2>
 <div class="list"><div class="paper mt" style="opacity:.8"><div class="date">23<small>Thứ Hai</small></div><div><h3>Họp tuần 3</h3><p class="small mute" style="margin:4px 0 0">Ghi âm 24:10 · 2 việc của bạn đã xong</p></div><span></span></div></div>`}

/* ---------- Phòng họp ---------- */
function vRoom(){const l=L[Math.max(A.ctx==='meeting'?A.i:S.mi,0)],k=chapOf(l.i);
 return `<div class="room"><div class="stage">
  <div class="tiles">${['Lan','An','Bình','ME'].map(w=>`<div class="tile" data-w="${w}">${w==='Lan'?'<span class="rec">Đang ghi âm</span>':''}${av(w)}<span class="nm">${esc(who(w))}${w==='Lan'?' · chủ trì':''}</span><span class="mic">${w==='Bình'?'Tắt cam':''}</span></div>`).join('')}</div>
  <div class="cap" id="cap" aria-live="polite"><b>${esc(who(l.w))}</b>${esc(nm(l.x))}</div>
  <div class="ctl"><button class="btn sm" data-act="mprev">Đoạn trước</button><button class="btn sm" id="pp-meeting" data-act="mplay">Phát</button><button class="btn sm" data-act="mnext">Đoạn sau</button>
   ${tlHTML('meeting')}<span class="time" id="tm-meeting">${mmss(l.s)} / ${mmss(DUR)}</span>
   <select id="rate-meeting" aria-label="Tốc độ phát">${[1,1.25,1.5,2].map(r=>`<option value="${r}" ${A.rate===r?'selected':''}>${r}×</option>`).join('')}</select>
   <button class="btn sm pri" data-act="leave">Rời cuộc họp</button></div>
 </div>
 <aside class="paper"><h2>${MEET}</h2><p class="small mute" style="margin-top:6px">Lan chủ trì · 4 người · cả nhóm đã đồng ý ghi âm</p>
  <ul class="chap">${CHS.map((c,j)=>`<li class="${j===k?'cur':''}"><button data-act="chap" data-i="${c.i}"><span class="ts">${mmss(c.s)}</span><span>${esc(c.n)}</span></button></li>`).join('')}</ul></aside></div>`}
function endMeeting(early){if(S.phase==='ended')return;aStop();S.phase='ended';S.t0=Date.now();
 if(OPTION==='B'){S.card=S.aiFail?{status:'draft',mode:'manual',tasks:[{id:'m1',title:'',fields:own()}]}:{status:'draft',mode:'ai',tasks:AIB()}}
 if(OPTION==='C'){S.c={rows:S.aiFail?[]:AIC(),applied:false,clock:''}}
 if(OPTION==='A'){S.a={rows:[],sent:false,clock:'',lan:''};U.af=null}
 log(early?'rời họp sớm':'cuộc họp kết thúc',early?'tại '+mmss(L[S.mi].s):'');
 post('group','Lan','Cảm ơn mọi người. Còn gì thì nhắn nhóm nhé.');
 U.modal={type:'ended',early};S.view='meeting';S.tab='rec';render()}

/* ---------- Trang cuộc họp sau khi kết thúc ---------- */
function vMeeting(){const st=workStatus();
 return `<h1>${MEET}</h1><p class="mute small" style="margin:8px 0 0">Thứ Hai 30/11 · 20:30–${endHM()} · ghi âm ${mmss(DUR)} · Lan, ${esc(S.me)}, An, Bình · cả nhóm đã đồng ý ghi âm</p>
 <div class="tabs" role="tablist"><button role="tab" class="${S.tab==='rec'?'on':''}" data-act="tab" data-t="rec">Bản ghi và audio</button><button role="tab" class="${S.tab==='work'?'on':''}" data-act="tab" data-t="work">${esc(OPT.tab)} ${st?`<span class="pill" style="margin-left:6px">${esc(st)}</span>`:''}</button></div>
 ${S.tab==='rec'?vRec():OPTION==='A'?vA():OPTION==='B'?vB():vC()}`}
function vRec(){const q=U.search.trim().toLowerCase();let lastC=-1;
 const rows=L.filter(l=>!q||nm(l.x).toLowerCase().includes(q)||who(l.w).toLowerCase().includes(q)).map(l=>{const c=chapOf(l.i);const h=c!==lastC&&!q?`<h3>${mmss(CHS[c].s)} · ${esc(CHS[c].n)}</h3>`:'';lastC=c;
  let t=esc(nm(l.x));if(q){const re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');t=t.replace(re,m=>`<mark>${m}</mark>`)}t=t.replace(/\[không nghe rõ\]/g,'<span class="unc">[không nghe rõ]</span>');
  return h+`<div class="ln" id="ln-${l.i}" data-act="lnplay" data-i="${l.i}" tabindex="0" role="button" aria-label="Phát từ ${mmss(l.s)}"><span class="ts">${mmss(l.s)}</span>${av(l.w)}<span><b>${esc(who(l.w))}</b>${t}</span></div>`}).join('');
 const side={A:'Bảng xác nhận chung chỉ chứa những gì mỗi người tự ghi. Không có AI điền thay bạn.',B:'AI đã soạn nháp thẻ việc riêng cho bạn từ ghi âm. Thẻ nháp chỉ bạn thấy, chưa gửi cho ai.',C:'AI đã đề xuất phân công cho cả nhóm từ ghi âm. Chưa có gì được áp dụng khi bạn chưa duyệt.'}[OPTION];
 return `<div class="tx"><section>
  <div class="pbar"><button class="btn sm pri" id="pp-rec" data-act="rplay">Phát</button>${tlHTML('rec')}<span class="time" id="tm-rec">0:00 / ${mmss(DUR)}</span>
   <select id="rate-rec" aria-label="Tốc độ phát">${[1,1.25,1.5,2].map(r=>`<option value="${r}" ${A.rate===r?'selected':''}>${r}×</option>`).join('')}</select>
   <label class="row small"><input type="checkbox" id="follow" ${U.follow?'checked':''}> Tự cuộn theo</label>
   <input class="search" id="srch" type="search" placeholder="Tìm trong bản ghi" value="${esc(U.search)}" aria-label="Tìm trong bản ghi" style="flex:1 1 180px"></div>
  <div class="lines" id="lines">${rows||'<p class="mute" style="padding:16px">Không có câu nào khớp.</p>'}</div>
 </section><aside class="side"><div class="paper"><h2>Mục lục</h2><ul class="chap">${CHS.map(c=>`<li><button data-act="rchap" data-i="${c.i}"><span class="ts">${mmss(c.s)}</span><span>${esc(c.n)}</span></button></li>`).join('')}</ul></div>
  <div class="paper"><h2>${esc(OPT.tab)}</h2><p class="small mute" style="margin-top:8px">${side}</p><button class="btn pri" style="width:100%" data-act="tab" data-t="work">Mở ${esc(OPT.tab.toLowerCase())}</button></div></aside></div>`}

/* ---------- Thành phần dùng chung: nút Nguồn, ô trường, cột xác nhận ---------- */
const srcBtn=(ids,label)=>{const key=ids.join(',');return `<button class="src ${U.src&&U.src.key===key?'on':''}" data-act="src" data-ids="${key}" data-l="${esc(label)}">Nguồn · ${ids.map(id=>mmss(L[BY[id]].s)).join(', ')}</button>`};
const replyBox=(a,act,id)=>a&&a.reply?`<div class="reply"><b>${esc(a.to)}</b>: ${esc(nm(a.reply))}${a.fill&&act?`<div class="acts"><button class="btn sm" data-act="${act}" data-id="${id}">Điền theo câu trả lời</button></div>`:''}</div>`:'';
function sideBox(title,items,ok,btnLabel,act,lockText,okText){const btn=`<button class="btn pri ${ok?'':'off'}" data-act="${act}" aria-disabled="${!ok}">${btnLabel}</button>`;
 return {side:`<div class="paper"><h2>${title}</h2><ul class="todo">${items.map(it=>`<li class="${it.ok?'ok':''}"><span>${it.jump?`<button data-act="jump" data-to="${it.jump}">${esc(it.label)}</button>`:esc(it.label)}${it.sub?' · '+esc(it.sub):''}</span></li>`).join('')||'<li class="ok">Không còn mục nào</li>'}</ul>${btn}<p class="small mute" id="lock" style="margin:8px 0 0">${ok?okText:lockText}</p></div>
 ${S.asks.length?`<div class="paper"><h2>Câu hỏi đã gửi</h2>${S.asks.map(a=>`<p class="small" style="margin:10px 0 0"><b>Tới ${esc(a.to)}</b> · ${esc(a.clock)} · ${a.reply?'đã trả lời':'chờ trả lời'}</p>`).join('')}<button class="btn sm" style="margin-top:10px" data-act="nav" data-v="chat">Mở Tin nhắn</button></div>`:''}`,
 mob:`<div class="mob"><span class="small">${ok?'Sẵn sàng':lockText}</span>${btn}</div>`}}

/* ================= Option A: bảng xác nhận chung (không AI) =================
   Người dùng tự ghi từng dòng việc (phạm vi, người phụ trách, hạn, phụ thuộc), tự đính kèm câu trong bản ghi,
   tự chọn "Đã thống nhất" hoặc "Cần nhóm xác nhận", xem trước rồi xác nhận read-back lên bảng chung. */
const srcIdx=(idx,label)=>{if(!idx.length)return '<span class="small mute">Chưa đính kèm câu nào</span>';const key='i:'+idx.join(',');return `<button class="src ${U.src&&U.src.key===key?'on':''}" data-act="src" data-idx="${idx.join(',')}" data-l="${esc(label)}">Nguồn · ${idx.map(i=>mmss(L[i].s)).join(', ')}</button>`};
const aBad=r=>!r.scope.trim()?'thiếu phạm vi':r.status==='ok'&&(!r.owner.trim()||!r.due.trim())?'đã thống nhất nhưng thiếu người phụ trách hoặc hạn':r.status==='ask'&&!r.question.trim()?'thiếu điều cần nhóm xác nhận':'';
function aMeta(r){return `<div class="f"><div class="fl">Người phụ trách</div><div>${r.owner.trim()?esc(nm(r.owner)):'<span class="mute">Chưa chốt</span>'}</div></div><div class="f"><div class="fl">Hạn</div><div>${r.due.trim()?esc(nm(r.due)):'<span class="mute">Chưa chốt</span>'}</div></div><div class="f"><div class="fl">Phụ thuộc</div><div>${r.dep.trim()?esc(nm(r.dep)):'<span class="mute">Chưa ghi</span>'}</div></div>`}
function aComposer(){const f=U.af;
 const inp=(k,label,ph,ta,req)=>`<div class="f ${req&&!f[k].trim()?'k-empty':''}"><label class="fl" for="af-${k}">${label}</label><div>${ta?`<textarea class="fin" rows="2" id="af-${k}" data-af="${k}" placeholder="${esc(ph)}">${esc(f[k])}</textarea>`:`<input class="fin" id="af-${k}" data-af="${k}" value="${esc(f[k])}" placeholder="${esc(ph)}">`}</div></div>`;
 return `<form class="card" id="aform" aria-label="Ghi dòng việc"><div class="chead"><h3 style="font-size:17px">${f.id?'Sửa dòng việc của bạn':'Ghi dòng việc lên bảng chung'}</h3><button type="button" class="btn link" data-act="aclose">Đóng</button></div>
  ${inp('scope','Công việc và phạm vi *','Bạn nhận làm gì, tới đâu thì xong',true,true)}${inp('owner','Người phụ trách','Tên người nhận')}${inp('due','Hạn hoàn thành','Hạn bạn nghe được trong họp')}${inp('dep','Phụ thuộc','Ai chờ phần này, hoặc bạn chờ ai',true)}
  <div class="f"><div class="fl">Căn cứ trong bản ghi</div><div><p class="small mute" style="margin:0 0 6px">Bấm vào câu để đính kèm hoặc bỏ đính kèm. Đã chọn ${f.q.length} câu.</p><div style="max-height:220px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:4px">${L.map(l=>`<div class="dl ${f.q.includes(l.i)?'hit':''}" data-act="aq" data-i="${l.i}" tabindex="0" role="checkbox" aria-checked="${f.q.includes(l.i)}"><span class="ts">${mmss(l.s)}</span><span><b>${esc(who(l.w))}:</b> ${esc(nm(l.x))}</span></div>`).join('')}</div></div></div>
  <div class="f ${f.status==='ask'?'k-warn':''}"><div class="fl">Trạng thái</div><div><div class="seg" role="group" aria-label="Trạng thái">${[['ok','Đã thống nhất (read-back)'],['ask','Cần nhóm xác nhận']].map(([v,t])=>`<button type="button" class="${f.status===v?'on':''}" data-act="afst" data-v="${v}">${t}</button>`).join('')}</div>
   ${f.status==='ask'?`<div class="ed"><label class="small" for="af-askTo">Hỏi ai</label><select class="fin" id="af-askTo" data-af="askTo">${['Lan','An','Bình','Cả nhóm'].map(p=>`<option ${f.askTo===p?'selected':''}>${p}</option>`).join('')}</select><label class="small" for="af-question">Điều cần nhóm xác nhận *</label><textarea class="fin" rows="2" id="af-question" data-af="question">${esc(f.question)}</textarea><p class="small mute" style="margin:0">Khi bạn xác nhận read-back, câu hỏi này được nhắn cho người bạn chọn.</p></div>`:''}</div></div>
  <div class="f"><div></div><div><p class="small" id="afmsg" style="margin:0 0 8px;color:var(--claret)">${esc(f.msg)}</p><div class="row"><button class="btn pri">${f.id?'Cập nhật dòng việc':'Lưu dòng việc'}</button><button type="button" class="btn" data-act="aclear">Xoá trắng</button></div></div></div></form>`}
function vA(){const a=S.a,rows=a.rows;if(!a.sent&&!rows.length&&!U.af)U.af=blankForm();
 const warn=rows.filter(r=>r.status==='ask').length;const bad=rows.filter(aBad);
 const items=rows.map(r=>({label:nm(r.scope),sub:r.status==='ask'?'cần nhóm xác nhận · hỏi '+r.askTo:'đã thống nhất',ok:!aBad(r),jump:'row-'+r.id}));
 const okPre=rows.length&&!bad.length;
 const sb=a.sent?{side:`<div class="paper"><h2>Đã xác nhận read-back</h2><p class="small" style="margin-top:8px">Gửi lên bảng chung lúc ${esc(a.clock)}. ${a.lan==='ok'?'Lan đã xác nhận bảng.':a.lan?'Lan trả lại bảng, xem ghi chú bên trái.':'Chờ Lan xác nhận.'}</p><button class="btn" style="width:100%" data-act="arevoke">Hoàn tác xác nhận</button></div>${S.asks.length?`<div class="paper"><h2>Câu hỏi đã gửi</h2>${S.asks.map(q=>`<p class="small" style="margin:10px 0 0"><b>Tới ${esc(q.to)}</b> · ${esc(q.clock)} · ${q.reply?'đã trả lời':'chờ trả lời'}</p>`).join('')}<button class="btn sm" style="margin-top:10px" data-act="nav" data-v="chat">Mở Tin nhắn</button></div>`:''}`,mob:`<div class="mob"><span class="small">Đã xác nhận lúc ${esc(a.clock)}</span><button class="btn" data-act="arevoke">Hoàn tác</button></div>`}
  :sideBox('Trước khi xác nhận',items,okPre,'Xem trước read-back','apreview',!rows.length?'Hãy lưu ít nhất một dòng việc của bạn.':`Còn ${bad.length} dòng cần sửa trước khi xem trước.`,`${rows.length-warn} dòng đã thống nhất, ${warn} dòng cần nhóm xác nhận.`);
 const mine=rows.map(r=>`<article class="card ${r.status==='ask'?'c-waiting':'c-approved'}" id="row-${r.id}"><div class="chead"><h3 style="font-size:17px;flex:1 1 240px">${esc(nm(r.scope))}</h3><span class="pill ${r.status==='ask'?'amb':'ok'}">${r.status==='ask'?'Cần nhóm xác nhận':'Đã thống nhất'}</span></div>
  ${aMeta(r)}${r.status==='ask'?`<div class="f k-warn"><div class="fl">Cần xác nhận</div><div>${esc(r.question)||'<span class="mute">Chưa ghi điều cần hỏi</span>'}<div class="small mute">Hỏi ${esc(r.askTo)}</div></div></div>`:''}
  <div class="f"><div class="fl">Căn cứ</div><div>${srcIdx(r.q,'Dòng của bạn · '+nm(r.scope))}${aBad(r)?`<p class="small" style="margin:6px 0 0;color:var(--claret)">Chưa xem trước được: ${aBad(r)}.</p>`:''}
  ${a.sent?'':`<div class="row" style="margin-top:10px"><button class="btn sm" data-act="aedit" data-id="${r.id}">Sửa</button><button class="btn sm" data-act="atoggle" data-id="${r.id}">${r.status==='ask'?'Đánh dấu đã thống nhất':'Đổi sang cần nhóm xác nhận'}</button><button class="btn link" data-act="adel" data-id="${r.id}">Xoá</button></div>`}</div></div></article>`).join('');
 return `<div class="rev"><section>
  <div class="row between"><h2 style="font-size:24px">Bảng xác nhận chung</h2><span class="pill">${a.sent?(a.lan==='ok'?'Lan đã xác nhận':a.lan?'Lan trả lại':'Chờ Lan xác nhận'):'Bạn chưa xác nhận'}</span></div>
  <div class="note">Bảng này chỉ chứa những gì mỗi người tự ghi. Không có AI hay ai khác điền thay bạn. Mở tab Bản ghi để nghe lại cuộc họp, hoặc đính kèm câu làm căn cứ cho từng dòng.</div>
  ${a.lan&&a.lan!=='ok'?`<div class="note" style="border-color:var(--amber);background:var(--amberbg)"><b>Lan trả lại:</b> ${esc(nm(a.lan))}</div>`:''}
  <div class="row between" style="margin-top:18px"><h3>Phần của ${esc(S.me)} · ${rows.length} dòng</h3><div class="row"><button class="btn sm" data-act="undo" ${U.undo.length&&!a.sent?'':'disabled'}>Hoàn tác${U.undo.length?': '+esc(U.undo[U.undo.length-1].label):''}</button>${a.sent||U.af?'':'<button class="btn sm" data-act="aopen">+ Ghi dòng việc</button>'}</div></div>
  ${!a.sent&&U.af?aComposer():''}
  ${mine||(U.af?'':'<p class="mute">Chưa có dòng việc nào của bạn.</p>')}
  <div class="paper" style="padding:14px 16px;margin-top:18px"><h3 style="font-size:16px">Đồng đội đã ghi</h3><div class="board">${TEAM.map(t=>`<div class="mate"><div class="row between">${av(t.who)}<b style="flex:1">${t.who}</b><span class="pill ok dec">Đã ghi</span></div><div><b>${esc(t.scope)}</b></div><div class="small" style="margin-top:4px">Hạn: ${esc(nm(t.due))}</div><div class="small mute" style="margin-top:4px">Phụ thuộc: ${esc(nm(t.dep))}</div><div style="margin-top:8px">${srcIdx(t.q.map(x=>BY[x]),'Dòng của '+t.who)}</div></div>`).join('')}</div></div>
 </section><aside class="side">${sb.side}</aside></div>${sb.mob}`}

/* ================= Option B: thẻ việc cá nhân AI soạn nháp ================= */
const own=(o={})=>[['done','Xong khi'],['dep','Cần từ / Giao cho'],['due','Hạn']].map(([k,label])=>({k,label,value:o[k]||'',kind:'own',q:[]}));
const ctask=id=>S.card.tasks.find(t=>t.id===id);
const pendB=()=>{const r=[];for(const t of S.card.tasks){if(t.rej)continue;if(S.card.mode==='manual'){if(!t.title.trim())r.push({t,f:null});continue}for(const f of t.fields)if(!f.rej&&(f.kind==='missing'||f.kind==='warn')&&!f.st)r.push({t,f})}return r};
function fieldV(t,f){const id=t.id+'.'+f.k,ed=U.edit&&U.edit.id===id?U.edit:null,m=S.card.mode;
 const kk=f.kind==='own'&&!f.value?'empty':f.kind;
 const tag={direct:'Có trích dẫn',inferred:'AI suy ra từ ngữ cảnh, chưa ai nói thẳng',missing:'Chưa chốt trong họp',warn:'AI suy ra, chưa chắc',own:'Bạn tự viết',empty:'Trống'}[kk];
 const flag=f.kind==='missing'||f.kind==='warn'?`<span class="mark">${f.kind==='missing'?'?':'!'}</span>`:'';
 let st='';if(f.st){const a=f.st.ask!=null?S.asks[f.st.ask]:null;
  st=`<div class="st">${f.st.type==='ask'?`Đã hỏi ${esc(f.st.to)} lúc ${esc(f.st.clock)} · ${a&&a.reply?'đã trả lời':'chờ trả lời'}`:f.st.type==='fill'?'Bạn đã tự điền':'Bỏ qua · lý do: '+esc(f.st.why)}</div>`+replyBox(a,a&&f.value!==a.fill?'busereply':'',id)}
 let acts='';
 if(ed){if(ed.mode==='skip')acts=`<div class="ed"><label for="ein" class="small">Vì sao bỏ qua mục này?</label><input id="ein" placeholder="VD: Đã rõ, không trùng"><div class="row"><button class="btn sm pri" data-act="save" data-id="${id}">Lưu</button><button class="btn sm" data-act="cancel">Huỷ</button></div></div>`;
  else acts=`<div class="ed"><label for="ein" class="small">${esc(f.label)}</label><textarea id="ein" rows="2">${ed.mode==='fill'?'':esc(f.value)}</textarea><div class="row"><button class="btn sm pri" data-act="save" data-id="${id}">Lưu</button><button class="btn sm" data-act="cancel">Huỷ</button></div></div>`}
 else if(f.rej)acts=`<div class="acts"><button class="btn sm" data-act="unrej" data-id="${id}">Khôi phục</button></div>`;
 else if((f.kind==='missing'||f.kind==='warn')&&!f.st)acts=`<div class="acts row"><button class="btn sm pri" data-act="bask" data-id="${id}">Hỏi lại</button><button class="btn sm" data-act="fill" data-id="${id}">Tự điền</button><button class="btn sm" data-act="skip" data-id="${id}">Bỏ qua</button></div>`;
 else if(f.st)acts=`<div class="acts"><button class="btn link" data-act="restat" data-id="${id}">Đổi cách xử lý</button></div>`;
 else acts=`<div class="acts row"><button class="btn sm" data-act="edit" data-id="${id}">${kk==='empty'?'Viết':'Sửa'}</button>${f.kind==='inferred'?`<button class="btn sm" data-act="bask" data-id="${id}">Hỏi lại</button>`:''}${f.kind!=='own'?`<button class="btn link" data-act="rej" data-id="${id}">Sai, bỏ trường này</button>`:''}</div>`;
 return `<div class="f k-${kk} ${f.st?'ok':''} ${f.rej?'rj':''}" id="f-${t.id}-${f.k}"><div class="fl">${flag}${esc(f.label)}<br><span class="tag">${tag}</span></div>
 <div class="fv">${f.value?esc(nm(f.value)):`<span class="mute">${f.kind==='missing'?'Chưa có':'Chưa viết'}</span>`}</div>
 <div class="fb">${m==='ai'&&f.q.length?srcBtn(f.q,f.label+' · '+t.title):''}${st}${acts}</div></div>`}
function cardV(t){const tid='title.'+t.id,ed=U.edit&&U.edit.id===tid;
 return `<article class="card ${t.rej?'rej':''}"><div class="chead"><div style="flex:1 1 260px">
  ${ed?`<div class="ed"><label for="ein" class="small">Tên việc</label><input id="ein" value="${esc(t.title)}"><div class="row"><button class="btn sm pri" data-act="save" data-id="${tid}">Lưu</button><button class="btn sm" data-act="cancel">Huỷ</button></div></div>`:
  `<h3>${t.rej?`<s>${esc(t.title)}</s>`:esc(t.title)||'<span class="mute">Việc chưa đặt tên</span>'}</h3>${S.card.mode==='ai'&&t.q&&t.q.length?'<div>'+srcBtn(t.q,'Tên việc · '+t.title)+'</div>':''}`}
 </div><div class="row">${t.rej?`<button class="btn sm" data-act="unrejt" data-t="${t.id}">Khôi phục việc</button>`:`${ed?'':`<button class="btn sm" data-act="edit" data-id="${tid}">Sửa tên</button>`}<button class="btn link" data-act="rejt" data-t="${t.id}">Không phải việc của tôi</button>`}</div></div>
 ${t.rej?'':t.fields.map(f=>fieldV(t,f)).join('')}</article>`}
function vB(){if(S.card.status==='confirmed')return vBdone();const p=pendB(),m=S.card.mode;
 const items=m==='ai'?S.card.tasks.filter(t=>!t.rej).flatMap(t=>t.fields.filter(f=>!f.rej&&(f.kind==='missing'||f.kind==='warn')).map(f=>({label:f.label,sub:t.title,ok:!!f.st,jump:`f-${t.id}-${f.k}`}))):S.card.tasks.filter(t=>!t.rej).map((t,i)=>({label:t.title||`Việc ${i+1} chưa có tên`,ok:!!t.title.trim()}));
 const sb=sideBox('Trước khi xác nhận',items,!p.length,'Xác nhận thẻ','bconfirm',`Còn ${p.length} mục cần Hỏi lại, Tự điền hoặc Bỏ qua.`,'Thẻ chỉ có hiệu lực khi chính bạn xác nhận. Sau đó Lan sẽ thấy thẻ trên bảng việc của nhóm.');
 return `<div class="rev"><section>
  <div class="row between"><h2 style="font-size:24px">Phần việc của ${esc(S.me)}</h2><span class="pill">Bản nháp · chưa gửi cho ai</span></div>
  <div class="note">${S.aiFail&&m==='manual'?'AI không đọc được buổi họp này, bạn có thể tự điền.':m==='manual'?'Bạn đang tự viết thẻ. Bấm Nguồn ở cột bên để xem lại các câu liên quan.':'AI tìm những câu nhắc tới bạn trong buổi họp. AI <b>không</b> biết những gì chưa được nói ra, và có thể gán nhầm người khi nhiều người nói cùng lúc. Bấm <b>Nguồn</b> ở mỗi trường để xem câu gốc trước khi xác nhận.'}</div>
  <div class="row"><button class="btn sm" data-act="undo" ${U.undo.length?'':'disabled'}>Hoàn tác${U.undo.length?': '+esc(U.undo[U.undo.length-1].label):''}</button>${m==='ai'?'<button class="btn sm" data-act="bmanual">Tự viết lại từ đầu</button>':''}</div>
  ${S.card.tasks.map(cardV).join('')}
  <div class="row"><span class="mute">Còn việc nào của bạn mà AI chưa liệt kê?</span><button class="btn sm" data-act="badd">+ Thêm việc</button></div>
 </section><aside class="side">${sb.side}${m==='manual'&&!S.aiFail?`<div class="paper"><h2>Bản ghi để tham khảo</h2>${srcBtn([...new Set(AIB().flatMap(t=>t.q.concat(...t.fields.map(f=>f.q))))].sort((a,b)=>BY[a]-BY[b]),'Các câu liên quan đến bạn')}</div>`:''}</aside></div>${sb.mob}`}
function vBdone(){return `<div class="paper" style="max-width:860px"><div class="row between"><h2 style="font-size:24px">Thẻ việc đã xác nhận</h2><span class="pill ok">Đã xác nhận lúc ${esc(S.card.clock)}</span></div>
 <p class="mute small" style="margin-top:8px">Lan thấy thẻ này trên bảng việc của nhóm. Chỉnh sửa của bạn chỉ áp dụng cho thẻ này, AI không học từ đó.</p>
 ${S.card.tasks.filter(t=>!t.rej).map(t=>`<h3 style="margin-top:18px">${esc(t.title)}</h3><div class="tbl"><table>${t.fields.filter(f=>!f.rej).map(f=>`<tr><th style="width:170px">${esc(f.label)}</th><td>${f.value?esc(nm(f.value)):'<span class="mute">Chưa có</span>'}${f.st&&f.st.type==='ask'?`<br><span class="small mute">Đã hỏi ${esc(f.st.to)}${S.asks[f.st.ask]&&S.asks[f.st.ask].reply?'':', đang chờ trả lời'}</span>`:''}${f.st&&f.st.type==='skip'?`<br><span class="small mute">Bỏ qua: ${esc(f.st.why)}</span>`:''}</td></tr>`).join('')}</table></div>`).join('')}
 <div class="row" style="margin-top:16px"><button class="btn" data-act="breopen">Sửa thẻ</button><button class="btn pri" data-act="nav" data-v="tasks">Xem Việc của tôi</button></div></div>`}

/* ================= Option C: AI đề xuất phân công cho cả nhóm ================= */
const DEC={pending:'Chờ bạn xem',approved:'Bạn đã duyệt',waiting:'Giữ để xác nhận',rejected:'Bạn đã từ chối'};
function vC(){const c=S.c,rows=c.rows,pend=rows.filter(r=>r.dec==='pending');
 const items=rows.map(r=>({label:r.title,sub:DEC[r.dec],ok:r.dec!=='pending',jump:'row-'+r.id}));
 const sb=sideBox('Trước khi áp dụng',items,!pend.length&&!c.applied&&rows.length>0,c.applied?'Đã áp dụng':'Áp dụng phân công','capply',c.applied?'Đã áp dụng lúc '+c.clock+'.':rows.length?`Còn ${pend.length} đề xuất chưa có quyết định.`:'Chưa có đề xuất nào.','Chỉ các mục bạn duyệt được đưa vào phân công. Mục giữ để xác nhận vẫn được giữ lại.');
 const row=r=>{const a=r.ask!=null?S.asks[r.ask]:null;return `<article class="card c-${r.dec}" id="row-${r.id}"><div class="chead"><div style="flex:1 1 260px"><h3>${esc(r.title)}</h3>${r.q.length?'<div>'+srcBtn(r.q,'Đề xuất · '+r.title)+'</div>':'<p class="small mute" style="margin:6px 0 0">Bạn tự thêm, chưa gắn lời họp làm căn cứ.</p>'}</div><span class="pill dec ${r.dec==='approved'?'ok':r.dec==='waiting'?'amb':''}">${DEC[r.dec]}</span></div>
  <div class="f ${r.owner?'k-direct':'k-missing'}"><div class="fl">${r.owner?'':'<span class="mark">?</span>'}Người nhận</div><div class="fv">${r.owner?esc(r.owner):'<span class="mute">Chưa chắc</span>'}</div></div>
  <div class="f ${/suy ra/.test(r.due)?'k-inferred':''}"><div class="fl">Hạn</div><div class="fv">${esc(r.due||'Chưa chắc')}</div></div>
  <div class="f"><div class="fl">Phụ thuộc</div><div class="fv">${esc(r.dep)}</div></div>
  ${r.flag?`<div class="f k-warn"><div class="fl"><span class="mark">!</span>Cần xác nhận<br><span class="tag">AI suy ra, chưa chắc</span></div><div class="fv">${esc(r.flag)}</div></div>`:''}
  ${a?`<div class="f"><div class="fl">Câu hỏi</div><div><div class="st" style="margin:0">Đã hỏi ${esc(a.to)} lúc ${esc(a.clock)} · ${a.reply?'đã trả lời':'chờ trả lời'}</div>${replyBox(a,a.fill&&!r.usedReply?'cusereply':'',r.id)}</div></div>`:''}
  <div class="f"><div class="fl">Quyết định</div><div class="row">${c.applied?'':[['capprove','Duyệt'],['cedit','Sửa'],['cwait','Giữ để xác nhận'],['creject','Từ chối']].map(([act,t])=>`<button class="btn sm ${act==='capprove'?'pri':''}" data-act="${act}" data-id="${r.id}">${t}</button>`).join('')}</div>${U.msg&&U.msg.id===r.id?`<p class="msgline">${esc(U.msg.t)}</p>`:''}</div></article>`};
 return `<div class="rev"><section>
  <div class="row between"><h2 style="font-size:24px">Phân công AI đề xuất</h2><span class="pill">${c.applied?'Đã áp dụng':'Đề xuất · chưa áp dụng'}</span></div>
  <div class="note">${S.aiFail&&!rows.length?'AI không đọc được buổi họp này. Bạn có thể nhập phân công thủ công.':'AI quét buổi họp ngay khi kết thúc và đề xuất phân công cho cả nhóm. AI có thể hiểu nhầm người nhận hoặc phạm vi. Mục chưa chắc được đánh dấu để bạn quyết định. Không có gì được áp dụng hay gửi cho ai khi bạn chưa duyệt.'}</div>
  <div class="row"><button class="btn sm" data-act="undo" ${U.undo.length&&!c.applied?'':'disabled'}>Hoàn tác${U.undo.length?': '+esc(U.undo[U.undo.length-1].label):''}</button>${c.applied?'<button class="btn sm" data-act="crevoke">Hoàn tác áp dụng</button>':'<button class="btn sm" data-act="cmanual">+ Nhập thủ công</button>'}</div>
  ${rows.map(row).join('')}
 </section><aside class="side">${sb.side}</aside></div>${sb.mob}`}

/* ---------- Việc của tôi ---------- */
function vTasks(){const open=S.tasks.filter(t=>t.status!=='Xong'),done=S.tasks.filter(t=>t.status==='Xong');
 const row=t=>{const i=S.tasks.indexOf(t);return `<div class="paper"><div class="tk"><div><h3>${esc(t.title)}</h3><p class="small mute" style="margin:4px 0 0">Hạn: ${esc(nm(t.due||'Chưa có'))} · từ ${esc(t.from)}${t.note?' · '+esc(t.note):''}</p></div>
  <select aria-label="Trạng thái" data-act="tstatus" data-i="${i}" style="min-height:40px;border:1px solid var(--line);border-radius:8px;padding:4px 8px;background:var(--paper)">${['Chưa bắt đầu','Đang làm','Xong'].map(s=>`<option ${t.status===s?'selected':''}>${s}</option>`).join('')}</select></div>
  ${t.fields?`<details style="margin-top:10px"><summary class="small">Chi tiết</summary><div class="tbl"><table>${t.fields.map(f=>`<tr><th style="width:170px">${esc(f.label)}</th><td>${f.value?esc(nm(f.value)):'<span class="mute">Chưa có</span>'}${f.note?`<br><span class="small mute">${esc(f.note)}</span>`:''}</td></tr>`).join('')}</table></div></details>`:''}</div>`};
 return `<h1>Việc của tôi</h1>
 ${S.phase==='ended'&&!S.done?`<div class="note">${esc(OPT.tab)} của buổi “${MEET}” chưa xong. <button class="btn link" data-act="openwork">Mở</button></div>`:''}
 <h2 style="margin-top:20px;font-size:17px">Đang làm</h2><div class="list">${open.map(row).join('')||'<p class="mute">Chưa có việc nào từ buổi họp mới.</p>'}</div>
 <h2 style="margin-top:24px;font-size:17px">Đã xong</h2><div class="list">${done.map(row).join('')}</div>`}

/* ---------- Tin nhắn ---------- */
function vChat(){const c=S.chan;const chs=[['group','Nhóm chung'],['Lan','Lan'],['An','An'],['Bình','Bình']];
 return `<h1 style="margin-bottom:16px">Tin nhắn</h1><div class="chat"><div class="chl">${chs.map(([k,n])=>`<button class="${c===k?'on':''}" data-act="chan" data-c="${k}">${k==='group'?'<span class="av" style="background:#555">#</span>':av(k)}<span style="flex:1">${n}</span>${S.unread[k]?`<span class="badge">${S.unread[k]}</span>`:''}</button>`).join('')}</div>
 <div class="thread"><div class="msgs">${S.chats[c].map(m=>`<div class="msg">${av(m.w)}<div><div class="meta"><b style="color:var(--ink)">${esc(who(m.w))}</b> · ${esc(m.at)}</div><div>${esc(nm(m.x))}</div>${m.from?`<div class="from">${esc(m.from)}</div>`:''}</div></div>`).join('')||'<p class="mute">Chưa có tin nhắn.</p>'}</div>
 <form class="comp" id="comp"><textarea id="ctext" rows="1" aria-label="Tin nhắn" placeholder="Nhắn ${c==='group'?'cả nhóm':esc(c)}…"></textarea><button class="btn pri">Gửi</button></form></div></div>`}

/* ---------- Ngăn nguồn ---------- */
function drawer(){const el=$('#drawer'),d=U.src;if(!d){el.innerHTML='';return}const hits=new Set(d.idx);
 el.innerHTML=`<div class="dscrim" data-act="srcclose"></div><aside class="drawer" role="dialog" aria-label="Nguồn trong bản ghi"><div class="dh"><div class="row between"><h2 style="font-size:18px">Nguồn trong bản ghi</h2><button class="btn sm" data-act="srcclose">Đóng</button></div>
 <p class="small" style="margin:0"><b>${esc(d.label)}</b></p><p class="small mute" style="margin:0">${OPT.ai?'Phần in đậm là câu AI dùng cho mục này.':'Phần in đậm là câu được đính kèm làm căn cứ.'} Bấm vào câu bất kỳ để nghe.</p>
 <div class="row"><button class="btn sm pri" id="srcplay" data-act="srcplay">Nghe các câu in đậm</button><button class="btn sm" data-act="openrec" data-i="${d.idx[0]}">Mở trong tab Bản ghi</button></div></div>
 <div class="dlist">${L.map(l=>{const k=CHS.findIndex(c=>c.i===l.i);return (k>=0?`<p class="small mute" style="margin:12px 8px 4px;font-weight:700">${mmss(CHS[k].s)} · ${esc(CHS[k].n)}</p>`:'')+`<div class="dl ${hits.has(l.i)?'hit':''}" id="dl-${l.i}" data-act="dlplay" data-i="${l.i}" tabindex="0" role="button"><span class="ts">${mmss(l.s)}</span><span><b>${esc(who(l.w))}:</b> ${esc(nm(l.x))}</span></div>`}).join('')}</div></aside>`;
 if(d.scroll){d.scroll=false;const f=document.getElementById('dl-'+d.idx[0]);if(f)f.scrollIntoView({block:'center'})}}

/* ---------- Hộp thoại ---------- */
function modal(){const m=U.modal,el=$('#modal');if(!m){el.innerHTML='';return}
 if(m.type==='ended'){const extra=OPTION==='C'&&!S.aiFail?`<p><b>AI đã quét buổi họp và đề xuất ${S.c.rows.length} mục phân công.</b> 1 mục có thể trùng, cần bạn xem.</p>`:'';
  el.innerHTML=`<div class="scrim"><div class="modal" role="dialog" aria-label="Cuộc họp đã kết thúc"><h2>${m.early?'Bạn đã rời cuộc họp':'Lan đã kết thúc cuộc họp'}</h2><p class="mute">Bản ghi và audio của buổi họp đã được lưu. Bạn có thể nghe lại bất kỳ đoạn nào.</p>${extra}<div class="row">${OPTION==='C'&&!S.aiFail?'<button class="btn pri" data-act="seework">Xem đề xuất</button><button class="btn" data-act="close">Để sau</button>':'<button class="btn pri" data-act="close">Xem bản ghi</button>'}</div></div></div>`}
 if(m.type==='leave')el.innerHTML=`<div class="scrim"><div class="modal" role="dialog" aria-label="Rời cuộc họp"><h2>Rời cuộc họp?</h2><p class="mute">Cuộc họp vẫn đang diễn ra. Bạn sẽ không quay lại phòng họp được, nhưng có thể nghe lại bản ghi.</p><div class="row"><button class="btn pri" data-act="leaveok">Rời cuộc họp</button><button class="btn" data-act="close">Ở lại</button></div></div></div>`;
 if(m.type==='ask'){const d=DRAFT[m.topic]||{};el.innerHTML=`<div class="scrim"><div class="modal" role="dialog" aria-label="Hỏi lại"><h2>${OPTION==='C'?'Giữ để xác nhận':'Hỏi lại'}</h2><p class="small mute">AI soạn sẵn câu hỏi. Bạn đọc, sửa nếu cần, rồi tự bấm Gửi. Tin nhắn chỉ đi khi bạn gửi.</p><label for="ato" class="small"><b>Gửi tới</b></label><select id="ato">${['Lan','An','Bình'].map(p=>`<option ${p===m.to?'selected':''}>${p}</option>`).join('')}</select><label for="atx" class="small"><b>Nội dung</b></label><textarea id="atx" rows="5">${esc(d[m.to]||'')}</textarea><div class="row"><button class="btn pri" data-act="send">Gửi</button>${OPTION==='C'?'<button class="btn" data-act="cwaitquiet">Giữ, không nhắn</button>':''}<button class="btn" data-act="close">Huỷ</button></div></div></div>`;
  const s=$('#ato');s.onchange=()=>{m.to=s.value;$('#atx').value=(DRAFT[m.topic]||{})[m.to]||''}}
 if(m.type==='apre'){const rows=S.a.rows,ok=rows.filter(r=>r.status==='ok'),wa=rows.filter(r=>r.status==='ask');
  const li=r=>`<li style="margin:6px 0"><b>${esc(nm(r.scope))}</b> · ${esc(nm(r.owner)||'chưa chốt người')} · hạn ${esc(nm(r.due)||'chưa chốt')}${r.dep?' · phụ thuộc: '+esc(nm(r.dep)):''}${r.status==='ask'?`<br><span class="small">Hỏi ${esc(r.askTo)}: ${esc(r.question)}</span>`:''}</li>`;
  el.innerHTML=`<div class="scrim"><div class="modal" role="dialog" aria-label="Xem trước read-back" style="max-width:640px"><h2>Xem trước read-back</h2><p class="small mute">Đây là những gì sẽ hiện trên bảng chung và được nhắn vào nhóm. Đối chiếu với dòng của đồng đội trước khi xác nhận.</p>
  <h3 style="font-size:16px;margin-top:12px">Đã thống nhất (${ok.length})</h3><ul style="padding-left:18px;margin:4px 0">${ok.map(li).join('')||'<li class="mute">Không có</li>'}</ul>
  <h3 style="font-size:16px;margin-top:12px">Cần nhóm xác nhận (${wa.length})</h3><ul style="padding-left:18px;margin:4px 0">${wa.map(li).join('')||'<li class="mute">Không có</li>'}</ul>
  <h3 style="font-size:16px;margin-top:12px">Đồng đội đã ghi</h3><ul style="padding-left:18px;margin:4px 0">${TEAM.map(t=>`<li class="small" style="margin:4px 0"><b>${t.who}:</b> ${esc(t.scope)} · <i>${esc(nm(t.dep))}</i></li>`).join('')}</ul>
  <div class="row" style="margin-top:14px"><button class="btn pri" data-act="asend">Xác nhận read-back lên bảng chung</button><button class="btn" data-act="close">Quay lại sửa</button></div></div></div>`}
 if(m.type==='cedit'){const r=m.id?S.c.rows.find(x=>x.id===m.id):{title:'',owner:'',due:'',dep:'',flag:''};
  el.innerHTML=`<div class="scrim"><form class="modal" id="cform" role="dialog" aria-label="Chỉnh phân công"><h2>${m.id?'Sửa đề xuất':'Nhập phân công thủ công'}</h2>${[['title','Việc'],['owner','Người nhận (để trống nếu chưa chốt)'],['due','Hạn'],['dep','Phụ thuộc'],['flag','Điểm còn cần xác nhận (để trống nếu đã rõ)']].map(([k,t])=>`<label class="small" for="ce-${k}"><b>${t}</b></label><textarea id="ce-${k}" rows="${k==='flag'?3:1}">${esc(r[k])}</textarea>`).join('')}<div class="row"><button class="btn pri">Lưu</button><button type="button" class="btn" data-act="close">Huỷ</button></div></form></div>`}}

/* ---------- Bảng điều phối (ẩn: Ctrl+Shift+O hoặc bấm 3 lần vào chữ Sổ họp) ---------- */
function openPoint(){if(OPTION==='A'){if(!S.a.rows.length)return 'Chưa ghi dòng nào';const r=S.a.rows.find(x=>/giao diện|ui/i.test(x.scope));if(!r)return 'Không ghi việc giao diện';return r.status==='ask'?'Cần nhóm xác nhận · hỏi '+r.askTo+': '+r.question:'Ghi đã thống nhất: '+r.scope+' · '+(r.owner||'chưa chốt người')}
 if(OPTION==='B'){const t=S.card.tasks.find(x=>x.id==='v2');if(!t)return S.card.mode==='manual'?'Tự viết':'Chưa mở';if(t.rej)return 'Bỏ cả việc';const f=t.fields.find(x=>x.k==='scope');if(!f)return 'Tự viết';if(!f.st)return 'Chưa xử lý';return f.st.type==='ask'?'Hỏi lại '+f.st.to:f.st.type==='fill'?'Tự điền: '+f.value:'Bỏ qua: '+f.st.why}
 const r=S.c.rows.find(x=>x.id==='c2');if(!r)return 'Chưa có';return DEC[r.dec]+(r.ask!=null?' · hỏi '+S.asks[r.ask].to:'')+(r.owner?' · người nhận: '+r.owner:'')}
function dueAI(){if(OPTION==='A'){const r=S.a.rows.find(x=>/luồng|tốc độ/i.test(x.scope));return r?(r.due||'(để trống)'):'Không ghi'}
 if(OPTION==='B'){const t=S.card.tasks.find(x=>x.id==='v1');const f=t&&t.fields.find(x=>x.k==='due');return f?(f.value+(f.st?' · '+f.st.type:'')):'—'}
 const r=S.c.rows.find(x=>x.id==='c1');return r?r.due+' · '+DEC[r.dec]:'—'}
function panel(){if(!U.panel){$('#panel').innerHTML='';return}
 const first=ev=>{const e=S.log.find(x=>x.ev===ev);return e?(e.t<0?'trong họp':'+'+mmss(e.t)):'—'};
 const n=ev=>S.log.filter(x=>x.ev===ev).length;
 const pending=p=>S.asks.some(a=>a.to===p&&!a.reply);
 $('#panel').innerHTML=`<aside class="panel" aria-label="Bảng điều phối"><div class="row between"><h2>Bảng điều phối · ${OPT.code}</h2><button class="btn sm" data-act="panel">Đóng</button></div>
 <details><summary class="small"><b>Kịch bản giới thiệu cho người thử</b></summary><p class="small" style="margin-top:8px">Nhóm bốn người gồm Lan (nhóm trưởng), bạn, An và Bình chuẩn bị nộp Gate 3 sau ba ngày. Hãy tham gia cuộc họp, rồi dùng phương án này để chốt phần việc bạn sẽ bắt đầu làm, thể hiện rõ phạm vi, hạn và phụ thuộc với đồng đội; giữ lại những chi tiết còn cần xác nhận. Cứ dùng ứng dụng như bình thường và nói to điều bạn đang nghĩ.</p></details>
 <div class="met"><span>Điểm mở · giao diện</span><b>${esc(openPoint())}</b><span>Hạn luồng AI</span><b>${esc(dueAI())}</b><span>Mở ${esc(OPT.tab.toLowerCase())}</span><b>${first('mở '+OPT.tab.toLowerCase())}</b><span>Phát bản ghi sau họp</span><b>${n('phát bản ghi')+n('tua bản ghi')} lần</b><span>Tìm trong bản ghi</span><b>${n('tìm trong bản ghi')}</b>${OPT.ai?`<span>Bấm xem nguồn</span><b>${n('xem nguồn')}</b>`:''}<span>Nhắn tin / hỏi lại</span><b>${n('nhắn tin')+S.asks.length}</b><span>Bấm xác nhận khi đang khoá</span><b>${n('bấm xác nhận khi khoá')}</b><span>Hoàn tác</span><b>${n('hoàn tác')}</b><span>Hoàn tất</span><b>${first('hoàn tất')}</b></div>
 <h3>Thiết lập</h3>
 <label class="small" for="pme">Tên người thử trong hệ thống</label><input id="pme" value="${esc(S.me)}">
 ${OPT.ai?`<label class="row small"><input type="checkbox" id="pfail" ${S.aiFail?'checked':''} ${S.phase==='ended'?'disabled':''} style="width:auto"> AI không đọc được buổi họp (đặt trước khi họp kết thúc)</label>`:''}
 ${S.phase!=='ended'?`<button class="btn sm" data-act="pskip">Tua tới cuối cuộc họp</button>`:''}
 <h3>Trả lời thay (Wizard of Oz)</h3>
 <div class="row">${['Lan','An'].map(p=>`<button class="btn sm" data-act="preply" data-p="${p}" ${pending(p)?'':'disabled'}>${p} trả lời câu hỏi</button>`).join('')}</div>
 ${OPTION==='A'?`<div class="row"><button class="btn sm" data-act="plan" data-v="ok" ${S.a.sent&&S.a.lan!=='ok'?'':'disabled'}>Lan xác nhận bảng</button><button class="btn sm" data-act="plan" data-v="back" ${S.a.sent&&S.a.lan!=='ok'?'':'disabled'}>Lan trả lại (nội dung ô dưới)</button></div>`:''}
 <div class="row"><select id="pfrom" style="width:auto">${['Lan','An','Bình'].map(p=>`<option>${p}</option>`).join('')}</select><select id="pto" style="width:auto"><option value="dm">nhắn riêng</option><option value="group">Nhóm chung</option></select></div>
 <textarea id="ptx" rows="2" placeholder="Tin nhắn tự soạn"></textarea><button class="btn sm" data-act="pcustom">Gửi tin nhắn này</button>
 <h3>Nhật ký</h3><div class="log">${S.log.map(e=>`<div>${e.t<0?'trong họp':'+'+mmss(e.t)} · ${esc(e.ev)}${e.d?' · '+esc(e.d):''}</div>`).join('')||'Chưa có'}</div>
 <div class="row"><button class="btn sm" data-act="copy">Chép nhật ký (JSON)</button><button class="btn sm" data-act="reset">Đặt lại phiên</button></div><p class="small mute" id="cpm"></p></aside>`;
 $('#pme').onchange=e=>{S.me=e.target.value.trim()||'Bạn';render()};
 const c=$('#pfail');if(c)c.onchange=()=>{S.aiFail=c.checked;log('điều phối: AI lỗi',String(c.checked))}}

/* ---------- Hoàn tất (chung) ---------- */
function finish(rows){S.tasks=S.tasks.filter(t=>t.from!==FROM);rows.forEach(r=>S.tasks.unshift({title:r.title,due:r.due,status:'Chưa bắt đầu',from:FROM,note:r.note||'',fields:r.fields}));S.done=true;log('hoàn tất')}
function unfinish(){S.tasks=S.tasks.filter(t=>t.from!==FROM);S.done=false}

/* ================= Sự kiện ================= */
function resolveB(id){const [a,b]=id.split('.');return a==='title'?{t:ctask(b)}:{t:ctask(a),f:ctask(a).fields.find(f=>f.k===b)}}
const crow=id=>S.c.rows.find(r=>r.id===id);
let logoClicks=[];
document.addEventListener('click',e=>{
 if(e.target.closest('#logo')){logoClicks=logoClicks.filter(t=>Date.now()-t<800);logoClicks.push(Date.now());if(logoClicks.length>=3){U.panel=!U.panel;logoClicks=[];panel()}return}
 const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act,id=el.dataset.id;
 const r=id&&OPTION==='B'&&/^(title|v\d|m\d|n\d)/.test(id)&&id.includes('.')?resolveB(id):null;
 switch(a){
 case 'nav':if(el.dataset.v==='chat'){S.unread[S.chan]=0;log('mở kênh chat',S.chan)}go(el.dataset.v);break;
 case 'join':S.phase='live';log('tham gia họp');go('room');aPlay(S.mi,'meeting');break;
 case 'openmeet':go('meeting');break;
 case 'openwork':case 'seework':U.modal=null;log('mở '+OPT.tab.toLowerCase(),a==='seework'?'từ thông báo của AI':'');go('meeting',{tab:'work'});break;
 case 'mplay':aToggle('meeting');break;
 case 'mprev':{const cur=Math.max(A.i,S.mi,0),k=chapOf(cur);const j=cur>CHS[k].i?k:Math.max(k-1,0);log('tua trong họp','đoạn '+CHS[j].n);aPlay(CHS[j].i,'meeting');break}
 case 'mnext':{const k=chapOf(Math.max(A.i,S.mi,0));if(k<CHS.length-1){log('tua trong họp','đoạn '+CHS[k+1].n);aPlay(CHS[k+1].i,'meeting')}break}
 case 'chap':log('tua trong họp','đoạn '+CHS.find(c=>c.i===+el.dataset.i).n);aPlay(+el.dataset.i,'meeting');break;
 case 'seek':{const b=el.getBoundingClientRect();seekFrac(Math.min(Math.max((e.clientX-b.left)/b.width,0),1),el.dataset.ctx);break}
 case 'leave':U.modal={type:'leave'};modal();break;
 case 'leaveok':U.modal=null;endMeeting(true);break;
 case 'close':U.modal=null;modal();break;
 case 'tab':S.tab=el.dataset.t;if(S.tab==='work')log('mở '+OPT.tab.toLowerCase());go('meeting');break;
 case 'rplay':if(A.ctx==='rec'&&A.playing)aPause();else{log('phát bản ghi',A.ctx==='rec'&&A.i>=0?mmss(L[A.i].s):'từ đầu');if(A.ctx==='rec'&&A.i>=0){A.playing=true;speak()}else aPlay(0,'rec')}break;
 case 'lnplay':log('phát bản ghi','từ '+mmss(L[+el.dataset.i].s));aPlay(+el.dataset.i,'rec');break;
 case 'rchap':{const i=+el.dataset.i;log('phát bản ghi','đoạn '+CHS.find(c=>c.i===i).n);U.search='';render();aPlay(i,'rec');break}
 case 'openrec':{const i=+el.dataset.i;U.src=null;log('mở trong bản ghi',mmss(L[i].s));U.search='';U.flash=i;if(A.ctx==='quote')A.ctx='rec';S.tab='rec';S.view='meeting';render();break}
 case 'mtoggle':if(A.playing)aPause();else{A.playing=true;speak()}break;
 case 'mclose':aStop();break;
 case 'src':{const key=el.dataset.idx?'i:'+el.dataset.idx:el.dataset.ids;if(U.src&&U.src.key===key){U.src=null;aStop();render();break}const idx=(el.dataset.idx?el.dataset.idx.split(',').map(Number):el.dataset.ids.split(',').map(x=>BY[x])).sort((p,q)=>p-q);U.src={key,idx,label:el.dataset.l,scroll:true};log('xem nguồn',el.dataset.l);render();break}
 case 'srcclose':U.src=null;if(A.ctx==='quote')aStop();render();break;
 case 'srcplay':if(A.playing&&A.ctx==='quote'){aPause();break}log('nghe nguồn',U.src.label);aPlay(U.src.idx[0],'quote',null,U.src.idx);break;
 case 'dlplay':{const i=+el.dataset.i;log('nghe câu trong nguồn',mmss(L[i].s));aPlay(i,'quote',i);break}
 case 'jump':{const t=document.getElementById(el.dataset.to);if(t){t.scrollIntoView({behavior:'smooth',block:'center'});const b=t.querySelector('input,textarea,.acts button,.row button');if(b)b.focus({preventScroll:true})}break}
 case 'undo':{const u=U.undo.pop();if(!u)break;const o=JSON.parse(u.s);S.card=o.card;S.c=o.c;S.a=o.a;S.asks=o.asks;log('hoàn tác',u.label);U.edit=null;render();break}

 /* --- Option A --- */
 case 'aopen':U.af=blankForm();log('mở khung ghi dòng việc');render();document.getElementById('af-scope')?.focus();break;
 case 'aclose':U.af=null;render();break;
 case 'aclear':U.af=Object.assign(blankForm(),{id:U.af.id});render();break;
 case 'aq':{const i=+el.dataset.i,q=U.af.q;U.af.q=q.includes(i)?q.filter(x=>x!==i):[...q,i].sort((p,r)=>p-r);log(q.includes(i)?'bỏ đính kèm câu':'đính kèm câu',mmss(L[i].s));const sc=el.parentElement.scrollTop;render();const box=document.querySelector('#aform [data-act=aq]')?.parentElement;if(box)box.scrollTop=sc;break}
 case 'afst':U.af.status=el.dataset.v;log('chọn trạng thái',el.dataset.v==='ask'?'cần nhóm xác nhận':'đã thống nhất');render();break;
 case 'aedit':{const row=S.a.rows.find(x=>x.id===id);U.af={...JSON.parse(JSON.stringify(row)),msg:''};log('mở sửa dòng việc',row.scope);render();document.getElementById('aform')?.scrollIntoView({block:'start'});break}
 case 'atoggle':{const row=S.a.rows.find(x=>x.id===id);if(row.status==='ask'&&(!row.owner.trim()||!row.due.trim())){toast('Dòng này chưa có đủ người phụ trách hoặc hạn. Bấm Sửa để điền trước khi đánh dấu đã thống nhất.');log('bấm xác nhận khi khoá','đổi sang đã thống nhất khi thiếu người/hạn');break}
  snap('đổi trạng thái');row.status=row.status==='ask'?'ok':'ask';log('đổi trạng thái',row.scope+' → '+(row.status==='ask'?'cần nhóm xác nhận':'đã thống nhất'));render();break}
 case 'adel':{const row=S.a.rows.find(x=>x.id===id);snap('xoá dòng');S.a.rows=S.a.rows.filter(x=>x.id!==id);if(U.af&&U.af.id===id)U.af=null;log('xoá dòng việc',row.scope);render();break}
 case 'apreview':{const bad=S.a.rows.filter(aBad);if(!S.a.rows.length||bad.length){log('bấm xác nhận khi khoá',S.a.rows.length?bad.length+' dòng':'chưa có dòng');const l=$('#lock');if(l)l.textContent=S.a.rows.length?`Chưa xem trước được: còn ${bad.length} dòng cần sửa.`:'Chưa xem trước được: hãy lưu ít nhất một dòng việc.';if(bad[0])document.getElementById('row-'+bad[0].id)?.scrollIntoView({behavior:'smooth',block:'center'});break}
  U.modal={type:'apre'};log('xem trước read-back');modal();break}
 case 'asend':{if(S.a.sent)break;const rows=S.a.rows;U.modal=null;S.a.sent=true;S.a.clock=now();S.a.lan='';U.af=null;
  rows.filter(x=>x.status==='ask').forEach(x=>{const topic=/giao diện|ui/i.test(x.scope+x.question)?'ui':/hạn|luồng/i.test(x.scope+x.question)?'due':'';if(x.askTo==='Cả nhóm')post('group','ME',x.question,{from:'Từ bảng chung · '+x.scope});else ask(x.askTo,x.question,'a:'+x.id,topic,'Từ bảng chung · '+x.scope)});
  const rb=rows.map(x=>`${x.status==='ask'?'[Cần xác nhận] ':''}${x.scope} · ${x.owner||'chưa chốt người'} · hạn ${x.due||'chưa chốt'}${x.dep?' · phụ thuộc: '+x.dep:''}`).join('\n');
  post('group','ME','Read-back phần của mình trên bảng chung:\n'+rb);
  finish(rows.map(x=>({title:x.scope,due:x.due,note:x.status==='ask'?'Cần nhóm xác nhận · hỏi '+x.askTo:'Chờ Lan xác nhận',fields:[{label:'Người phụ trách',value:x.owner},{label:'Hạn',value:x.due},{label:'Phụ thuộc',value:x.dep},...(x.status==='ask'?[{label:'Cần hỏi '+x.askTo,value:x.question}]:[])]})));
  log('xác nhận read-back',rows.length+' dòng');U.undo=[];render();toast('Đã xác nhận read-back lên bảng chung. Lan sẽ xem.');break}
 case 'arevoke':S.a.sent=false;S.a.lan='';unfinish();log('hoàn tác xác nhận');render();break;

 /* --- Option B --- */
 case 'edit':case 'fill':case 'skip':U.edit={id,mode:a};if(a!=='edit')log(a==='fill'?'bắt đầu tự điền':'bắt đầu bỏ qua',(r.f&&r.f.trap)||id);render();break;
 case 'cancel':U.edit=null;render();break;
 case 'save':{const v=$('#ein').value.trim(),m=U.edit.mode;if(m==='skip'&&!v){$('#ein').placeholder='Cần ghi lý do để bỏ qua';$('#ein').focus();break}
  snap(m==='skip'?'bỏ qua':'sửa '+(r.f?r.f.label:'tên việc'));
  if(!r.f){r.t.title=v;log('sửa','tên việc: '+v)}
  else if(m==='skip'){r.f.st={type:'skip',why:v};log('xử lý',(r.f.trap||id)+': bỏ qua ('+v+')')}
  else{const old=r.f.value;r.f.value=v;r.f.edited=true;if(r.f.kind==='missing'||r.f.kind==='warn'){r.f.st={type:'fill'};log('xử lý',(r.f.trap||id)+': tự điền "'+v+'"')}else log('sửa',r.f.label+': "'+old+'" → "'+v+'"')}
  U.edit=null;render();break}
 case 'rej':snap('bỏ '+r.f.label);r.f.rej=true;log('bỏ trường',id);render();break;
 case 'unrej':snap('khôi phục');r.f.rej=false;log('khôi phục trường',id);render();break;
 case 'rejt':snap('bỏ việc');ctask(el.dataset.t).rej=true;log('bỏ việc',ctask(el.dataset.t).title);render();break;
 case 'unrejt':snap('khôi phục việc');ctask(el.dataset.t).rej=false;log('khôi phục việc');render();break;
 case 'restat':snap('đổi cách xử lý');r.f.st=null;log('đổi cách xử lý',r.f.trap||id);render();break;
 case 'bask':U.modal={type:'ask',src:'B',id,topic:r.f.topic||'',to:r.f.topic==='ui'?'An':'Lan'};log('mở hộp hỏi lại',r.f.trap||id);modal();break;
 case 'busereply':{const q=S.asks[r.f.st.ask];snap('điền theo trả lời');r.f.value=q.fill;r.f.edited=true;log('điền theo câu trả lời',id);render();break}
 case 'bmanual':{snap('tự viết lại');S.card.tasks=S.card.tasks.map(t=>({id:t.id,title:t.title,rej:t.rej,q:t.q,fields:own(Object.fromEntries(t.fields.filter(f=>(f.st&&f.st.type==='fill')||f.edited).map(f=>[f.k==='give'||f.k==='need'?'dep':f.k,f.value])))}));S.card.mode='manual';log('tự viết lại từ đầu');render();break}
 case 'badd':{snap('thêm việc');const t={id:'n'+Date.now(),title:'',q:[],fields:own()};S.card.tasks.push(t);U.edit={id:'title.'+t.id,mode:'edit'};log('thêm việc');render();break}
 case 'bconfirm':{const p=pendB();if(p.length){log('bấm xác nhận khi khoá',p.length+' mục');const l=$('#lock');if(l)l.textContent=`Chưa xác nhận được: còn ${p.length} mục cần Hỏi lại, Tự điền hoặc Bỏ qua.`;if(p[0].f){const n=document.getElementById(`f-${p[0].t.id}-${p[0].f.k}`);if(n)n.scrollIntoView({behavior:'smooth',block:'center'})}break}
  S.card.status='confirmed';S.card.clock=now();
  finish(S.card.tasks.filter(t=>!t.rej).map(t=>{const d=t.fields.find(f=>f.k==='due'&&!f.rej);return {title:t.title,due:d&&d.value,fields:t.fields.filter(f=>!f.rej).map(f=>({label:f.label,value:f.value,note:f.st&&f.st.type==='ask'?'Đã hỏi '+f.st.to:f.st&&f.st.type==='skip'?'Bỏ qua: '+f.st.why:''}))}}));
  U.undo=[];render();toast('Đã xác nhận thẻ việc. Lan sẽ thấy trên bảng việc của nhóm.');break}
 case 'breopen':S.card.status='draft';unfinish();log('mở lại thẻ để sửa');render();break;

 /* --- Option C --- */
 case 'capprove':{const row=crow(id);U.msg=null;if(!row.owner.trim()||row.flag.trim()){U.msg={id,t:'Mục này chưa rõ người nhận hoặc còn điểm cần xác nhận. Hãy sửa theo thông tin đã thống nhất, hoặc giữ để xác nhận.'};log('bấm xác nhận khi khoá','duyệt mục chưa rõ: '+row.title);render();break}snap('duyệt');row.dec='approved';log('duyệt',row.title);render();break}
 case 'creject':{const row=crow(id);U.msg=null;snap('từ chối');row.dec='rejected';log('từ chối',row.title);render();break}
 case 'cwait':{const row=crow(id);U.msg=null;U.modal={type:'ask',src:'C',id,topic:row.topic||'',to:row.topic==='ui'?'An':'Lan'};log('mở hộp giữ để xác nhận',row.title);modal();break}
 case 'cwaitquiet':{const row=crow(U.modal.id);snap('giữ để xác nhận');row.dec='waiting';log('giữ để xác nhận',row.title+' (không nhắn)');U.modal=null;render();break}
 case 'cedit':U.msg=null;U.modal={type:'cedit',id};log('mở sửa đề xuất',crow(id).title);modal();break;
 case 'cmanual':U.modal={type:'cedit',id:null};log('mở nhập thủ công');modal();break;
 case 'cusereply':{const row=crow(id),q=S.asks[row.ask];snap('điền theo trả lời');if(row.topic==='ui'){row.owner=S.me;row.dep=q.fill;row.flag=''}else if(row.topic==='due'){row.due=q.fill}row.usedReply=true;log('điền theo câu trả lời',row.title);render();break}
 case 'capply':{const pend=S.c.rows.filter(x=>x.dec==='pending');if(S.c.applied)break;if(pend.length||!S.c.rows.length){log('bấm xác nhận khi khoá',pend.length+' mục');const l=$('#lock');if(l)l.textContent=`Chưa áp dụng được: còn ${pend.length} đề xuất chưa có quyết định.`;if(pend[0]){const n=document.getElementById('row-'+pend[0].id);if(n)n.scrollIntoView({behavior:'smooth',block:'center'})}break}
  S.c.applied=true;S.c.clock=now();finish(S.c.rows.filter(x=>(x.dec==='approved'||x.dec==='waiting')&&(x.owner===S.me||x.owner==='Bạn'||(x.dec==='waiting'&&!x.owner))).map(x=>({title:x.title,due:x.due,note:x.dec==='waiting'?'Giữ để xác nhận':'',fields:[{label:'Người nhận',value:x.owner||'Chưa chốt'},{label:'Hạn',value:x.due},{label:'Phụ thuộc',value:x.dep},...(x.flag?[{label:'Cần xác nhận',value:x.flag}]:[])]})));
  U.undo=[];render();toast('Đã áp dụng phân công. Các mục giữ để xác nhận vẫn được giữ lại.');break}
 case 'crevoke':S.c.applied=false;unfinish();log('hoàn tác áp dụng');render();break;

 /* --- Hỏi lại (B, C) --- */
 case 'send':{const m=U.modal,txt=$('#atx').value.trim();if(!txt){$('#atx').focus();break}snap('gửi câu hỏi');
  if(m.src==='B'){const {t,f}=resolveB(m.id);const k=ask(m.to,txt,m.id,m.topic,'Từ thẻ việc · '+f.label+' · '+t.title);if(f.kind==='missing'||f.kind==='warn'||!f.st)f.st={type:'ask',to:m.to,clock:now(),ask:k};log('xử lý',(f.trap||m.id)+': hỏi lại '+m.to)}
  else{const row=crow(m.id);row.ask=ask(m.to,txt,m.id,m.topic,'Từ đề xuất phân công · '+row.title);row.dec='waiting';log('giữ để xác nhận',row.title+' · hỏi '+m.to)}
  U.modal=null;render();break}
 case 'chan':S.chan=el.dataset.c;S.unread[S.chan]=0;log('mở kênh chat',S.chan);render();break;
 case 'toastgo':{const g=el.dataset.go;$('#toast').innerHTML='';if(g.startsWith('chat:')){S.chan=g.slice(5);S.unread[S.chan]=0;log('mở kênh chat',S.chan+' (từ thông báo)');go('chat')}break}

 /* --- Điều phối --- */
 case 'panel':U.panel=!U.panel;panel();break;
 case 'pskip':if(S.phase==='pre')S.phase='live';log('điều phối: tua tới cuối họp');endMeeting(false);break;
 case 'preply':{const p=el.dataset.p,q=S.asks.find(x=>x.to===p&&!x.reply);if(!q)break;const rr=(REPLY[q.topic]||{})[p]||['Ừ, như trong họp nhé.',''];q.reply=rr[0];q.fill=rr[1];post(p,p,rr[0]);log('điều phối: '+p+' trả lời');render();break}
 case 'plan':{if(el.dataset.v==='ok'){S.a.lan='ok';S.tasks.forEach(t=>{if(t.from===FROM&&t.note==='Chờ Lan xác nhận')t.note='Lan đã xác nhận'});post('group','Lan','Mình xác nhận bảng phân công rồi nhé.');log('điều phối: Lan xác nhận bảng')}
  else{const x=$('#ptx').value.trim()||'Phần giao diện chưa rõ, bạn chốt lại với An nhé.';S.a.lan=x;post('Lan','Lan',x);log('điều phối: Lan trả lại',x)}render();break}
 case 'pcustom':{const from=$('#pfrom').value,to=$('#pto').value==='dm'?from:'group',x=$('#ptx').value.trim();if(!x)break;
  if(to!=='group'){const q=S.asks.find(z=>z.to===from&&!z.reply);if(q){q.reply=x;q.fill=''}}post(to,from,x);log('điều phối: '+from+' nhắn',x);render();break}
 case 'copy':{const txt=JSON.stringify({option:OPT.code,nguoi_thu:S.me,diem_mo_giao_dien:openPoint(),han_luong_ai:dueAI(),log:S.log,asks:S.asks,ket_qua:OPTION==='A'?S.a:OPTION==='B'?S.card:S.c},null,1);const fb=()=>{$('#cpm').innerHTML=`<textarea rows="6">${esc(txt)}</textarea>`};try{navigator.clipboard.writeText(txt).then(()=>{$('#cpm').textContent='Đã chép.'},fb)}catch(x){fb()}break}
 case 'reset':aStop();S=fresh();Object.assign(U,{edit:null,undo:[],modal:null,search:'',src:null,msg:'',af:null});try{localStorage.removeItem(KEY)}catch(x){}render();break}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='rate-meeting'||t.id==='rate-rec'){A.rate=+t.value;log('đổi tốc độ',t.value+'×');if(A.playing)speak()}
 if(t.id==='follow')U.follow=t.checked;
 if(t.id==='optsw'){aStop();location.hash=t.value;location.reload()}
 if(t.dataset.af&&U.af){U.af[t.dataset.af]=t.value;if(t.tagName==='SELECT')log('chọn người hỏi',t.value)}
 if(t.dataset.act==='tstatus'){S.tasks[+t.dataset.i].status=t.value;log('đổi trạng thái việc',S.tasks[+t.dataset.i].title+' → '+t.value);render()}});
let st;document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset&&t.dataset.af&&U.af){U.af[t.dataset.af]=t.value;if(t.dataset.af==='scope')t.closest('.f').classList.toggle('k-empty',!t.value.trim())}
 if(t.id==='srch'){U.search=t.value;clearTimeout(st);st=setTimeout(()=>{const pos=t.selectionStart;render();const s=$('#srch');if(s){s.focus();s.setSelectionRange(pos,pos)}if(U.search.trim())log('tìm trong bản ghi',U.search.trim())},300)}});
document.addEventListener('submit',e=>{e.preventDefault();
 if(e.target.id==='comp'){const x=$('#ctext').value.trim();if(!x)return;post(S.chan,'ME',x);log('nhắn tin',S.chan+': '+x);render()}
 if(e.target.id==='aform'){const f=U.af;['scope','owner','due','dep','question'].forEach(k=>f[k]=f[k].trim());
  const bad=aBad(f);if(bad){f.msg=bad==='thiếu phạm vi'?'Hãy ghi công việc và phạm vi.':bad.startsWith('đã thống nhất')?'Dòng này chưa rõ người phụ trách hoặc hạn. Hãy điền rõ, hoặc chọn "Cần nhóm xác nhận" để hỏi lại nhóm.':'Hãy ghi điều cần nhóm xác nhận.';log('bấm xác nhận khi khoá','lưu dòng: '+bad);render();return}
  snap(f.id?'sửa dòng':'thêm dòng');const row={id:f.id||'r'+Date.now(),scope:f.scope,owner:f.owner,due:f.due,dep:f.dep,q:f.q,status:f.status,askTo:f.askTo,question:f.status==='ask'?f.question:''};
  if(f.id)S.a.rows=S.a.rows.map(x=>x.id===f.id?row:x);else S.a.rows.push(row);log(f.id?'sửa dòng việc':'lưu dòng việc',`${row.scope} · ${row.owner} · ${row.due||'—'} · ${row.status==='ask'?'cần xác nhận':'đã thống nhất'} · ${row.q.length} câu căn cứ`);U.af=null;render();return}
 if(e.target.id==='cform'){const v=k=>$('#ce-'+k).value.trim();if(!v('title')){$('#ce-title').focus();return}snap(U.modal.id?'sửa đề xuất':'nhập thủ công');
  if(U.modal.id){const row=crow(U.modal.id);const old=JSON.stringify([row.owner,row.due,row.flag]);Object.assign(row,{title:v('title'),owner:v('owner'),due:v('due'),dep:v('dep'),flag:v('flag'),dec:'pending'});log('sửa đề xuất',row.title+': '+old+' → '+JSON.stringify([row.owner,row.due,row.flag]))}
  else{S.c.rows.push({id:'m'+Date.now(),title:v('title'),owner:v('owner'),due:v('due'),dep:v('dep'),flag:v('flag'),q:[],dec:'pending'});log('nhập thủ công',v('title'))}
  U.modal=null;render()}});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey&&e.shiftKey&&(e.key==='O'||e.key==='o')){e.preventDefault();U.panel=!U.panel;panel();return}
 if(e.key==='Escape'&&U.src&&!U.modal){U.src=null;if(A.ctx==='quote')aStop();render();return}
 if(e.key==='Escape'){if(U.modal&&U.modal.type!=='ended'){U.modal=null;modal()}else if(U.edit){U.edit=null;render()}}
 if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.act==='aq'){e.preventDefault();e.target.click();return}
 if(e.key==='Enter'&&e.target.classList&&(e.target.classList.contains('ln')||e.target.classList.contains('dl'))&&!e.target.closest('#aform')){e.target.click()}
 if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='ctext'){e.preventDefault();$('#comp').requestSubmit()}
 if(e.key==='Enter'&&U.edit&&e.target.id==='ein'&&e.target.tagName==='INPUT'){e.preventDefault();document.querySelector('[data-act=save]')?.click()}});
render();
}
