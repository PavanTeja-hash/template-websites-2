(function(){
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches;
var WA='919845251630';

var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* reveals */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* mobile nav */
var mn=$('#mnav'),bg=$('#burg');
if(mn&&bg){
  var setNav=function(open,refocus){mn.classList.toggle('on',open);bg.setAttribute('aria-expanded',open);bg.setAttribute('aria-label',open?'Close menu':'Open menu');document.body.style.overflow=open?'hidden':'';if(open){var f=mn.querySelector('a');if(f)f.focus()}else if(refocus)bg.focus()};
  bg.addEventListener('click',function(){setNav(!mn.classList.contains('on'))});
  mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on'))setNav(false,true)});
  addEventListener('resize',function(){if(innerWidth>860&&mn.classList.contains('on'))setNav(false)});
}

/* magnetic buttons (subtle) */
if(hover&&!reduce)$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.15)+'px '+((e.clientY-r.top-r.height/2)*.22)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});

/* banner slider: pauses on hover/focus and with the pause button; hidden slides are inert */
var bn=$('.bn'),sls=$$('.bn .sl'),dts=$$('#dots button[data-i]'),pz=$('#pz'),si=0,stt,paused=reduce,held=false;
function sched(){clearTimeout(stt);if(!paused&&!held&&sls.length>1)stt=setTimeout(function(){go((si+1)%sls.length)},6000)}
function go(i){si=i;sls.forEach(function(x,k){var on=k===i;x.classList.toggle('on',on);x.setAttribute('aria-hidden',!on);if('inert' in x)x.inert=!on});dts.forEach(function(x,k){x.classList.toggle('on',k===i);x.setAttribute('aria-current',k===i?'true':'false')});sched()}
if(sls.length){
  dts.forEach(function(d,k){d.addEventListener('click',function(){go(k)})});
  if(pz){var setP=function(p){paused=p;pz.setAttribute('aria-label',p?'Play slideshow':'Pause slideshow');pz.innerHTML=p?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';sched()};pz.addEventListener('click',function(){setP(!paused)});setP(paused)}
  bn.addEventListener('mouseenter',function(){held=true;sched()});bn.addEventListener('mouseleave',function(){held=false;sched()});
  bn.addEventListener('focusin',function(){held=true;sched()});bn.addEventListener('focusout',function(){held=false;sched()});
  go(0);
}

/* programme filter */
var tabs=$$('#ptabs button');
tabs.forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f;tabs.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$$('#pgrid .pc').forEach(function(c){c.hidden=!(f==='all'||c.dataset.l===f)})})});

/* eligibility guide (simplified, indicative). m = minimum %, rel = relaxation for reserved categories, e = needs English */
var P=[{n:'B.Sc Nursing',s:['pcb','pcmb'],m:45,e:1},{n:'GNM',s:['pcb','pcmb','pcm','com','arts'],m:40,e:1,any:1},{n:'Bachelor of Physiotherapy',s:['pcb','pcmb'],m:50},{n:'B.Sc Medical Lab Technology',s:['pcb','pcmb'],m:45},{n:'B.Sc Radiology & Imaging',s:['pcb','pcmb'],m:45},{n:'B.Pharm',s:['pcb','pcmb','pcm'],m:45},{n:'D.Pharm',s:['pcb','pcmb','pcm'],m:40}];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var box=$('#er');
function elig(){var s=$('#es').value,p=Math.max(0,Math.min(100,+$('#ep').value||0)),en=$('#eeng').value==='1',rel=+$('#ecat').value,gr=$('#eg').value==='1';box.textContent='';
var list=P.slice();if(gr)list.unshift({n:'M.Sc Nursing',pg:1});
list.forEach(function(x){var need=Math.max(0,(x.m||0)-rel),ok,why,subj=x.any?'Class 12':'the science subjects';
if(x.pg){ok=true;why='Needs B.Sc Nursing with 55% and registration as a nurse'}
else if(x.s.indexOf(s)<0){ok=false;why='Needs '+(x.s.indexOf('pcm')>=0?'PCB or PCM':'PCB')+' in Class 12'}
else if(x.e&&!en){ok=false;why='Needs English as a subject'}
else if(p<need){ok=false;why='Needs at least '+need+'% in '+subj}
else{ok=true;why=(x.any?'Any stream with English, ':'')+'minimum '+need+'% in '+subj;why=why.charAt(0).toUpperCase()+why.slice(1)}
var r=el('div','eo'),d=el('div');d.appendChild(el('b',null,x.n));d.appendChild(el('small',null,why));r.appendChild(d);r.appendChild(el('span','st '+(ok?'ok':'no'),ok?'Eligible':'Not eligible'));box.appendChild(r)})}
if(box){['#es','#eeng','#ecat','#eg'].forEach(function(id){$(id).addEventListener('change',elig)});$('#ep').addEventListener('input',elig);elig()}

/* document / disclosure links: prefill the enquiry question (no duplicates) */
var fq=$('#fq');
$$('[data-doc]').forEach(function(a){a.addEventListener('click',function(){if(!fq)return;var req='Please send the '+a.dataset.doc+'.',v=fq.value.trim();if(v.indexOf(req)<0)fq.value=v?v+' '+req:req})});

/* enquiry form -> WhatsApp */
var fm=$('#fm');
if(fm){
  var er=$('#err');
  var bad=function(id,msg){$$('#fm [aria-invalid]').forEach(function(x){x.removeAttribute('aria-invalid')});var f=id&&$(id);if(f){f.setAttribute('aria-invalid','true');f.focus()}er.textContent=msg};
  fm.addEventListener('submit',function(e){e.preventDefault();
    var n=$('#fn').value.trim(),p=$('#fp').value.replace(/\D/g,''),m=$('#fm12').value.trim();
    if(p.length===12&&p.indexOf('91')===0)p=p.slice(2);else if(p.length===11&&p.charAt(0)==='0')p=p.slice(1);
    if(n.length<2)return bad('#fn','Please enter the student\'s name.');
    if(!/^[6-9]\d{9}$/.test(p))return bad('#fp','Please enter a valid 10-digit Indian mobile number.');
    if(m&&(isNaN(+m)||+m<0||+m>100))return bad('#fm12','Class 12 percentage should be between 0 and 100.');
    bad(null,'');
    var c=$('#fcity').value.trim(),q=fq.value.trim();
    var t='Hello, I would like admission details for 2026-27.\nStudent: '+n+'\nMobile: '+p+'\nProgramme: '+$('#fprog').value+(m?'\nClass 12: '+m+'%':'')+(c?'\nCity: '+c:'')+'\nHostel: '+$('#fh').value+(q?'\nQuestion: '+q:'');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener');
  });
}
})();
