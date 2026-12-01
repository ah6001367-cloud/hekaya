function main(D){
'use strict';
var KEY='qpi1';
var $=function(s,r){return (r||document).querySelector(s)};
var view=$('#view'),top=$('#top');
var st;
try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){st={}}
st.mem=st.mem||{};st.wrong=st.wrong||[];st.cdone=st.cdone||{};st.sres=st.sres||{};st.zf=st.zf||'all';
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* wrap Latin/number runs in LTR isolates so codes and ranges render right inside Arabic */
function fx(s){
  var T='[A-Za-z0-9](?:[A-Za-z0-9\\-–\\/%+()&]|[.:;](?=[A-Za-z0-9]))*';
  return esc(s).replace(new RegExp(T+'(?: '+T+')*','g'),function(m){return '<span class="lt">'+m+'</span>'});
}
function lt(s){return '<span class="lt">'+esc(s)+'</span>'}
var ICO={
 back:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
 chev:'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
 nx:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 pv:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
 ck:'<svg viewBox="0 0 24 24"><path d="M5 13l4 4 10-10"/></svg>'
};
var cur={v:'home'};
var TABS={home:'home',pols:'pols',pol:'pols',ind:'ind',zet:'zet',quiz:'quiz',run:'quiz',res:'quiz',short:'quiz'};
function setTitle(t,back,pill){
  top.innerHTML=(back?'<button class="back" id="bk" aria-label="رجوع">'+ICO.back+'</button>':'')+'<h1>'+esc(t)+'</h1>'+(pill?'<span class="pill">'+pill+'</span>':'');
  if(back){$('#bk').onclick=back}
}
function go(v,arg,noScroll){
  cur={v:v,arg:arg};st.last=v;save();
  document.querySelectorAll('.tab').forEach(function(b){b.classList.toggle('on',b.dataset.go===TABS[v])});
  view.innerHTML='';var d=document.createElement('div');d.className='v';view.appendChild(d);
  R[v](d,arg);
  if(!noScroll)window.scrollTo(0,0);
}
document.querySelectorAll('.tab').forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
function pct(a,b){return b?Math.round(a*100/b):0}
var R={};

/* ---------- home ---------- */
R.home=function(el){
  setTitle('سياسات الجودة · كيلو 11');
  var nm=Object.keys(st.mem).filter(function(k){return st.mem[k]}).length;
  el.innerHTML='<div class="card hero"><h2>سياسات<br>تحسين الأداء</h2><p>وحدة كيلو 11 · '+lt('QPI.01')+' إلى '+lt('QPI.08')+' · كل حاجة من السياسات نفسها</p></div>'
  +'<div class="stats"><div class="card stat" style="background:var(--mus2)"><b>'+nm+'/'+D.Z.length+'</b><span>كروت حفظتها</span></div>'
  +'<div class="card stat" style="background:#cfeee8"><b>'+(st.best!=null?st.best+'/'+D.Q.length:'—')+'</b><span>أحسن نتيجة</span></div>'
  +'<div class="card stat" style="background:#f9d2bd"><b>'+st.wrong.length+'</b><span>أسئلة غلط للمراجعة</span></div></div>'
  +tile('pols','var(--org)','<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>','السياسات الـ 8','كل سياسة: الفكرة، الخطوات، الأرقام، أسئلة متوقعة، الغلطة اللي بتوقع')
  +tile('ind','var(--teal)','<path d="M5 20V10h3v10zm5.500 0V4h3v16zM16 20v-7h3v7z"/>','المؤشرات (91)','كل مؤشر بمسؤوله وتكراره، وبحث وفلتر')
  +tile('zet','var(--mus)','<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>','وضع الزتونة','كروت بتسحبها: رقم واحد في كل كارت')
  +tile('quiz','var(--org)','<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.2 14.6L6.6 12.4l1.6-1.6 2.6 2.6 5-5 1.6 1.6z"/>','اختبر نفسك',D.Q.length+' سؤال اختيار + '+D.S.length+' سؤال قصير')
  +'<p class="foot" style="text-align:center;font-weight:800;line-height:2;margin-top:26px">الهيئة العامة للرعاية الصحية<br>وحدة طب أسرة الكيلو 11<br>إعداد دكتور صيدلي: أحمد محمود علي حسن</p>';
  el.querySelectorAll('.tile').forEach(function(t){t.onclick=function(){go(t.dataset.go)}});
};
function tile(v,bg,path,t,s){return '<button class="card tile" data-go="'+v+'"><i style="background:'+bg+'"><svg viewBox="0 0 24 24">'+path+'</svg></i><div><b>'+t+'</b><small>'+s+'</small></div></button>'}

