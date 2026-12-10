/* ui-extra.js — تحسينات الشريط العلوي: الشعار، الألوان، الخطوط، الوضع الليلي، ونقل «تصميم» إلى أسفل الصفحة */
(function(){
'use strict';
var D=document,R=D.documentElement;

/* ── الألوان: الثلاثة الأصلية + ألوان جديدة ── */
var THEMES=[
  ['teal','زمردي',175,1,1],['navy','كحلي',220,1,1],['plum','عنابي',312,1,1],
  ['ocean','فيروزي',192,1,0],['indigo','بنفسجي',250,.85,0],['rose','وردي',338,.8,0],
  ['crimson','أحمر',2,.8,0],['copper','نحاسي',20,.85,0],['sand','عسلي',36,.9,0],
  ['olive','زيتوني',78,.7,0],['forest','أخضر',145,.7,0],['slate','رمادي',215,.3,0]
];
function rgb(h,s,l){s/=100;l/=100;var k=function(n){return(n+h/30)%12},a=s*Math.min(l,1-l),f=function(n){return Math.round(255*(l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)))))};return f(0)+','+f(8)+','+f(4);}
function hsl(h,s,l){return 'hsl('+h+','+s+'%,'+l+'%)';}
var css='';
THEMES.forEach(function(t){
  var id=t[0],h=t[2],k=t[3];
  css+=':root[data-theme="'+id+'"]{--hh:'+h+';';
  if(!t[4]){
    var S=function(v){return Math.round(v*k)};
    css+='--ink:'+hsl(h,S(45),13)+';--mut:'+hsl(h,S(11),40)+';--bg:'+hsl(h,S(25),96.5)+';--top:'+hsl(h,S(40),90)+';--line:'+hsl(h,S(20),90)+
    ';--pri:'+hsl(h,S(75),30)+';--pri2:'+hsl(h,S(45),94)+';--pri3:'+hsl(h,S(45),84)+';--navy:'+hsl(h,S(70),14)+';--navy2:'+hsl(h,S(70),22)+
    ';--navy3:'+hsl(h,S(68),36)+';--edge:'+hsl(h,S(24),83)+';--hov:'+hsl(h,S(36),62)+';--thl:'+hsl(h,S(40),30)+';--thm:'+hsl(h,S(40),82)+
    ';--rgb:'+rgb(h,S(70),14)+';--rgbp:'+rgb(h,S(75),30)+';';
  }
  css+='}';
});
css+=':root{--hh:175}';

