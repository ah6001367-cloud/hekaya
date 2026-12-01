function main(D){
'use strict';
var KEY='qpi2';
var $=function(s,r){return (r||document).querySelector(s)};
var view=$('#view'),ttl=$('#ttl');
var st;try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){st={}}
st.mem=st.mem||{};st.wrong=st.wrong||[];st.op=st.op||{};st.res=st.res||{};st.sres=st.sres||{};st.zf=st.zf||'all';
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fx(s){var T='[A-Za-z0-9](?:[A-Za-z0-9\\-–\\/%+()&]|[.:;](?=[A-Za-z0-9]))*';return esc(s).replace(new RegExp(T+'(?: '+T+')*','g'),function(m){return '<span class="lt">'+m+'</span>'})}
function pct(a,b){return b?Math.round(a*100/b):0}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function ring(p,sz,txt){var r=sz/2-4,C=2*Math.PI*r;return '<svg class="rg" width="'+sz+'" height="'+sz+'" viewBox="0 0 '+sz+' '+sz+'"><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="5"/><circle cx="'+sz/2+'" cy="'+sz/2+'" r="'+r+'" fill="none" stroke="var(--g)" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-p/100))+'" transform="rotate(-90 '+sz/2+' '+sz/2+')"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-size="'+(sz/3.4)+'" font-weight="700" fill="var(--ink)">'+(txt==null?p+'%':txt)+'</text></svg>'}
var VIEWS=[['map','الخريطة'],['dash','لوحتي'],['pols','السياسات'],['who','مين بيعمل إيه'],['ind','المؤشرات'],['zet','زتونة'],['quiz','اختبار']];
var seg=$('#seg');seg.innerHTML=VIEWS.map(function(v){return '<button data-v="'+v[0]+'">'+v[1]+'</button>'}).join('');
var cur='map',R={};
function go(v,arg){
  cur=v;st.last=v;save();
  seg.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.v===v)});
  var on=seg.querySelector('.on');if(on&&on.scrollIntoView)on.scrollIntoView({inline:'center',block:'nearest'});
  closeDr();view.innerHTML='';var d=document.createElement('div');d.className='v';view.appendChild(d);
  R[v](d,arg);window.scrollTo(0,0);
}
seg.onclick=function(e){var b=e.target.closest('button');if(b)go(b.dataset.v)};
/* drawer */
var dr=$('#dr');
function closeDr(){dr.classList.remove('on')}
$('#mn').onclick=function(){dr.classList.add('on')};
dr.querySelector('.scrim').onclick=closeDr;
dr.querySelector('.dl').innerHTML='<h4>اقفز لسياسة</h4>'+D.P.map(function(p){return '<button data-p="'+p.id+'"><b class="lt">'+p.id+'</b> '+esc(p.short)+'</button>'}).join('');
dr.querySelector('.dl').onclick=function(e){var b=e.target.closest('[data-p]');if(b){st.focus=b.dataset.p;go('pols')}};
/* progress */
function polTotal(p){return p.sec.length+2}
function polDone(p){var n=0;for(var k=0;k<polTotal(p);k++)if(st.op[p.id+'|'+k])n++;return n}
function allProg(){var a=0,b=0;D.P.forEach(function(p){a+=polDone(p);b+=polTotal(p)});return pct(a,b)}