/* ---------- zetouna ---------- */
var zi=0,zdir='r';
function zlist(){
  return D.Z.filter(function(z){
    if(st.zf==='un')return !st.mem[z.id];
    if(st.zf.indexOf('p:')===0)return z.c===st.zf.slice(2);
    if(st.zf!=='all')return z.g===st.zf;
    return true});
}
function bigcls(b){var n=b.replace(/\s/g,'').length;return n<=3?'xl':n<=5?'l':n<=8?'m':n<=14?'s':'xs'}
function bigHTML(z){
  var h=fx(z.b);
  return '<div class="big '+bigcls(z.b)+'"><mark>'+h+'</mark>'+(z.u?'<span class="u">'+esc(z.u)+'</span>':'')+'</div>';
}
function cardHTML(z,k){
  return '<div class="zg">'+esc(D.G[z.g])+'</div>'+(st.mem[z.id]?'<div class="zk">✓ حفظتها</div>':'')
   +bigHTML(z)+'<div class="zl">'+fx(z.l)+'</div>'+(z.n?'<div class="zn">'+fx(z.n)+'</div>':'')
   +(z.c?'<div class="zcode"><span class="ch" style="font-size:22px">'+esc(z.c)+'</span></div>':'');
}
R.zet=function(el){
  setTitle('وضع الزتونة');
  var L=zlist();
  var chips='<div class="chips" id="chips"><button class="fc'+(st.zf==='all'?' on':'')+'" data-f="all">الكل ('+D.Z.length+')</button><button class="fc'+(st.zf==='un'?' on':'')+'" data-f="un">مش حافظها</button>';
  if(st.zf.indexOf('p:')===0)chips+='<button class="fc on" data-f="'+st.zf+'">'+esc(st.zf.slice(2))+'</button>';
  Object.keys(D.G).forEach(function(g){chips+='<button class="fc'+(st.zf===g?' on':'')+'" data-f="'+g+'">'+esc(D.G[g])+'</button>'});
  chips+='</div>';
  el.innerHTML=chips+'<div class="zwrap" id="zw"></div><div class="zbar"><button class="sq" id="zp" aria-label="التالي">'+ICO.pv+'</button><button class="mem" id="zm"></button><button class="sq" id="zn2" aria-label="السابق">'+ICO.nx+'</button></div><div class="dots" id="zd"></div><div class="hint">اسحب الكارت يمين للي بعده، شمال للي قبله</div>';
  el.querySelectorAll('.fc').forEach(function(b){b.onclick=function(){st.zf=b.dataset.f;zi=0;save();go('zet',null,true)}});
  var act=el.querySelector('.fc.on');if(act&&act.scrollIntoView){var c=$('#chips');c.scrollLeft=act.offsetLeft-c.clientWidth/2+act.offsetWidth/2-c.offsetLeft}
  zdraw(false);
};
function zdraw(anim){
  var L=zlist(),w=$('#zw');if(!w)return;
  if(!L.length){w.innerHTML='<div class="card zc front" style="touch-action:auto"><div class="big s">كله محفوظ 🎉</div><div class="zl">مفيش كروت في الفلتر ده.</div></div>';$('#zm').style.visibility='hidden';$('#zd').textContent='';$('#zp').disabled=$('#zn2').disabled=true;return}
  if(zi>=L.length)zi=L.length-1;if(zi<0)zi=0;
  var z=L[zi];
  w.innerHTML='';
  if(L.length>2){var b2=document.createElement('div');b2.className='card zc back2';w.appendChild(b2)}
  if(L.length>1){var b1=document.createElement('div');b1.className='card zc back1';w.appendChild(b1)}
  var f=document.createElement('div');f.className='card zc front'+(anim?(zdir==='r'?' in-r':' in-l'):'');
  f.style.background=['#fbf4de','#fbf4de'][0];
  f.innerHTML=cardHTML(z);w.appendChild(f);
  var m=$('#zm');m.style.visibility='';m.className='mem'+(st.mem[z.id]?' on':'');
  m.innerHTML=ICO.ck+(st.mem[z.id]?'حفظتها':'حفظتها؟');
  $('#zd').textContent=(zi+1)+' / '+L.length;
  $('#zp').disabled=zi>=L.length-1;$('#zn2').disabled=zi<=0;
  drag(f);
}
function zmove(d){
  var L=zlist();var n=zi+d;if(n<0||n>=L.length)return false;
  zi=n;zdir=d>0?'r':'l';zdraw(true);return true;
}
function drag(f){
  var sx=0,dx=0,on=false,id=null;
  f.addEventListener('pointerdown',function(e){on=true;sx=e.clientX;dx=0;id=e.pointerId;f.style.transition='none'});
  f.addEventListener('pointermove',function(e){
    if(!on)return;dx=e.clientX-sx;
    if(Math.abs(dx)>8&&f.setPointerCapture&&id!=null){try{f.setPointerCapture(id)}catch(x){}}
    f.style.transform='translateX('+dx+'px) rotate('+(dx/18)+'deg)';
  });
  function end(){
    if(!on)return;on=false;f.style.transition='';
    var L=zlist();var d=dx>70?1:dx<-70?-1:0;
    if(d&&zi+d>=0&&zi+d<L.length){
      f.style.transform='translateX('+(d*500)+'px) rotate('+(d*25)+'deg)';f.style.opacity='0';
      setTimeout(function(){zi+=d;zdir=d>0?'r':'l';zdraw(true)},180);
    }else{f.style.transform=''}
  }
  f.addEventListener('pointerup',end);f.addEventListener('pointercancel',end);
}
document.addEventListener('click',function(e){
  if(cur.v!=='zet')return;
  var t=e.target.closest('button');if(!t)return;
  if(t.id==='zp'){zmove(1)}
  else if(t.id==='zn2'){zmove(-1)}
  else if(t.id==='zm'){
    var L=zlist(),z=L[zi];if(!z)return;
    st.mem[z.id]=!st.mem[z.id];save();
    if(st.mem[z.id]&&st.zf!=='un'){if(!zmove(1))zdraw(false)}
    else if(st.zf==='un'){zdraw(false)}
    else zdraw(false);
  }
});
document.addEventListener('keydown',function(e){
  if(cur.v!=='zet')return;
  if(e.key==='ArrowRight')zmove(1);if(e.key==='ArrowLeft')zmove(-1);
});