/* ── الوضع الليلي: هادئ بدرجة رمادية مائلة للون المظهر، وليس أسود ── */
css+='@media screen{';
css+=':root[data-dark="1"]{color-scheme:dark;--bg:hsl(var(--hh),14%,17%);--card:hsl(var(--hh),12%,22%);--top:hsl(var(--hh),14%,25%);--line:hsl(var(--hh),10%,31%);--edge:hsl(var(--hh),10%,36%);'+
'--ink:hsl(var(--hh),14%,90%);--mut:hsl(var(--hh),9%,68%);--pri:hsl(var(--hh),45%,52%);--pri2:hsl(var(--hh),22%,27%);--pri3:hsl(var(--hh),24%,35%);--thm:hsl(var(--hh),22%,33%);--hov:hsl(var(--hh),30%,48%);--thl:hsl(var(--hh),30%,72%);'+
'--sh:0 1px 2px rgba(0,0,0,.18),0 8px 24px rgba(0,0,0,.18)}'+
':root[data-dark="1"] body{background:var(--bg);color:var(--ink)}'+
':root[data-dark="1"] :is(nav,nav button,section.card,input,select,textarea,button.sec,button.del,.scroll,.noorWay,.seatBar>div,.cmTbl .stp,.where button,.seg span,.gal button,#saveBar,table.grid,.ic,.box,.seatGrp,.repList label,.ic .i,details.fold,#gridWrap,#cloudSt,#codesDlg .del,.cmTbl td input,.cmTbl td select){background-color:var(--card);color:var(--ink);border-color:var(--line)}'+
':root[data-dark="1"] :is(th,td){border-color:var(--line)}'+
':root[data-dark="1"] ::placeholder{color:var(--mut)}'+
':root[data-dark="1"] dialog{background:var(--card);color:var(--ink)}'+
/* ما يمثّل الورق المطبوع يبقى أبيض بألوانه الأصلية */
':root[data-dark="1"] :is(.rp,.fsheet,.ans,#repPrint .rp){--card:#fff;--bg:#fff;--ink:#1d2433;--mut:#667085;--line:#dfe3ea;--edge:#cfd6e0;--pri2:#eef2f6;--pri3:#d9e0e8;--thm:#d9e0e8;--thl:#334;--top:#eef2f6;color:#1d2433;color-scheme:light}'+
':root[data-dark="1"] :is(.rp,.fsheet,.ans) :is(input,select,textarea){background:#fff;color:#1d2433}';
var P=':root[data-dark="1"]',NOT=':not(:is(.rp,.fsheet,.ans,.lb,.sl,.gal,button,#toast,.boxHead) *)',NOT2=':not(:is(.rp,.fsheet,.ans,.lb,.sl,.gal) *)';
css+=P+' :is(main,nav) :is(h1,h2,h3,h4,b,strong,th,summary,.sub,.gtitle,.lab,i)'+NOT+'{color:hsl(var(--hh),28%,86%)}'+
P+' :is(#drop,button.sec,button.del,details.noor,#watchBtn,.note,label.chk.dashed,.addBox,details.edBox,#bApprove,.ic,.ic.t,.ic.n,.ic.e,.ic.c,.ic.a,.ic.file){background:var(--card)!important;background-image:linear-gradient(160deg,var(--card) 55%,var(--pri2))!important;color:var(--ink)!important;border-color:var(--line)!important}'+
P+' #drop{background-image:linear-gradient(var(--card),var(--pri2))!important}'+
P+' nav button.on,'+P+' nav button.on i{color:#fff!important}'+
P+' .statT td{background:var(--pri2)!important;color:var(--ink)!important}'+
P+' main td'+NOT2+'{background-color:transparent!important}'+
P+' main tbody tr:nth-child(even)>td'+NOT2+'{background-color:rgba(255,255,255,.045)!important}'+
P+' main td.tot'+NOT2+'{background-color:var(--pri2)!important;font-weight:800}'+
P+' .warn{background:hsl(40,30%,24%)!important;color:#f1dfb4!important;border-color:hsl(40,28%,36%)!important}';
css+='}'; /* نهاية @media screen: الوضع الليلي لا يمس الطباعة */

/* ── الشريط العلوي: الشعار مكان أيقونة الكتاب، حذف سطر الوصف وعدد الطلاب، ونقل رموز الزملاء ── */
css+='#navCnt{display:none!important}header{position:relative}'+
'header .whoRow{position:absolute!important;top:66px;left:0;right:0;padding:0 18px!important;pointer-events:none}header .whoRow #whoBar{pointer-events:auto}'+
'header .ht p,header .ht .credit{display:none!important}header #uiPick{align-self:flex-start}'+
'header .mark{flex:none;width:auto!important;height:auto!important;padding:4px 10px!important;background:#fff!important;border-radius:12px!important;display:flex;align-items:center}'+
'header .mark img{height:62px!important;width:auto!important;max-width:none!important;display:block}'+
'@media(max-width:800px){header .whoRow{position:relative!important;top:auto}}';