/* ---------- sheet ---------- */
var sh=$('#sheet');
function openSheet(html){sh.querySelector('.sb').innerHTML=html;sh.classList.add('on')}
sh.querySelector('.scrim').onclick=function(){sh.classList.remove('on')};
/* ---------- mind map ---------- */
var HUE=['#4f8cff','#2ec4a0','#ffb020','#c985ff','#ff6b8b','#27c0e0','#a6d44a','#ff8a4c'];
var MZ={x:0,y:0,k:1};
R.map=function(el){
  ttl.textContent='خريطة السياسات';
  var LH=40,W=640,y=96,nodes='',links='',ps=[];
  D.P.forEach(function(p,i){
    var leaves=p.sec.map(function(s,k){return {t:s[0],kind:'s',k:k}});
    leaves.push({t:'أسئلة متوقعة ('+p.qa.length+')',kind:'q'});leaves.push({t:'الغلطة اللي بتوقعك',kind:'w'});
    if(p.id==='QPI.02')leaves.push({t:'المؤشرات الـ 91 حسب المسؤول',kind:'i'});
    var y0=y,c=HUE[i];
    leaves.forEach(function(l,j){var ly=y+j*LH;l.y=ly;
      links+='<path d="M288 '+(0)+'" />';
    });
    var py=y0+(leaves.length*LH-8)/2;
    ps.push({p:p,i:i,leaves:leaves,py:py,c:c});y+=leaves.length*LH+16;
  });
  var H=y,ry=44;links='';
  ps.forEach(function(o){
    links+='<path d="M508 '+ry+' C 480 '+ry+' 486 '+(o.py+16)+' 458 '+(o.py+16)+'" stroke="'+o.c+'"/>';
    nodes+='<div class="mn pn" data-p="'+o.p.id+'" style="left:288px;top:'+o.py+'px;width:170px;border-color:'+o.c+'"><small class="lt" style="color:'+o.c+'">'+o.p.id+'</small>'+esc(o.p.short)+'</div>';
    o.leaves.forEach(function(l,j){
      links+='<path d="M288 '+(o.py+16)+' C 262 '+(o.py+16)+' 264 '+(l.y+16)+' 238 '+(l.y+16)+'" stroke="'+o.c+'"/>';
      nodes+='<div class="mn ln" data-p="'+o.p.id+'" data-kind="'+l.kind+'" data-k="'+(l.k==null?'':l.k)+'" style="left:8px;top:'+l.y+'px;width:230px;border-color:'+o.c+'">'+esc(l.t)+'</div>';
    });
  });
  nodes+='<div class="mn rn" style="left:508px;top:'+(ry-28)+'px;width:124px"><b>QPI</b>سياسات تحسين الأداء</div>';
  el.innerHTML='<div class="mapw" id="mw"><div class="mapc" id="mc" style="width:'+W+'px;height:'+H+'px"><svg width="'+W+'" height="'+H+'" fill="none" stroke-width="2.2">'+links+'</svg>'+nodes+'</div><div class="mz"><button id="zi">+</button><button id="zo">−</button><button id="zf2">ملاءمة</button></div><div class="mh">اسحب للتحريك · اضغط على أي فرع تقرأه</div></div>';
  var mw=$('#mw'),mc=$('#mc');mw.style.height=(window.innerHeight-130)+'px';
  function ap(){mc.style.transform='translate('+MZ.x+'px,'+MZ.y+'px) scale('+MZ.k+')'}
  function fit(){var w=mw.clientWidth;MZ.k=Math.min(1,(w-8)/W);MZ.x=(w-W*MZ.k)/2;MZ.y=6;ap()}
  fit();
  function zoom(f,cx,cy){var nk=Math.max(.35,Math.min(2.2,MZ.k*f));f=nk/MZ.k;MZ.x=cx-(cx-MZ.x)*f;MZ.y=cy-(cy-MZ.y)*f;MZ.k=nk;ap()}
  $('#zi').onclick=function(){zoom(1.25,mw.clientWidth/2,mw.clientHeight/2)};$('#zo').onclick=function(){zoom(.8,mw.clientWidth/2,mw.clientHeight/2)};$('#zf2').onclick=fit;
  var pts={},last=null,moved=0,pd=0;
  mw.addEventListener('pointerdown',function(e){if(e.target.closest('.mz'))return;pts[e.pointerId]=[e.clientX,e.clientY];moved=0;last=null;pd=0});
  mw.addEventListener('pointermove',function(e){
    if(!pts[e.pointerId])return;var ids=Object.keys(pts),o=pts[e.pointerId];
    if(ids.length===1){var dx=e.clientX-o[0],dy=e.clientY-o[1];moved+=Math.abs(dx)+Math.abs(dy);MZ.x+=dx;MZ.y+=dy;ap()}
    else if(ids.length===2){var a=pts[ids[0]],b=pts[ids[1]];var d0=Math.hypot(a[0]-b[0],a[1]-b[1]);pts[e.pointerId]=[e.clientX,e.clientY];a=pts[ids[0]];b=pts[ids[1]];var d1=Math.hypot(a[0]-b[0],a[1]-b[1]);moved+=20;if(d0>0){var r=mw.getBoundingClientRect();zoom(d1/d0,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top)}return}
    pts[e.pointerId]=[e.clientX,e.clientY];
  });
  function up(e){delete pts[e.pointerId]}
  mw.addEventListener('pointerup',up);mw.addEventListener('pointercancel',up);
  mw.addEventListener('wheel',function(e){e.preventDefault();var r=mw.getBoundingClientRect();zoom(e.deltaY<0?1.1:.9,e.clientX-r.left,e.clientY-r.top)},{passive:false});
  mc.addEventListener('click',function(e){
    if(moved>8)return;var n=e.target.closest('.mn');if(!n||n.classList.contains('rn'))return;
    var p=D.P[D.P.findIndex(function(z){return z.id===n.dataset.p})];var kind=n.dataset.kind,h='';
    if(!kind){h='<h4>'+fx(p.ti)+'</h4><p class="meta">'+fx(p.meta)+'</p><p>اختار فرع من الشمال، أو افتح السياسة كاملة.</p>'}
    else if(kind==='s'){var s=p.sec[+n.dataset.k];h='<h4>'+esc(s[0])+' <small class="lt">'+p.id+'</small></h4><ul>'+s[1].map(function(x){return '<li>'+fx(x)+'</li>'}).join('')+'</ul>';st.op[p.id+'|'+n.dataset.k]=1;save()}
    else if(kind==='q'){h='<h4>أسئلة متوقعة <small class="lt">'+p.id+'</small></h4>'+p.qa.map(function(a){return '<details><summary>'+fx(a[0])+'</summary><p>'+fx(a[1])+'</p></details>'}).join('');st.op[p.id+'|'+p.sec.length]=1;save()}
    else if(kind==='w'){h='<h4>الغلطة اللي بتوقعك <small class="lt">'+p.id+'</small></h4><p class="wtxt">'+fx(p.warn)+'</p>';st.op[p.id+'|'+(p.sec.length+1)]=1;save()}
    else if(kind==='i'){go('ind');return}
    openSheet(h+'<button class="b2 wide" data-open="'+p.id+'">افتح السياسة كاملة</button>');
  });
  sh.querySelector('.sb').onclick=function(e){var b=e.target.closest('[data-open]');if(b){sh.classList.remove('on');st.focus=b.dataset.open;go('pols')}};
};
/* ---------- who does what ---------- */
var WR=Object.keys(D.DUTY)[0];
R.who=function(el){
  ttl.textContent='مين بيعمل إيه';
  var owners=[];D.I.forEach(function(x){if(owners.indexOf(x.o)<0)owners.push(x.o)});
  var roles=Object.keys(D.DUTY).slice(0,4);owners.forEach(function(o){if(roles.indexOf(o)<0)roles.push(o)});
  Object.keys(D.DUTY).forEach(function(o){if(roles.indexOf(o)<0)roles.push(o)});
  if(roles.indexOf(WR)<0)WR=roles[0];
  el.innerHTML='<p class="note">اختار وظيفتك: بتشوف التزاماتك من السياسات والمؤشرات اللي مسؤول عنها من جدول QPI.02.</p><div class="rc" id="rc">'+roles.map(function(r){return '<button'+(r===WR?' class="on"':'')+' data-r="'+esc(r)+'">'+esc(r)+'</button>'}).join('')+'</div><div id="rd"></div>';
  $('#rc').onclick=function(e){var b=e.target.closest('[data-r]');if(!b)return;WR=b.dataset.r;$('#rc').querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});rd()};rd();
  function rd(){
    var du=D.DUTY[WR]||[],ids=D.I.filter(function(x){return x.o===WR});
    var h='<h2>'+esc(WR)+'</h2>';
    if(du.length)h+='<div class="ac"><h5>التزاماتك في السياسات</h5><ul>'+du.map(function(x){return '<li>'+fx(x)+'</li>'}).join('')+'</ul></div>';
    if(ids.length)h+='<div class="ac"><h5>مؤشرات مسؤول عنها ('+ids.length+')</h5><ul>'+ids.map(function(x){return '<li><b class="lt">'+x.n+'</b> '+fx(x.t)+(x.f!=='شهري'?' <em>ربع سنوي</em>':'')+'</li>'}).join('')+'</ul><p class="note">كلها شهرية إلا المذكور. البسط والمقام والمستهدف في كارت وصف المؤشر.</p></div>';
    $('#rd').innerHTML=h;
  }
};