/* ---------- policies ---------- */
var PF={f:'all',q:''};
var COL=['#fbf4de','#f7e7b8','#e0f1ec'];
var SC=['var(--mus)','var(--teal)','var(--org)'];
function pidx(id){for(var k=0;k<D.P.length;k++)if(D.P[k].id===id)return k;return -1}
R.pols=function(el){
  setTitle('السياسات');
  var chips=[['all','الكل'],['sec','المحتوى'],['qa','أسئلة متوقعة'],['warn','الغلطة']];
  var h='<p class="sub" style="margin:2px 0 10px">8 سياسات. اختار سياسة، أو دوّر في كل المحتوى.</p><input id="sq" class="sch" type="search" placeholder="دوّر: 48 ساعة، OVR، RPN، عينة..." value="'+esc(PF.q)+'" autocomplete="off"><div class="chips" id="sc">';
  chips.forEach(function(c){h+='<button class="fc'+(PF.f===c[0]?' on':'')+'" data-f="'+c[0]+'">'+c[1]+'</button>'});
  el.innerHTML=h+'</div><div id="sl"></div>';
  el.querySelectorAll('#sc .fc').forEach(function(b){b.onclick=function(){PF.f=b.dataset.f;el.querySelectorAll('#sc .fc').forEach(function(x){x.classList.toggle('on',x===b)});plist()}});
  $('#sq').oninput=function(){PF.q=this.value;plist()};
  plist();
};
function plist(){
  var box=$('#sl');if(!box)return;var q=PF.q.trim().toLowerCase(),f=PF.f;
  if(!q&&f==='all'){
    var h='<div class="grid">';
    D.P.forEach(function(p,i){h+='<button class="card cc" data-id="'+p.id+'" style="background:'+COL[i%3]+'"><b>'+esc(p.id)+'</b><span>'+fx(p.short)+'</span></button>'});
    box.innerHTML=h+'</div>';
  }else{
    var out='',n=0;
    function hit(s){return !q||s.toLowerCase().indexOf(q)>-1}
    D.P.forEach(function(p){
      var parts='';
      if(f==='all'||f==='sec'){p.sec.forEach(function(s,i){var it=s[1].filter(hit);if(it.length)parts+='<div class="sh" style="--c:'+SC[i%3]+'">'+esc(s[0])+'</div><ul class="bl">'+it.map(function(x){return '<li>'+fx(x)+'</li>'}).join('')+'</ul>'})}
      if(f==='all'||f==='qa'){var qa=p.qa.filter(function(a){return hit(a[0]+' '+a[1])});if(qa.length)parts+='<div class="sh" style="--c:var(--paper)">أسئلة متوقعة</div><ul class="bl">'+qa.map(function(a){return '<li><b>'+fx(a[0])+'</b><br><span class="sub">'+fx(a[1])+'</span></li>'}).join('')+'</ul>'}
      if((f==='all'||f==='warn')&&hit(p.warn))parts+='<div class="sh" style="--c:var(--red);color:#fff">الغلطة اللي بتوقعك</div><ul class="bl"><li>'+fx(p.warn)+'</li></ul>';
      if(parts){n++;out+='<button class="card box fl" data-id="'+p.id+'"><div class="fh"><span class="ch" style="font-size:20px">'+esc(p.id)+'</span> <b>'+fx(p.short)+'</b></div>'+parts+'</button>'}
    });
    box.innerHTML=n?out:'<p class="sub" style="text-align:center;padding:30px 0">مفيش نتيجة.</p>';
  }
  box.querySelectorAll('[data-id]').forEach(function(b){b.onclick=function(){go('pol',b.dataset.id)}});
}
R.pol=function(el,id){
  var i=pidx(id),p=D.P[i];
  setTitle(id,function(){go('pols')});
  var h='<div class="ch">'+esc(id)+'</div><h2 style="font-size:26px">'+fx(p.ti)+'</h2><div class="meta">'+fx(p.meta)+'</div><div class="srcb">المصدر: نص سياسة الوحدة '+lt(id)+' نفسها.</div>';
  p.sec.forEach(function(s,k){h+='<div class="card box sec"><div class="sh" style="--c:'+SC[k%3]+'">'+esc(s[0])+'</div><ul class="bl">'+s[1].map(function(x){return '<li>'+fx(x)+'</li>'}).join('')+'</ul></div>'});
  h+='<h3>أسئلة متوقعة</h3>';
  p.qa.forEach(function(a){h+='<div class="card acc qa"><button><span>'+fx(a[0])+'</span>'+ICO.chev+'</button><div class="bd"><div class="ans2">'+fx(a[1])+'</div></div></div>'});
  h+='<div class="card box warnb"><div class="sh" style="--c:var(--red);color:#fff">الغلطة اللي بتوقعك</div><p style="margin:8px 0 0;font-weight:800">'+fx(p.warn)+'</p></div>'
   +'<button class="btn teal" id="zz" style="margin-top:12px">كروت الزتونة للسياسة دي</button>'
   +'<button class="btn alt" id="sq1" style="margin-top:12px">أسئلة اختبار السياسة دي</button>'
   +'<div class="nav2"><button class="btn alt sm" id="sp"'+(i<=0?' disabled':'')+'>السياسة اللي قبلها ›</button><button class="btn alt sm" id="sn"'+(i>=D.P.length-1?' disabled':'')+'>‹ السياسة اللي بعدها</button></div>';
  el.innerHTML=h;
  el.querySelectorAll('.acc>button').forEach(function(b){b.onclick=function(){b.parentNode.classList.toggle('open')}});
  $('#sp').onclick=function(){go('pol',D.P[i-1].id)};$('#sn').onclick=function(){go('pol',D.P[i+1].id)};
  $('#zz').onclick=function(){st.zf='p:'+id;zi=0;save();go('zet')};
  $('#sq1').onclick=function(){var ids=D.Q.filter(function(q){return q.s===id}).map(function(q){return q.n});if(!ids.length){alert('مفيش أسئلة اختيار للسياسة دي.');return}startQuiz(ids,'أسئلة '+id)};
};
/* ---------- indicators ---------- */
var IF={o:'all',f:'all',q:''};
R.ind=function(el){
  setTitle('المؤشرات (91)');
  var owners=[];D.I.forEach(function(x){if(owners.indexOf(x.o)<0)owners.push(x.o)});
  var h='<p class="sub" style="margin:2px 0 10px">كل مؤشر ومسؤوله وتكراره من جدول QPI.02. البسط والمقام والمستهدف في كارت وصف المؤشر.</p><input id="sq" class="sch" type="search" placeholder="دوّر: غسل، سقوط، 72..." value="'+esc(IF.q)+'" autocomplete="off"><div class="chips" id="fc2">';
  h+='<button class="fc'+(IF.f==='all'?' on':'')+'" data-k="f" data-v="all">كل التكرارات</button><button class="fc'+(IF.f==='ربع سنوي'?' on':'')+'" data-k="f" data-v="ربع سنوي">ربع سنوي (2)</button></div><div class="chips" id="oc"><button class="fc'+(IF.o==='all'?' on':'')+'" data-k="o" data-v="all">كل المسؤولين</button>';
  owners.forEach(function(o){var c=D.I.filter(function(x){return x.o===o}).length;h+='<button class="fc'+(IF.o===o?' on':'')+'" data-k="o" data-v="'+esc(o)+'">'+esc(o)+' ('+c+')</button>'});
  el.innerHTML=h+'</div><div id="il"></div>';
  el.querySelectorAll('.fc').forEach(function(b){b.onclick=function(){IF[b.dataset.k]=b.dataset.v;var g=b.parentNode;g.querySelectorAll('.fc').forEach(function(x){x.classList.toggle('on',x===b)});ilist()}});
  $('#sq').oninput=function(){IF.q=this.value;ilist()};
  ilist();
};
function ilist(){
  var q=IF.q.trim().toLowerCase();
  var L=D.I.filter(function(x){return (IF.o==='all'||x.o===IF.o)&&(IF.f==='all'||x.f===IF.f)&&(!q||(x.n+' '+x.t+' '+x.o).toLowerCase().indexOf(q)>-1)});
  var h='<p class="mini" style="margin:6px 0">'+L.length+' مؤشر</p>';
  L.forEach(function(x,i){h+='<div class="card box" style="background:'+COL[i%3]+';display:flex;gap:12px;align-items:flex-start"><span class="ch" style="font-size:20px;min-width:40px;text-align:center">'+x.n+'</span><div style="flex:1"><b>'+fx(x.t)+'</b><div class="sub">'+esc(x.o)+' · '+esc(x.f)+'</div></div></div>'});
  $('#il').innerHTML=L.length?h:'<p class="sub" style="text-align:center;padding:30px 0">مفيش نتيجة.</p>';
}