/* ── أدوات المظهر الجديدة ── */
css+='#uiPick>b,#uiPick>button[data-t],#uiPick>select{display:none!important}'+
'#uiPick{gap:6px!important;padding:4px!important;position:relative;flex-wrap:nowrap!important}'+
'#uiPick .ux{position:relative}'+
'#uiPick .ux>button.uxb{all:unset;box-sizing:border-box;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);transition:background .15s}'+
'#uiPick .ux>button.uxb:hover,#uiPick .ux.open>button.uxb{background:rgba(255,255,255,.26)}'+
'#uiPick .ux>button.uxb:focus-visible{outline:2px solid var(--gold);outline-offset:2px}'+
'#uiPick .uxDot{width:22px;height:22px;border-radius:50%;background:var(--navy3);border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}'+
'#uiPick .uxb svg{width:19px;height:19px}'+
'.uxp{display:none;position:fixed;z-index:1000;min-width:230px;background:var(--card,#fff);color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.22);padding:10px;text-align:right}'+
'.uxp.open{display:block}'+
'.uxp h4{margin:0 2px 8px;font-size:13px;color:var(--mut);font-weight:700}'+
'.uxGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}'+
'.uxGrid button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11.5px;color:var(--ink);padding:4px 0;border-radius:10px}'+
'.uxGrid button:hover{background:var(--pri2)}'+
'.uxGrid i{width:28px;height:28px;border-radius:50%;background:var(--c);border:2px solid transparent;box-shadow:0 0 0 1px rgba(0,0,0,.12)}'+
'.uxGrid button[aria-pressed="true"] i{border-color:var(--card,#fff);box-shadow:0 0 0 2.5px var(--c)}'+
'.uxList{display:flex;flex-direction:column;gap:2px;max-height:70vh;overflow:auto}'+
'.uxList button{all:unset;cursor:pointer;padding:8px 12px;border-radius:9px;font-size:16px;color:var(--ink);display:flex;justify-content:space-between;align-items:center;gap:12px;white-space:nowrap}'+
'.uxList button:hover{background:var(--pri2)}'+
'.uxList button[aria-pressed="true"]{background:var(--pri2);font-weight:700}'+
'.uxList button[aria-pressed="true"]::after{content:"✓";color:var(--pri)}'+
/* «تصميم» في أسفل الصفحة */
'.uxCredit{text-align:center;margin:26px auto 18px;padding:0 16px}'+
'.uxCredit span{display:inline-block;font-size:13px;font-weight:700;color:var(--mut);border:1px solid var(--line);border-radius:20px;padding:4px 16px;background:var(--card)}'+
'@media print{.uxCredit{display:none!important}}';

var st=D.createElement('style');st.id='uiExtraCss';st.textContent=css;D.head.appendChild(st);

/* ── الشعار ── */
var mark=D.querySelector('header .mark');
if(mark&&typeof REPLOGO==='string'){mark.innerHTML='<img alt="شعار ثانوية صقلية" src="'+REPLOGO+'">';mark.removeAttribute('aria-hidden');}

/* ── «تصميم» إلى أسفل الصفحة ── */
var cr=D.querySelector('header .ht .credit');
if(cr){var f=D.createElement('div');f.className='uxCredit noprint';f.innerHTML='<span></span>';f.firstChild.textContent=cr.textContent.trim();
  var tb=D.getElementById('toast');(tb&&tb.parentNode===D.body)?D.body.insertBefore(f,tb):D.body.appendChild(f);}

/* ── أدوات الألوان والخطوط والوضع الليلي ── */
var pick=D.getElementById('uiPick'),fsel=D.getElementById('uiFont');
if(!pick)return;
function get(){try{return JSON.parse(localStorage.getItem('exam-ui'))||{}}catch(e){return{}}}
function save(k,v){if(typeof uiSet==='function')uiSet(k,v);else{var u=get();u[k]=v;try{localStorage.setItem('exam-ui',JSON.stringify(u))}catch(e){}sync(u);}}
var ICON_FONT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7V5h12v2"/><path d="M10 5v14"/><path d="M7.5 19h5"/><path d="M15 13v-1.5h6V13"/><path d="M18 11.5V19"/><path d="M16.5 19h3"/></svg>';
var ICON_MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
var ICON_SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>';

var col=D.createElement('div');col.className='ux';
col.innerHTML='<button type="button" class="uxb" aria-haspopup="true" aria-expanded="false" title="لون البرنامج" aria-label="لون البرنامج"><span class="uxDot"></span></button><div class="uxp" role="menu"><h4>لون البرنامج</h4><div class="uxGrid"></div></div>';
var grid=col.querySelector('.uxGrid');
THEMES.forEach(function(t){var b=D.createElement('button');b.type='button';b.dataset.th=t[0];
  var c=t[0]==='teal'?'#17897a':t[0]==='navy'?'#3566c0':t[0]==='plum'?'#90417f':hsl(t[2],Math.round(68*t[3]),36);
  b.style.setProperty('--c',c);b.innerHTML='<i></i><span></span>';b.lastChild.textContent=t[1];
  b.onclick=function(){save('theme',t[0]);close();};grid.appendChild(b);});