/* ---------- dashboard ---------- */
R.dash=function(el){
  ttl.textContent='سياسات الجودة · كيلو 11';
  var mem=Object.keys(st.mem).filter(function(k){return st.mem[k]}).length;
  var z=D.Z[Math.floor(Date.now()/864e5)%D.Z.length];
  var weak=null,wp=101;D.P.forEach(function(p){var r=st.res[p.id];if(r&&r.t){var q=pct(r.o,r.t);if(q<wp){wp=q;weak=p}}});
  var next=null;D.P.forEach(function(p){if(!next&&polDone(p)<polTotal(p))next=p});
  var h='<section class="dash"><div class="big">'+ring(allProg(),104)+'<div><b>تقدمك في القراءة</b><span>'+D.P.length+' سياسات · '+D.I.length+' مؤشر</span>'+(next?'<button class="go" data-a="read">كمّل من '+esc(next.id)+'</button>':'<span class="ok">خلصت كل السياسات ✓</span>')+'</div></div>'
  +'<div class="kp"><div><b>'+mem+'<small>/'+D.Z.length+'</small></b><span>كروت محفوظة</span></div><div><b>'+(st.best!=null?st.best+'<small>/'+D.Q.length+'</small>':'—')+'</b><span>أحسن اختبار</span></div><div><b>'+st.wrong.length+'</b><span>غلط للمراجعة</span></div></div>'
  +'<div class="today"><small>رقم النهاردة</small><div class="tb">'+fx(z.b)+(z.u?' <i>'+esc(z.u)+'</i>':'')+'</div><p>'+fx(z.l)+'</p><em class="lt">'+z.c+'</em></div>'
  +(weak?'<div class="weak"><b>أضعف سياسة عندك</b> <span class="lt">'+weak.id+'</span> · '+wp+'%<button class="go sm" data-a="weak" data-p="'+weak.id+'">اختبر نفسك فيها</button></div>':'')
  +'<h3>السياسات</h3><div class="plist">'+D.P.map(function(p){var q=pct(polDone(p),polTotal(p));return '<button class="prow" data-p="'+p.id+'"><span class="lt">'+p.id.replace('QPI.','')+'</span><div><b>'+esc(p.short)+'</b><i class="pb"><u style="width:'+q+'%"></u></i></div><small>'+q+'%</small></button>'}).join('')+'</div>'
  +'<p class="credit">الهيئة العامة للرعاية الصحية<br>وحدة طب أسرة الكيلو 11<br>إعداد دكتور محمود علي رمضان</p></section>';
  el.innerHTML=h;
  el.onclick=function(e){var b=e.target.closest('[data-a],[data-p]');if(!b)return;
    if(b.dataset.a==='read'){st.focus=next.id;go('pols')}
    else if(b.dataset.a==='weak'){startQuiz(D.Q.filter(function(q){return q.s===b.dataset.p}).map(function(q){return q.n}),'أسئلة '+b.dataset.p)}
    else if(b.dataset.p){st.focus=b.dataset.p;go('pols')}};
};
/* ---------- policies: timeline accordion ---------- */
var PQ='';
R.pols=function(el){
  ttl.textContent='السياسات';
  el.innerHTML='<input id="pq" class="sch" type="search" placeholder="دوّر في كل السياسات: 48 ساعة، OVR، RPN..." value="'+esc(PQ)+'" autocomplete="off"><div id="tl"></div>';
  $('#pq').oninput=function(){PQ=this.value;tl()};tl();
  if(st.focus){var f=st.focus;st.focus=null;var n=$('[data-pid="'+f+'"]');if(n){n.classList.add('open');setTimeout(function(){n.scrollIntoView({block:'start',behavior:'smooth'})},80)}}
};
function bodyHTML(p,q){
  function hit(s){return !q||s.toLowerCase().indexOf(q)>-1}
  var h='<p class="meta">'+fx(p.meta)+'</p>';
  p.sec.forEach(function(s,k){var it=s[1].filter(hit);if(!it.length)return;h+='<div class="sx'+(st.op[p.id+'|'+k]||q?' open':'')+'" data-k="'+k+'"><button class="sxh"><span>'+esc(s[0])+'</span><i></i></button><ul>'+it.map(function(x){return '<li>'+fx(x)+'</li>'}).join('')+'</ul></div>'});
  var qa=p.qa.filter(function(a){return hit(a[0]+' '+a[1])});
  if(qa.length){var k=p.sec.length;h+='<div class="sx qa'+(st.op[p.id+'|'+k]||q?' open':'')+'" data-k="'+k+'"><button class="sxh"><span>أسئلة متوقعة ('+qa.length+')</span><i></i></button><div>'+qa.map(function(a){return '<details><summary>'+fx(a[0])+'</summary><p>'+fx(a[1])+'</p></details>'}).join('')+'</div></div>'}
  if(hit(p.warn)){var k2=p.sec.length+1;h+='<div class="sx wr'+(st.op[p.id+'|'+k2]||q?' open':'')+'" data-k="'+k2+'"><button class="sxh"><span>الغلطة اللي بتوقعك</span><i></i></button><ul><li>'+fx(p.warn)+'</li></ul></div>'}
  return h;
}
function tl(){
  var q=PQ.trim().toLowerCase(),out='';
  D.P.forEach(function(p){
    var b=bodyHTML(p,q);var has=!q||(b.indexOf('class="sx')>-1);if(!has)return;
    out+='<article class="tn'+(q?' open':'')+'" data-pid="'+p.id+'"><button class="th"><span class="node">'+ring(pct(polDone(p),polTotal(p)),46,p.id.replace('QPI.0',''))+'</span><div><small class="lt">'+p.id+'</small><b>'+esc(p.short)+'</b></div><i class="cv"></i></button><div class="tb">'+b+'</div></article>';
  });
  var box=$('#tl');box.innerHTML=out||'<p class="empty">مفيش نتيجة.</p>';
  box.onclick=function(e){
    var h=e.target.closest('.th');
    if(h){var a=h.parentNode;a.classList.toggle('open');return}
    var s=e.target.closest('.sxh');
    if(s){var x=s.parentNode,a2=x.closest('.tn'),id=a2.dataset.pid,k=x.dataset.k;x.classList.toggle('open');
      if(x.classList.contains('open')){st.op[id+'|'+k]=1;save();var p=D.P[D.P.findIndex(function(z){return z.id===id})];var nd=a2.querySelector('.node');nd.innerHTML=ring(pct(polDone(p),polTotal(p)),46,id.replace('QPI.0',''))}}
  };
}
/* ---------- indicators: grouped table ---------- */
var IQ='',IQQ=false;
R.ind=function(el){
  ttl.textContent='المؤشرات (91)';
  el.innerHTML='<input id="iq" class="sch" type="search" placeholder="دوّر: غسل، سقوط، 72..." value="'+esc(IQ)+'" autocomplete="off"><label class="tg"><input type="checkbox" id="iqq"'+(IQQ?' checked':'')+'> ربع سنوي بس</label><p class="note">الاسم والمسؤول والتكرار من جدول QPI.02. البسط والمقام والمستهدف في كارت وصف المؤشر.</p><div id="it"></div>';
  $('#iq').oninput=function(){IQ=this.value;il()};$('#iqq').onchange=function(){IQQ=this.checked;il()};il();
};
function il(){
  var q=IQ.trim().toLowerCase(),g={},order=[];
  D.I.forEach(function(x){if(IQQ&&x.f==='شهري')return;if(q&&(x.n+' '+x.t+' '+x.o).toLowerCase().indexOf(q)<0)return;if(!g[x.o]){g[x.o]=[];order.push(x.o)}g[x.o].push(x)});
  var h='',n=0;
  order.forEach(function(o){h+='<table class="tbl"><thead><tr><th colspan="3">'+esc(o)+' <small>'+g[o].length+'</small></th></tr></thead><tbody>'+g[o].map(function(x){n++;return '<tr><td class="no">'+x.n+'</td><td>'+fx(x.t)+'</td><td class="fr'+(x.f!=='شهري'?' q':'')+'">'+esc(x.f)+'</td></tr>'}).join('')+'</tbody></table>'});
  $('#it').innerHTML=(n?'<p class="mini">'+n+' مؤشر</p>':'')+(h||'<p class="empty">مفيش نتيجة.</p>');
}
/* ---------- zetouna: flip deck ---------- */
var zi=0,fl=false;
function zl(){return D.Z.filter(function(z){if(st.zf==='un')return !st.mem[z.id];if(st.zf==='all')return true;return z.g===st.zf})}
R.zet=function(el){
  ttl.textContent='زتونة';
  var opts='<option value="all">كل الكروت ('+D.Z.length+')</option><option value="un">اللي مش حافظها</option>'+Object.keys(D.G).map(function(g){return '<option value="'+g+'">'+esc(D.G[g])+'</option>'}).join('');
  el.innerHTML='<select id="zf" class="sel">'+opts+'</select><div class="zp"><i id="zbar"></i></div><div id="zc"></div><div class="zact" id="za"></div>';
  $('#zf').value=st.zf;$('#zf').onchange=function(){st.zf=this.value;zi=0;fl=false;save();zd()};
  zd();
};
function zd(){
  var L=zl(),c=$('#zc');if(!c)return;
  if(!L.length){c.innerHTML='<div class="empty">كله محفوظ 🎉</div>';$('#za').innerHTML='';$('#zbar').style.width='100%';return}
  if(zi>=L.length)zi=0;var z=L[zi];
  $('#zbar').style.width=pct(zi+1,L.length)+'%';
  c.innerHTML='<div class="flip'+(fl?' on':'')+'" id="fp"><div class="ff"><small>'+esc(D.G[z.g])+' · <span class="lt">'+z.c+'</span></small><p>'+fx(z.l)+'</p><em>دوس عشان تشوف الرقم</em></div><div class="fb"><small>'+esc(D.G[z.g])+'</small><div class="zb">'+fx(z.b)+(z.u?' <i>'+esc(z.u)+'</i>':'')+'</div>'+(z.n?'<p>'+fx(z.n)+'</p>':'')+'</div></div><p class="cnt">'+(zi+1)+' / '+L.length+(st.mem[z.id]?' · ✓ حافظها':'')+'</p>';
  $('#fp').onclick=function(){fl=!fl;this.classList.toggle('on',fl)};
  $('#za').innerHTML='<button class="b2" id="zr">محتاج أراجعها</button><button class="b1" id="zk">حافظها ✓</button>';
  function adv(){fl=false;zi++;if(zi>=zl().length)zi=0;zd()}
  $('#zk').onclick=function(){st.mem[z.id]=true;save();adv()};
  $('#zr').onclick=function(){st.mem[z.id]=false;save();zi++;fl=false;if(zi>=L.length)zi=0;zd()};
}
/* ---------- quiz: one question per screen ---------- */
function qById(n){for(var i=0;i<D.Q.length;i++)if(D.Q[i].n===n)return D.Q[i]}
function startQuiz(ids,label){if(!ids.length){alert('مفيش أسئلة هنا.');return}st.quiz={order:shuffle(ids),i:0,ans:{},label:label||'اختبار كامل',done:false};save();go('quiz','run')}
R.quiz=function(el,arg){
  ttl.textContent='اختبار';var q=st.quiz;
  if(arg==='run'&&q){return qrun(el)}
  if(arg==='res'&&q){return qres(el)}
  if(arg==='flash'){return qflash(el)}
  var h='<div class="qm"><button class="mc" id="qa"><b>اختبار كامل</b><span>'+D.Q.length+' سؤال، سؤال في الشاشة</span></button>'
   +'<button class="mc" id="qw"'+(st.wrong.length?'':' disabled')+'><b>راجع الغلط</b><span>'+st.wrong.length+' سؤال</span></button>'
   +'<button class="mc" id="qf"><b>أسئلة قصيرة</b><span>'+D.S.length+' سؤال وإجابة تكشفها بنفسك</span></button></div>'
   +'<h3>اختبر سياسة واحدة</h3><div class="pq">'+D.P.map(function(p){var r=st.res[p.id];return '<button data-p="'+p.id+'"><b class="lt">'+p.id+'</b><span>'+esc(p.short)+'</span><small>'+(r&&r.t?pct(r.o,r.t)+'%':'—')+'</small></button>'}).join('')+'</div>';
  if(q&&!q.done&&q.i<q.order.length)h='<button class="resume" id="rs">كمّل '+esc(q.label)+' · سؤال '+(q.i+1)+' من '+q.order.length+'</button>'+h;
  el.innerHTML=h;
  $('#qa').onclick=function(){startQuiz(D.Q.map(function(x){return x.n}))};
  $('#qw').onclick=function(){startQuiz(st.wrong.slice(),'مراجعة الغلط')};
  $('#qf').onclick=function(){go('quiz','flash')};
  if($('#rs'))$('#rs').onclick=function(){go('quiz','run')};
  el.querySelectorAll('.pq [data-p]').forEach(function(b){b.onclick=function(){startQuiz(D.Q.filter(function(x){return x.s===b.dataset.p}).map(function(x){return x.n}),'أسئلة '+b.dataset.p)}});
};
function qrun(el){
  var q=st.quiz;if(q.i>=q.order.length){q.done=true;save();return qres(el)}
  var Q=qById(q.order[q.i]),done=q.ans[Q.n]!=null,L=['أ','ب','ج','د'];
  ttl.textContent=q.label;
  var h='<div class="qp"><i style="width:'+pct(q.i+(done?1:0),q.order.length)+'%"></i></div><p class="qn">سؤال '+(q.i+1)+' من '+q.order.length+' · <span class="lt">'+Q.s+'</span></p><h2 class="qq">'+fx(Q.q)+'</h2><div id="os">'+Q.o.map(function(o,k){return '<button class="op" data-k="'+k+'"><i>'+L[k]+'</i><span>'+fx(o)+'</span></button>'}).join('')+'</div><div id="fb"></div>';
  el.innerHTML=h;var ops=el.querySelectorAll('.op');
  function show(k){ops.forEach(function(b,j){b.disabled=true;if(j===Q.a)b.classList.add('ok');else if(j===k)b.classList.add('no')});
    $('#fb').innerHTML='<div class="fbk '+(k===Q.a?'ok':'no')+'"><b>'+(k===Q.a?'صح ✓':'غلط ✗')+'</b>'+(k===Q.a?'':'<span>الصح: '+fx(Q.o[Q.a])+'</span>')+(Q.note?'<span>'+fx(Q.note)+'</span>':'')+'</div><button class="b1 wide" id="nx">'+(q.i+1>=q.order.length?'شوف النتيجة':'السؤال اللي بعده')+'</button>';
    $('#nx').onclick=function(){q.i++;save();go('quiz','run')};}
  ops.forEach(function(b){b.onclick=function(){var k=+b.dataset.k;if(q.ans[Q.n]!=null)return;q.ans[Q.n]=k;var w=st.wrong.indexOf(Q.n);if(k===Q.a){if(w>-1)st.wrong.splice(w,1)}else if(w<0)st.wrong.push(Q.n);save();show(k)}});
  if(done)show(q.ans[Q.n]);
}
function qres(el){
  var q=st.quiz;ttl.textContent='النتيجة';var ok=0,by={},bad=[];
  q.order.forEach(function(n){var Q=qById(n),good=q.ans[n]===Q.a;if(good)ok++;else bad.push(Q);var b=by[Q.s]||(by[Q.s]={o:0,t:0});b.t++;if(good)b.o++});
  if(!q.saved){q.saved=1;Object.keys(by).forEach(function(k){st.res[k]=by[k]});if(q.label==='اختبار كامل'&&(st.best==null||ok>st.best))st.best=ok;save()}
  var p=pct(ok,q.order.length);
  var h='<div class="rs"><div class="rbig">'+ring(p,132)+'<div><b>'+ok+' من '+q.order.length+'</b><span>'+(p>=90?'ممتاز':p>=75?'قوي، راجع الغلطات':p>=50?'كويس، كمّل مراجعة':'ارجع للزتونة والسياسات')+'</span></div></div><h3>حسب السياسة</h3>'
   +Object.keys(by).sort().map(function(k){var b=by[k],pp=pct(b.o,b.t);return '<div class="bk"><span class="lt">'+k+'</span><i class="pb"><u style="width:'+pp+'%"></u></i><small>'+b.o+'/'+b.t+'</small></div>'}).join('');
  if(bad.length){h+='<h3>الغلط ('+bad.length+')</h3>'+bad.map(function(Q){return '<div class="wq"><b>'+fx(Q.q)+'</b><span class="x">إجابتك: '+fx(Q.o[q.ans[Q.n]])+'</span><span class="a">الصح: '+fx(Q.o[Q.a])+'</span></div>'}).join('')+'<button class="b2 wide" id="rw">أعد الغلط بس</button>'}
  h+='<button class="b1 wide" id="rn">اختبار جديد</button></div>';
  el.innerHTML=h;
  if($('#rw'))$('#rw').onclick=function(){startQuiz(bad.map(function(x){return x.n}),'مراجعة الغلط')};
  $('#rn').onclick=function(){go('quiz')};
}
var fi=0;
function qflash(el){
  ttl.textContent='أسئلة قصيرة';var Q=D.S[fi];
  el.innerHTML='<div class="qp"><i style="width:'+pct(fi+1,D.S.length)+'%"></i></div><p class="qn">'+(fi+1)+' / '+D.S.length+' · <span class="lt">'+Q.s+'</span></p><h2 class="qq">'+fx(Q.q)+'</h2><div id="an"></div><button class="b1 wide" id="sh">اكشف الإجابة</button><div class="zact"><button class="b2" id="sp"'+(fi<=0?' disabled':'')+'>السابق</button><button class="b2" id="sn">التالي</button></div>';
  $('#sh').onclick=function(){$('#an').innerHTML='<div class="fbk ok"><span>'+fx(Q.a)+'</span></div>';this.style.display='none'};
  $('#sp').onclick=function(){fi--;go('quiz','flash')};$('#sn').onclick=function(){fi=(fi+1)%D.S.length;go('quiz','flash')};
}
var start=(st.last&&R[st.last])?st.last:'map';
if(start==='quiz'&&st.quiz&&!st.quiz.done)go('quiz','run');else go(start);
}

