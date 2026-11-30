(function(){
/* Placeholder WhatsApp number: change it here and in the HTML (see README). */
var WA='919811047215';
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
var money=function(n){return n>=1e7?'₹'+(n/1e7).toFixed(2)+' Cr':'₹'+(n/1e5).toFixed(n<1e6?2:1)+' L'};
var CK='<svg viewBox="0 0 24 24" class="ic" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
$$('.yr').forEach(function(e){e.textContent=new Date().getFullYear()});
function anim(from,to,ms,fn){if(reduce){fn(to);return}var t0=null;(function s(t){if(!t0)t0=t;var p=Math.min((t-t0)/ms,1);fn(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(performance.now())}

/* menu + nav border */
var mn=$('#mnav'),bg=$('#burg');
function menu(o){mn.classList.toggle('on',o);bg.setAttribute('aria-expanded',o?'true':'false');bg.setAttribute('aria-label',o?'Close menu':'Open menu')}
if(bg){bg.addEventListener('click',function(){menu(!mn.classList.contains('on'))});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){menu(false);bg.focus()}})}
var nav=$('#nav'),par=$$('[data-par]'),tk=false;
function onScroll(){nav.classList.toggle('scd',scrollY>10);if(!reduce)par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translateY('+(p*-(+el.dataset.par))+'px)'});tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* everything below exists only on the home page */
if(!$('#panel'))return;

/* hero sample dashboard (illustrative numbers) */
anim(0,412,1800,function(v){$('#k1').textContent=Math.round(v)});anim(0,98.4,1800,function(v){$('#k2').textContent=v.toFixed(1)+'%'});anim(0,1286,1800,function(v){$('#k3').textContent=Math.round(v).toLocaleString('en-IN')});anim(0,7,1800,function(v){$('#k4').textContent=Math.round(v)});
var bars=$$('#bars i'),H=[42,55,48,63,70,58,76,82,74,90];setTimeout(function(){bars.forEach(function(b,i){b.style.height=H[i]+'%'})},300);
var T=['Washroom audit · Tower B L3 · 10:42','Spill cleared · Cafeteria · 10:44','Pest check · Kitchen store · 10:47','Glass cleaning · Lobby · 10:51','Reliever deployed · Gate 2 · 10:55','Pantry reset · Conf room 6 · 10:58'],ti=0,tick=$('#tick');
tick.innerHTML=T.map(function(t){return '<div>'+CK+'<span>'+t+'</span></div>'}).join('');
if(!reduce)setInterval(function(){if(document.hidden)return;ti=(ti+1)%T.length;tick.querySelectorAll('div').forEach(function(d){d.style.transform='translateY('+(-22*ti)+'px)'});var k=$('#k3');k.textContent=(+k.textContent.replace(/,/g,'')+1).toLocaleString('en-IN');bars.forEach(function(b){b.style.height=(40+Math.random()*55)+'%'})},2600);

/* reveal + counters */
function count(b){var to=+b.dataset.c,s=b.dataset.s||'';anim(0,to,1500,function(v){b.textContent=Math.round(v)+s})}
var mb=$$('#mbars i'),MB=[52,61,58,72,80,91];
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');Array.prototype.forEach.call(e.target.querySelectorAll('[data-c]'),count);if(e.target.querySelector('#mbars'))mb.forEach(function(b,i){b.style.height=MB[i]+'%'});io.unobserve(e.target)})},{threshold:0,rootMargin:'0px 0px -12% 0px'});$$('.rv,#mob').forEach(function(e){io.observe(e)})}
else{$$('.rv,#mob').forEach(function(e){e.classList.add('in')});mb.forEach(function(b,i){b.style.height=MB[i]+'%'})}
var fc=$$('#faces span'),fi=2;if(!reduce)setInterval(function(){fi=fi===3?2:3;fc.forEach(function(f,i){f.classList.toggle('on',i===fi)})},1800);

/* service tabs */
var SV=[
{t:'Office & common-area housekeeping',d:'Trained, uniformed teams on fixed shifts with a supervisor on every floor cluster. Washrooms checked every hour and logged by QR.',img:'housekeeping',alt:'Staff member in uniform mopping the floor of an office records room',sla:'30 min',sl:'Spill and washroom response',p:'₹19,500',u:'per staff per month, statutory costs included',li:['Hourly washroom checks','Desk and pantry upkeep','Floor scrubbing and buffing','Night deep cleaning','Garbage segregation','Supervisor per floor cluster']},
{t:'Facade & high-rise glass',d:'Rope-access and gondola teams for glass facades, ACP cladding and skylights on high-rise buildings.',img:'facade',alt:'Two rope-access workers cleaning the glass facade of a tall building',sla:'Quarterly',sl:'Standard cleaning cycle',p:'₹3.5',u:'per sq ft of facade per cleaning',li:['Rope access and gondola','Hard-water stain removal','ACP and cladding wash','Skylight cleaning','Method statement and permits','Work-at-height insurance']},
{t:'Hygiene, sanitisation & pest control',d:'Pest control and fogging programmes for kitchens, stores and common areas, with odourless gel and herbal options.',img:'pest',alt:'Worker in a helmet and respirator spraying with a backpack sprayer outside a building',sla:'4 hrs',sl:'Emergency pest response',p:'₹1.2',u:'per sq ft per year for a commercial AMC',li:['Cockroach and rodent control','Termite treatment','Mosquito fogging','Washroom sanitisation','Water tank cleaning','Pest audit reports']},
{t:'Healthcare & clinical cleaning',d:'Infection-control cleaning for hospitals, diagnostic labs and clinics, following NABH guidelines with documented checklists.',img:'healthcare',alt:'Gloved hands in protective clothing wiping a surface with disinfectant spray',sla:'15 min',sl:'Ward spill response',p:'₹22,000',u:'per staff per month, clinical-trained',li:['Colour-coded mop systems','OT and ICU terminal cleaning','Biomedical waste segregation','Hospital-grade disinfectants','Daily infection-control log','NABH audit support']},
{t:'Security & front office',d:'Licensed security guards, reception and mailroom staff with visitor management and CCTV monitoring.',img:'security',alt:'Security guard in uniform standing at a building entrance',sla:'24x7',sl:'Control-room monitoring',p:'₹22,000',u:'per guard per month, 12-hour shift',li:['PSARA-licensed guards','Visitor management','CCTV monitoring','Reception and mailroom','Night patrol logs','Fire-safety trained']},
{t:'Hospitality housekeeping',d:'Room attendants and public-area teams for hotels and serviced apartments, trained on brand standards and linen control.',img:'hospitality',alt:'Two housekeepers in uniform making a hotel bed with fresh linen',sla:'25 min',sl:'Room turnaround',p:'₹20,500',u:'per attendant per month',li:['Room attendants','Public-area cleaning','Linen and minibar control','Turndown service','Occupancy-linked staffing','Brand-standard training']}];
SV.forEach(function(s){var i=new Image();i.src='images/svc-'+s.img+'.jpg'});
var panel=$('#panel'),cur=0,tabs=$$('#tabs [role=tab]');
function setSv(i,animate){var s=SV[i];cur=i;var go=function(){$('#pt').textContent=s.t;$('#pd').textContent=s.d;$('#psla').textContent=s.sla;$('#pslal').textContent=s.sl;$('#pp').textContent=s.p;$('#pu').textContent=' '+s.u;var im=$('#pimg');im.src='images/svc-'+s.img+'.jpg';im.alt=s.alt;$('#pl').innerHTML=s.li.map(function(x){return '<li>'+CK+x+'</li>'}).join('');panel.setAttribute('aria-labelledby',tabs[i].id)};
if(reduce||!animate){go();return}panel.classList.add('sw');setTimeout(function(){go();panel.classList.remove('sw')},300)}
function pick(i,focus){tabs.forEach(function(x,j){var on=j===i;x.classList.toggle('on',on);x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1});if(focus)tabs[i].focus();setSv(i,true)}
tabs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;if(n!==null){e.preventDefault();pick(n,true)}})});
setSv(0,false);
$('#quote').addEventListener('click',function(){$('#fs').value=SV[cur].t});