var fnt=D.createElement('div');fnt.className='ux';
fnt.innerHTML='<button type="button" class="uxb" aria-haspopup="true" aria-expanded="false" title="الخط" aria-label="الخط">'+ICON_FONT+'</button><div class="uxp" role="menu"><h4>الخط</h4><div class="uxList"></div></div>';
var list=fnt.querySelector('.uxList'),FF={dubai:'Dubai',din:'DIN Next LT Arabic',jaz:'Al-Jazeera-Arabic-Regular',cairo:'Cairo',tajawal:'Tajawal',plex:'IBM Plex Sans Arabic',amiri:'Amiri',segoe:'Segoe UI'};
if(fsel)[].forEach.call(fsel.options,function(o){var b=D.createElement('button');b.type='button';b.dataset.f=o.value;
  b.textContent=o.text.replace(/^خط\s*/,'').replace(/\s*\(.*\)\s*$/,'');b.title=o.text;if(FF[o.value])b.style.fontFamily='"'+FF[o.value]+'",Tahoma,sans-serif';
  b.onclick=function(){save('font',o.value);close();};list.appendChild(b);});

var dk=D.createElement('div');dk.className='ux';
dk.innerHTML='<button type="button" class="uxb"></button>';
dk.firstChild.onclick=function(){var on=R.dataset.dark==='1';save('dark',on?0:1);};

pick.appendChild(col);pick.appendChild(fnt);pick.appendChild(dk);
[col,fnt].forEach(function(x){x.pnl=x.querySelector('.uxp');D.body.appendChild(x.pnl);});
function place(){[col,fnt].forEach(function(x){if(!x.classList.contains('open'))return;var r=x.firstChild.getBoundingClientRect(),p=x.pnl;
  p.style.top=(r.bottom+8)+'px';p.style.left=Math.max(8,Math.min(r.left,innerWidth-p.offsetWidth-8))+'px';});}
addEventListener('resize',place);addEventListener('scroll',place,true);

function close(){[col,fnt].forEach(function(x){x.classList.remove('open');x.pnl.classList.remove('open');x.firstChild.setAttribute('aria-expanded','false');});}
[col,fnt].forEach(function(x){x.firstChild.onclick=function(e){e.stopPropagation();var o=!x.classList.contains('open');close();if(o){x.classList.add('open');x.pnl.classList.add('open');x.firstChild.setAttribute('aria-expanded','true');place();}};
  x.pnl.onclick=function(e){e.stopPropagation();};});
D.addEventListener('click',close);
D.addEventListener('keydown',function(e){if(e.key==='Escape')close();});

function sync(u){
  u=u||get();var th=u.theme||'teal',f=u.font||'dubai',dark=u.dark==1;
  if(dark)R.dataset.dark='1';else delete R.dataset.dark;
  [].forEach.call(grid.children,function(b){b.setAttribute('aria-pressed',b.dataset.th===th);});
  [].forEach.call(list.children,function(b){b.setAttribute('aria-pressed',b.dataset.f===f);});
  var b=dk.firstChild;b.innerHTML=dark?ICON_SUN:ICON_MOON;b.title=dark?'الوضع النهاري':'الوضع الليلي';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',dark);
}
if(typeof uiShow==='function'){var orig=uiShow;window.uiShow=function(u){orig(u);sync(u);};}
sync();
})();