(function(){
function b64(s){s=s.replace(/-/g,'+').replace(/_/g,'/');var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function msg(t){document.getElementById('view').innerHTML='<div style="text-align:center;padding:60px 20px;font-weight:800;font-size:20px;line-height:1.7">'+t+'</div>'}
var h=(location.hash||'').replace(/^#/,''),K=null;
try{K=h?h:localStorage.getItem('qpi_k')}catch(e){K=h||null}
document.getElementById('chrome').style.display='none';
if(!K){msg('الرابط ناقص. افتح الرابط الكامل اللي اتبعتلك.');return}
msg('...');
if(!window.crypto||!crypto.subtle){msg('المتصفح ده مش بيدعم الفتح الآمن.');return}
var raw=b64(window.ENC),iv=raw.slice(0,12),ct=raw.slice(12);
crypto.subtle.importKey('raw',b64(K),'AES-GCM',false,['decrypt']).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:iv},k,ct)}).then(function(buf){
  var code=new TextDecoder().decode(buf);var w={};(new Function('window',code))(w);
  document.getElementById('chrome').style.display='';
  try{localStorage.setItem('qpi_k',K)}catch(e){}
  main(w.D);
  if('serviceWorker' in navigator){(function(){var had=!!navigator.serviceWorker.controller,done=false;
navigator.serviceWorker.addEventListener('controllerchange',function(){if(done||!had)return;done=true;var m=document.createElement('div');m.textContent='في نسخة جديدة، بنحدّث...';m.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99;background:#1c2a4a;color:#fff;text-align:center;padding:10px;font-weight:800';document.body.appendChild(m);setTimeout(function(){location.reload()},700)});
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){r.update();document.addEventListener('visibilitychange',function(){if(!document.hidden)r.update()})}).catch(function(){});})()}
}).catch(function(){msg('الرابط غلط أو ناقص. افتح الرابط الكامل اللي اتبعتلك.')});
})();