/* industry accordion */
var acs=$$('.ac');
function openAc(a){acs.forEach(function(x){var on=x===a;x.classList.toggle('on',on);x.querySelector('.acb').setAttribute('aria-expanded',on?'true':'false')})}
acs.forEach(function(a){a.addEventListener('click',function(){openAc(a)});a.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover)').matches)openAc(a)})});

/* cost estimator */
var st={type:8000,shift:1,sec:0},ar=$('#ar'),shown=0,lastN=0;
var PERSON='<svg viewBox="0 0 24 24" class="ic" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></svg>';
$$('.seg').forEach(function(g){g.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){g.querySelectorAll('button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false')});st[g.dataset.g]=+b.dataset.v;calc()})})});
ar.addEventListener('input',calc);
function calc(){var a=+ar.value,hk=Math.max(1,Math.ceil(a/st.type))*st.shift,sup=Math.max(1,Math.ceil(hk/10)),sec=st.sec*st.shift,cons=a*1.2,cost=(hk*19500+sup*28000+sec*22000+cons)*1.08;
$('#arv').textContent=a.toLocaleString('en-IN')+' sq ft';$('#d1').textContent=hk;$('#d2').textContent=sup;$('#d3').textContent=sec;$('#d4').textContent=inr(cons);
var from=shown;shown=cost;anim(from,cost,600,function(v){$('#tot').textContent=money(v)});
var total=hk+sup+sec,n=Math.min(total,60),team=$('#team');if(n!==lastN){var h='';for(var i=0;i<n;i++)h+='<i class="'+(i<sup?'sup':'')+'">'+PERSON+'</i>';team.innerHTML=h;Array.prototype.forEach.call(team.children,function(c,i){c.style.animationDelay=(i*.015)+'s'});lastN=n}
$('#tsm').textContent=(total>60?total+' people · ':'')+'Indicative. Includes PF, ESI, bonus, uniforms, consumables and an 8% management fee. GST extra.'}
calc();
$('#ebtn').addEventListener('click',function(){$('#fa').value=(+ar.value).toLocaleString('en-IN');$('#fm').value='Estimator: '+$('#d1').textContent+' housekeeping staff, '+$('#d2').textContent+' supervisors, '+$('#d3').textContent+' guards, about '+$('#tot').textContent+' a month.'});