/* ── استيراد البيانات: أربع بطاقات (Excel، لصق، إضافة فصل، صور وPDF) بدل القائمة الطويلة ── */
(function(){
'use strict';
var D=document,drop=D.getElementById('drop');if(!drop)return;
var card=drop.closest('section');if(!card||card.querySelector('.uxImp'))return;
var dets=[].filter.call(card.children,function(e){return e.tagName==='DETAILS'&&!e.classList.contains('noor');});
if(dets.length<3)return;
dets[0].classList.add('dk','dk-paste');dets[1].classList.add('dk','dk-add');dets[2].classList.add('dk','dk-img');
var help=drop.parentNode===card?[].filter.call(card.children,function(e){return e.tagName==='P'&&e.classList.contains('muted');})[0]:null;
if(help)help.classList.add('dk-help');
var st=D.createElement('style');
st.textContent='.uxImp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:4px 0 16px}'+
'.uxImp button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;text-align:center;padding:18px 10px 16px;min-height:132px;border-radius:16px;background:var(--card,#fff);border:1.5px solid var(--line);box-shadow:var(--sh);transition:border-color .15s,background .15s,transform .15s}'+
'.uxImp button:hover{border-color:var(--hov);transform:translateY(-2px)}'+
'.uxImp button:focus-visible{outline:2px solid var(--pri);outline-offset:2px}'+
'.uxImp button[aria-pressed="true"]{border-color:var(--pri);background:var(--pri2);box-shadow:0 0 0 3px rgba(var(--rgbp),.12),var(--sh)}'+
'.uxImp i{font-style:normal;font-size:26px;line-height:1;width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--pri2);border:1px solid var(--line)}'+
'.uxImp button[aria-pressed="true"] i{background:var(--card,#fff);border-color:var(--pri3)}'+
'.uxImp b{font-size:15.5px;font-weight:800;color:var(--ink)}'+
'.uxImp button{position:relative}'+
'.uxImp .q{position:absolute;left:10px;bottom:10px;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:var(--mut);background:var(--card,#fff);border:1px solid var(--line);cursor:help}'+
'.uxImp .q:hover,.uxImp .q:focus-visible{color:#fff;background:var(--pri);border-color:var(--pri)}'+
'.uxImp .q::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);left:0;white-space:nowrap;background:var(--ink);color:var(--card,#fff);font-size:12px;font-weight:700;padding:5px 10px;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.2);opacity:0;visibility:hidden;transition:opacity .12s;pointer-events:none;z-index:5}'+
'.uxImp .q:hover::after,.uxImp .q:focus-visible::after,.uxImp .q.show::after{opacity:1;visibility:visible}'+
'@media(max-width:760px){.uxImp{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
'section[data-imp]>details.dk{display:none}'+
'section[data-imp]>details.dk>summary{display:none}'+
'section[data-imp="paste"]>details.dk-paste,section[data-imp="add"]>details.dk-add,section[data-imp="img"]>details.dk-img{display:block}'+
'section[data-imp="paste"]>#drop,section[data-imp="add"]>#drop,section[data-imp="paste"]>.dk-help,section[data-imp="add"]>.dk-help,section[data-imp="img"]>.dk-help{display:none!important}'+
'section[data-imp="img"]>details.dk-img{margin-top:12px}';
D.head.appendChild(st);
var T=[['xl','📊','من Excel أو ملف','xlsx · CSV · TXT · HTML'],['paste','📋','لصق جدول','نص أو جدول منسوخ'],['add','➕','إضافة فصل','بالأعداد دون أسماء'],['img','🖼️','صور و PDF','JPG · PNG · PDF']];
var row=D.createElement('div');row.className='uxImp noprint';row.setAttribute('role','group');row.setAttribute('aria-label','طريقة الاستيراد');
function sel(k){card.dataset.imp=k;
  [].forEach.call(row.children,function(b){b.setAttribute('aria-pressed',b.dataset.k===k);});
  dets.slice(0,3).forEach(function(d){d.open=d.classList.contains('dk-'+k);});}
T.forEach(function(t){var b=D.createElement('button');b.type='button';b.dataset.k=t[0];
  b.innerHTML='<i aria-hidden="true"></i><b></b><span class="q" role="img">؟</span>';b.children[0].textContent=t[1];b.children[1].textContent=t[2];
  var q=b.children[2];q.dataset.tip=t[3];q.setAttribute('aria-label',t[3]);b.setAttribute('aria-description',t[3]);
  q.onclick=function(e){e.stopPropagation();var on=!q.classList.contains('show');[].forEach.call(row.querySelectorAll('.q.show'),function(x){x.classList.remove('show');});if(on)q.classList.add('show');};
  b.onclick=function(){sel(t[0]);};row.appendChild(b);});
D.addEventListener('click',function(){[].forEach.call(row.querySelectorAll('.q.show'),function(x){x.classList.remove('show');});});
card.insertBefore(row,drop);
/* إذا فتح البرنامج أحد الأقسام بنفسه، تُختار بطاقته */
dets.slice(0,3).forEach(function(d){d.addEventListener('toggle',function(){if(d.open){var k=d.className.match(/dk-(\w+)/)[1];if(card.dataset.imp!==k)sel(k);}});});
sel('xl');
})();

/* ── الملخص العام: إخفاء بطاقة «عدد الصفوف» ── */
(function(){
var D=document;
var st=D.createElement('style');st.textContent='.uxHide{display:none!important}';D.head.appendChild(st);
function run(){var s=D.getElementById('summary');if(!s)return;
  [].forEach.call(s.querySelectorAll('.ic'),function(c){var t=c.querySelector('span');if(t&&t.textContent.trim()==='عدد الصفوف')c.classList.add('uxHide');});}
run();var s=D.getElementById('summary');if(s)new MutationObserver(run).observe(s,{childList:true,subtree:true});
})();