/* ---------- quiz ---------- */
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function qById(n){for(var i=0;i<D.Q.length;i++)if(D.Q[i].n===n)return D.Q[i]}
function startQuiz(ids,label){st.quiz={order:shuffle(ids),i:0,ans:{},label:label||'اختبار كامل',done:false};save();go('run')}
R.quiz=function(el){
  setTitle('اختبر نفسك');
  var q=st.quiz;var h='<h2>اختبر نفسك</h2><p class="sub">'+D.Q.length+' سؤال اختيار من السياسات. بعد كل إجابة بتشوف صح ولا غلط ومصدره.</p>';
  if(q&&!q.done&&q.order&&q.i<q.order.length){
    h+='<div class="card box" style="background:#fff1d6"><b>عندك اختبار مش خلصان</b><div class="sub">'+esc(q.label)+' · وصلت لسؤال '+(q.i+1)+' من '+q.order.length+'</div><button class="btn org sm" id="rs" style="margin-top:10px">كمّل من مكانك</button></div>';
  }
  h+='<button class="btn" id="qa" style="margin:12px 0">ابدأ اختبار كامل ('+D.Q.length+')</button>';
  h+='<button class="btn alt" id="qw" style="margin:12px 0"'+(st.wrong.length?'':' disabled')+'>راجع أسئلتي الغلط ('+st.wrong.length+')</button>';
  h+='<button class="btn teal" id="qs" style="margin:12px 0">كروت أسئلة قصيرة ('+D.S.length+')</button>';
  if(st.best!=null)h+='<p class="foot">أحسن نتيجة ليك: <b>'+st.best+' من '+D.Q.length+'</b></p>';
  el.innerHTML=h;
  $('#qa').onclick=function(){startQuiz(D.Q.map(function(x){return x.n}))};
  $('#qw').onclick=function(){startQuiz(st.wrong.slice(),'مراجعة الغلط')};
  $('#qs').onclick=function(){go('short')};
  if($('#rs'))$('#rs').onclick=function(){go('run')};
};
function srcChips(s){return s.split(' · ').map(function(x){return '<span class="chip'+''+'">'+esc(x)+'</span>'}).join('')}
R.run=function(el){
  var q=st.quiz;if(!q||!q.order){go('quiz');return}
  if(q.i>=q.order.length){q.done=true;save();go('res');return}
  var Q=qById(q.order[q.i]);var done=q.ans[Q.n]!=null;
  setTitle(q.label,function(){go('quiz')},(q.i+1)+'/'+q.order.length);
  var L=['أ','ب','ج','د'];
  var h='<div class="qh"><div class="pbar"><i style="width:'+pct(q.i+(done?1:0),q.order.length)+'%"></i></div></div><div class="card q">'+fx(Q.q)+'</div><div id="os">';
  Q.o.forEach(function(o,k){h+='<button class="opt" data-k="'+k+'"><i>'+L[k]+'</i><span>'+fx(o)+'</span></button>'});
  h+='</div><div id="fb"></div>';
  el.innerHTML=h;
  var opts=el.querySelectorAll('.opt');
  function show(k){
    opts.forEach(function(b,j){b.disabled=true;if(j===Q.a)b.classList.add('ok');else if(j===k)b.classList.add('no');else b.classList.add('dim')});
    var good=k===Q.a;
    $('#fb').innerHTML='<div class="card fb '+(good?'ok':'no')+'"><h4>'+(good?'✓ صح':'✗ غلط')+'</h4>'+(good?'':'<div>الصح: '+fx(Q.o[Q.a])+'</div>')+'<div style="margin-top:6px">المصدر: '+srcChips(Q.s)+'</div>'+(Q.note?'<div class="zn" style="margin-top:8px">'+fx(Q.note)+'</div>':'')+'</div><button class="btn" id="nx">'+(q.i+1>=q.order.length?'شوف النتيجة':'السؤال اللي بعده')+'</button>';
    $('#nx').onclick=function(){q.i++;save();go('run')};
    setTimeout(function(){var n=$('#nx');if(n&&n.scrollIntoView)n.scrollIntoView({block:'nearest',behavior:'smooth'})},120);
  }
  opts.forEach(function(b){b.onclick=function(){
    var k=+b.dataset.k;if(q.ans[Q.n]!=null)return;
    q.ans[Q.n]=k;
    var w=st.wrong.indexOf(Q.n);
    if(k===Q.a){if(w>-1)st.wrong.splice(w,1)}else if(w<0)st.wrong.push(Q.n);
    save();show(k);
  }});
  if(done)show(q.ans[Q.n]);
};
R.res=function(el){
  var q=st.quiz;if(!q){go('quiz');return}
  var tot=q.order.length,ok=0,bad=[];
  q.order.forEach(function(n){var Q=qById(n);if(q.ans[n]===Q.a)ok++;else bad.push(Q)});
  if(q.label==='اختبار كامل'&&(st.best==null||ok>st.best)){st.best=ok;save()}
  setTitle('النتيجة',function(){go('quiz')});
  var p=pct(ok,tot),C=2*Math.PI*70,col=p>=80?'var(--grn)':p>=50?'var(--mus)':'var(--red)';
  var msg=p>=90?'ممتاز. جاهز':p>=75?'قوي. راجع الغلطات بس':p>=50?'كويس. كمّل مراجعة':'محتاج تذاكر الزتونة تاني';
  var h='<div class="card score"><svg class="ring" viewBox="0 0 170 170"><circle cx="85" cy="85" r="70" fill="none" stroke="#e5d6a8" stroke-width="18"/><circle cx="85" cy="85" r="70" fill="none" stroke="'+col+'" stroke-width="18" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'" transform="rotate(-90 85 85)" id="rg" style="transition:stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)"/><text x="85" y="98" text-anchor="middle" font-size="42" font-weight="900" fill="#162544" font-family="Cairo,sans-serif">'+p+'%</text></svg><div class="n">'+ok+' / '+tot+'</div><div style="font-weight:900;font-size:21px">'+msg+'</div></div>';
  if(bad.length){
    h+='<h3>الغلط ('+bad.length+')</h3>';
    bad.forEach(function(Q){var k=q.ans[Q.n];h+='<div class="card wr"><b>'+fx(Q.q)+'</b><div class="x">إجابتك: '+(k!=null?fx(Q.o[k]):'—')+'</div><div class="a">الصح: '+fx(Q.o[Q.a])+'</div><div>'+srcChips(Q.s)+'</div>'+(Q.note?'<div class="sub" style="margin-top:4px">'+fx(Q.note)+'</div>':'')+'</div>'});
    h+='<button class="btn org" id="rw" style="margin-top:14px">أعد الغلط بس</button>';
  }else h+='<p class="sub" style="text-align:center">مفيش ولا غلطة 👏</p>';
  h+='<button class="btn alt" id="ra" style="margin:12px 0">اختبار جديد</button>';
  el.innerHTML=h;
  setTimeout(function(){var r=$('#rg');if(r)r.style.strokeDashoffset=C*(1-p/100)},60);
  if($('#rw'))$('#rw').onclick=function(){startQuiz(bad.map(function(x){return x.n}),'مراجعة الغلط')};
  $('#ra').onclick=function(){go('quiz')};
};
var si=0;
R.short=function(el){
  setTitle('أسئلة قصيرة',function(){go('quiz')},(si+1)+'/'+D.S.length);
  var Q=D.S[si],k=0;
  var known=Object.keys(st.sres).filter(function(x){return st.sres[x]===1}).length;
  el.innerHTML='<div class="qh"><div class="pbar"><i style="width:'+pct(known,D.S.length)+'%"></i></div><span class="mini">عرفت '+known+'</span></div>'
   +'<div class="card flash"><div>'+fx(Q.q)+'</div><div id="an"></div></div>'
   +'<div id="ac" style="margin-top:14px"><button class="btn" id="sh">اعرض الإجابة</button></div>'
   +'<div class="nav2"><button class="btn alt sm" id="sp"'+(si<=0?' disabled':'')+'>السابق ›</button><button class="btn alt sm" id="sn"'+(si>=D.S.length-1?' disabled':'')+'>‹ التالي</button></div>';
  $('#sp').onclick=function(){si--;go('short',null,true)};$('#sn').onclick=function(){si++;go('short',null,true)};
  $('#sh').onclick=function(){
    $('#an').innerHTML='<div class="ans">'+fx(Q.a)+'<div style="margin-top:8px">'+srcChips(Q.s)+'</div></div>';
    $('#ac').innerHTML='<div class="row"><button class="btn teal" id="kn">عرفتها ✓</button><button class="btn org" id="dn">مش عارفها</button></div>';
    function nxt(){if(si<D.S.length-1)si++;go('short',null,true)}
    $('#kn').onclick=function(){st.sres[Q.n]=1;save();nxt()};
    $('#dn').onclick=function(){st.sres[Q.n]=0;save();nxt()};
  };
};