/* site-survey form -> WhatsApp */
$('#rf').addEventListener('submit',function(e){e.preventDefault();var ok=true,ph=$('#fp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
[['fn',$('#fn').value.trim().length>1],['fo',$('#fo').value.trim().length>1],['fp',/^[6-9]\d{9}$/.test(ph)]].forEach(function(c){var el=$('#'+c[0]);el.parentNode.classList.toggle('err',!c[1]);el.setAttribute('aria-invalid',c[1]?'false':'true');if(!c[1]&&ok){el.focus();ok=false}});if(!ok)return;
var v=function(id){return $('#'+id).value.trim()};
var m='Site survey request\nName: '+v('fn')+'\nCompany: '+v('fo')+'\nMobile: '+ph+(v('fl')?'\nLocation: '+v('fl'):'')+'\nBuilding: '+v('ft')+(v('fa')?'\nArea: '+v('fa')+' sq ft':'')+(v('fs')?'\nServices: '+v('fs'):'')+(v('fm')?'\nNotes: '+v('fm'):'');
var url='https://wa.me/'+WA+'?text='+encodeURIComponent(m),w=window.open(url,'_blank');if(w)w.opener=null;else location.href=url});
$$('#fn,#fo,#fp').forEach(function(i){i.addEventListener('input',function(){i.parentNode.classList.remove('err');i.removeAttribute('aria-invalid')})});
})();