/* ── حساب الدخول: قائمة منسدلة واحدة (الاسم ← رموز الزملاء، الزملاء وآخر دخول، خروج) ── */
(function(){
'use strict';
var D=document;
var st=D.createElement('style');
st.textContent='header #whoBar.uxWho>:not(.uxWhoBtn){display:none!important}'+
'header #whoBar.uxWho{padding:0!important;background:none!important;border:0!important}'+
'.uxWhoBtn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 12px 0 10px;border-radius:30px;color:#fff;font-size:13.5px;font-weight:700;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.25);transition:background .15s}'+
'.uxWhoBtn:hover,.uxWhoBtn[aria-expanded="true"]{background:rgba(0,0,0,.3)}'+
'.uxWhoBtn:focus-visible{outline:2px solid var(--gold);outline-offset:2px}'+
'.uxWhoBtn .av{width:24px;height:24px;border-radius:50%;background:var(--gold,#dcae4a);color:#1d2433;display:flex;align-items:center;justify-content:center;font-size:13px}'+
'.uxWhoBtn .cv{font-size:10px;opacity:.8;transition:transform .15s}.uxWhoBtn[aria-expanded="true"] .cv{transform:rotate(180deg)}'+
'.uxWhoP{min-width:260px;padding:6px!important}'+
'.uxWhoP .hd{display:flex;align-items:center;gap:10px;padding:8px 10px 10px;border-bottom:1px solid var(--line);margin-bottom:4px}'+
'.uxWhoP .hd .av{width:34px;height:34px;border-radius:50%;background:var(--pri2);color:var(--pri);display:flex;align-items:center;justify-content:center;font-size:17px}'+
'.uxWhoP .hd b{display:block;font-size:14px;color:var(--ink)}.uxWhoP .hd small{font-size:12px;color:var(--mut)}'+
'.uxWhoP .it{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border-radius:9px;font-size:14px;font-weight:700;color:var(--ink)}'+
'.uxWhoP .it:hover,.uxWhoP .it:focus-visible{background:var(--pri2)}'+
'.uxWhoP .it.out{color:var(--bad)}'+
'.uxWhoP .sec{font-size:12px;color:var(--mut);font-weight:700;padding:10px 10px 4px;border-top:1px solid var(--line);margin-top:4px}'+
'.uxWhoP .ppl{max-height:220px;overflow:auto;padding:0 4px 4px}'+
'.uxWhoP .pp{display:flex;align-items:center;gap:8px;padding:6px;font-size:13px;color:var(--ink)}'+
'.uxWhoP .pp i{width:9px;height:9px;border-radius:50%;background:var(--line);flex:none}.uxWhoP .pp.on i{background:#22a06b;box-shadow:0 0 0 3px rgba(34,160,107,.18)}'+
'.uxWhoP .pp span{margin-inline-start:auto;font-size:11.5px;color:var(--mut);white-space:nowrap}'+
'.uxWhoP .none{font-size:12.5px;color:var(--mut);padding:6px 8px}'+
/* تغلب على تنسيق أزرار البرنامج العام */
'header #whoBar.uxWho button.uxWhoBtn{height:34px!important;min-height:0!important;padding:0 12px 0 10px!important;border-radius:30px!important;font-size:13.5px!important;color:#fff!important;background:rgba(0,0,0,.18)!important;border:1px solid rgba(255,255,255,.25)!important;box-shadow:none!important}'+
'header #whoBar.uxWho button.uxWhoBtn:hover,header #whoBar.uxWho button.uxWhoBtn[aria-expanded="true"]{background:rgba(0,0,0,.32)!important}'+
'.uxWhoP button.it{min-height:0!important;background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;color:var(--ink)!important;justify-content:flex-start!important;text-align:right!important}'+
'.uxWhoP button.it:hover,.uxWhoP button.it:focus-visible{background:var(--pri2)!important}'+
'.uxWhoP button.it.out{color:var(--bad)!important}';
D.head.appendChild(st);

function ago(t){if(!t)return'لم يدخل بعد';var m=Math.round((Date.now()-new Date(t).getTime())/60000);
  if(isNaN(m))return'—';if(m<2)return'الآن';if(m<60)return'منذ '+m+' دقيقة';var h=Math.round(m/60);if(h<24)return'منذ '+h+' ساعة';var d=Math.round(h/24);return'منذ '+d+' يوم';}
function esc(s){var e=D.createElement('span');e.textContent=s==null?'':s;return e.innerHTML;}

function build(bar){
  if(bar.classList.contains('uxWho'))return;
  var who=bar.querySelector('.who'),out=bar.querySelector('a[href*="logout"]'),codes=bar.querySelector('button[onclick*="openCodes"]');
  if(!who||!out)return;
  var name=who.textContent.replace(/·[\s\S]*$/,'').replace(/[👤\s]+/,' ').trim()||'المستخدم';
  var isMgr=!!codes;
  bar.classList.add('uxWho');
  var btn=D.createElement('button');btn.type='button';btn.className='uxWhoBtn';btn.setAttribute('aria-haspopup','true');btn.setAttribute('aria-expanded','false');
  btn.innerHTML='<span class="av" aria-hidden="true">👤</span><span class="nm"></span><span class="cv" aria-hidden="true">▼</span>';
  btn.querySelector('.nm').textContent=name;btn.title='حسابك';
  bar.appendChild(btn);
  var p=D.createElement('div');p.className='uxp uxWhoP';p.setAttribute('role','menu');
  p.innerHTML='<div class="hd"><span class="av" aria-hidden="true">👤</span><div><b></b><small>'+(isMgr?'مدير البرنامج':bar.dataset.role==='viewer'?'زائر: تصفح وطباعة':'زميل')+'</small></div></div>'+
    (isMgr?'<button type="button" class="it" data-a="codes" role="menuitem">🔑 رموز الزملاء</button>':'')+
    '<button type="button" class="it out" data-a="out" role="menuitem">↩ خروج</button>'+
    (isMgr?'<div class="sec">الزملاء وآخر دخول</div><div class="ppl"><div class="none">جارٍ التحميل…</div></div>':'');
  p.querySelector('.hd b').textContent=name;
  D.body.appendChild(p);
  function place(){var r=btn.getBoundingClientRect();p.style.top=(r.bottom+8)+'px';p.style.left=Math.max(8,Math.min(r.left,innerWidth-p.offsetWidth-8))+'px';}
  function close(){p.classList.remove('open');btn.setAttribute('aria-expanded','false');}
  function load(){var box=p.querySelector('.ppl');if(!box)return;
    fetch('/api/codes',{credentials:'same-origin'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){
      var c=(j.codes||[]).slice().sort(function(a,b){return new Date(b.last_used||0)-new Date(a.last_used||0);});
      box.innerHTML=c.length?c.map(function(x){var on=x.last_used&&(Date.now()-new Date(x.last_used).getTime())<15*60000;
        return '<div class="pp'+(on?' on':'')+'"><i title="'+(on?'دخل خلال آخر ربع ساعة':'غير نشط الآن')+'"></i><b>'+esc(x.name)+'</b><span>'+ago(x.last_used)+'</span></div>';}).join(''):'<div class="none">لا يوجد زملاء بعد.</div>';
    }).catch(function(){box.innerHTML='<div class="none">تعذّر تحميل قائمة الزملاء.</div>';});}
  btn.onclick=function(e){e.stopPropagation();if(p.classList.contains('open')){close();return;}
    D.querySelectorAll('.uxp.open').forEach(function(x){x.classList.remove('open');});
    p.classList.add('open');btn.setAttribute('aria-expanded','true');place();load();};
  p.onclick=function(e){e.stopPropagation();var b=e.target.closest('[data-a]');if(!b)return;close();
    if(b.dataset.a==='codes')codes.click();else if(b.dataset.a==='out')location.href=out.href;};
  D.addEventListener('click',close);D.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  addEventListener('resize',function(){if(p.classList.contains('open'))place();});addEventListener('scroll',function(){if(p.classList.contains('open'))place();},true);
}
function tryBuild(){var b=D.getElementById('whoBar');if(b)build(b);}
tryBuild();
var bar=D.getElementById('whoBar');if(bar)new MutationObserver(tryBuild).observe(bar,{childList:true,subtree:true});
else new MutationObserver(function(m,o){if(D.getElementById('whoBar')){o.disconnect();tryBuild();new MutationObserver(tryBuild).observe(D.getElementById('whoBar'),{childList:true,subtree:true});}}).observe(D.body,{childList:true,subtree:true});
})();