/* ---------- boot ---------- */
var start=st.last&&R[st.last]&&['run','res','short','pol'].indexOf(st.last)<0?st.last:'home';
if(st.last==='run'&&st.quiz&&!st.quiz.done)start='run';
go(start);
}
(function(){
function b64(s){s=s.replace(/-/g,'+').replace(/_/g,'/');var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function msg(t){document.getElementById('view').innerHTML='<div style="text-align:center;padding:60px 20px;font-weight:800;font-size:20px;line-height:1.7">'+t+'</div>'}
var h=(location.hash||'').replace(/^#/,''),K=null;
try{K=h?h:localStorage.getItem('qpi_k')}catch(e){K=h||null}
document.getElementById('tabs').style.display='none';
if(!K){msg('الرابط ناقص. افتح الرابط الكامل اللي اتبعتلك.');return}
msg('...');
if(!window.crypto||!crypto.subtle){msg('المتصفح ده مش بيدعم الفتح الآمن.');return}
var raw=b64(window.ENC),iv=raw.slice(0,12),ct=raw.slice(12);
crypto.subtle.importKey('raw',b64(K),'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:iv},k,ct)}).then(function(buf){
  var code=new TextDecoder().decode(buf);var w={};(new Function('window',code))(w);
  document.getElementById('tabs').style.display='';
  try{localStorage.setItem('qpi_k',K)}catch(e){}
  main(w.D);
  if('serviceWorker' in navigator){(function(){var had=!!navigator.serviceWorker.controller,done=false;
navigator.serviceWorker.addEventListener('controllerchange',function(){if(done||!had)return;done=true;var m=document.createElement('div');m.textContent='في نسخة جديدة، بنحدّث...';m.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99;background:#1c2a4a;color:#fff;text-align:center;padding:10px;font-weight:800';document.body.appendChild(m);setTimeout(function(){location.reload()},700)});
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){r.update();document.addEventListener('visibilitychange',function(){if(!document.hidden)r.update()})}).catch(function(){});})()}
}).catch(function(){msg('الرابط غلط أو ناقص. افتح الرابط الكامل اللي اتبعتلك.')});
})();

