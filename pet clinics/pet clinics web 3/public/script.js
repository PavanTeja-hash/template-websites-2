(function(){
'use strict';
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches;
var WA='919893047215';
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};

var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* open / closed, in India time. Mon closed, Tue-Fri 10 am-7 pm, Sat 9 am-7 pm, Sun 9 am-5 pm */
function ist(){var n=new Date(),u=n.getTime()+n.getTimezoneOffset()*6e4;return new Date(u+5.5*36e5)}
var now=ist(),d=now.getDay(),m=now.getHours()*60+now.getMinutes(),o=(d===6||d===0)?540:600,c=d===0?1020:1140,op=d!==1&&m>=o&&m<c;
var st=$('#st'),stt=$('#stt');if(st&&stt){st.classList.toggle('cl',!op);stt.textContent=op?'Open now':'Closed now'}
var td=$('#hrs [data-d="'+d+'"]');if(td){td.classList.add('td');td.setAttribute('aria-current','date')}

/* reveals */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* mobile nav */
var mn=$('#mnav'),bg=$('#burg');
if(mn&&bg){
  var setNav=function(open,refocus){mn.classList.toggle('on',open);bg.setAttribute('aria-expanded',open?'true':'false');bg.setAttribute('aria-label',open?'Close menu':'Open menu');document.body.style.overflow=open?'hidden':'';if(open){var f=mn.querySelector('a');if(f)f.focus()}else if(refocus)bg.focus()};
  bg.addEventListener('click',function(){setNav(!mn.classList.contains('on'),true)});
  $$('#mnav a').forEach(function(a){a.addEventListener('click',function(){setNav(false,false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on'))setNav(false,true)});
  addEventListener('resize',function(){if(innerWidth>860&&mn.classList.contains('on'))setNav(false,false)});
}

/* magnetic buttons (subtle) */
if(hover&&!reduce)$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.15)+'px '+((e.clientY-r.top-r.height/2)*.22)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});

/* price check. Dog rows: bath & tidy, full groom, spa day. Columns: toy, small, medium, large, giant (short coat).
   Keep the "From" prices on the menu cards (small dog, short coat) and the hard-coded default in index.html in sync. */
var box=$('#box');
if(box){
  var S={p:0,s:1,c:0,g:1,w:0};
  var DOG=[[699,899,1199,1499,1899],[1199,1499,1899,2399,2999],[1799,2199,2699,3299,3999]],COAT=[1,1.15,1.3],TIME=[[45,60,75,90,120],[90,120,150,180,210],[120,150,180,210,240]];
  var CAT=[1299,1299,1799],CATT=[75,90,120],VAN=400,GN=['Bath & tidy','Full groom','Spa day'];
  var dur=function(mn){if(mn<60)return 'About '+mn+' minutes';var h=Math.round(mn/30)/2;return 'About '+(h%1?h.toFixed(1):h)+' hour'+(h>1?'s':'')};
  var calc=function(){var p,t;if(S.p===1){p=CAT[S.g]*(S.c===2?1.2:1);t=CATT[S.g]}else{p=DOG[S.g][S.s]*COAT[S.c];t=TIME[S.g][S.s]+(S.c?15:0)}p=Math.round(p/50)*50-1+(S.w?VAN:0);$('#pp').textContent=inr(p);$('#pt').textContent=dur(t);$('#qsz').hidden=S.p===1;return p};
  $$('#box .seg').forEach(function(g){var k=g.getAttribute('data-k');g.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){S[k]=+b.getAttribute('data-v');g.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false')});calc()})})});calc();
  var pgo=$('#pgo'),fg=$('#fg'),fw=$('#fw');
  if(pgo&&fg&&fw)pgo.addEventListener('click',function(){fg.value=S.p===1?'Cat groom':GN[S.g];fw.selectedIndex=S.w;vanNote()});
}

/* booking form: validates, then opens WhatsApp with a pre-filled message. Nothing is stored. */
var fm=$('#fm'),fwSel=$('#fw'),fa=$('#fa'),fal=$('#fal');
function vanNote(){if(!fwSel||!fa||!fal)return;var v=fwSel.selectedIndex===1;fal.textContent=v?'Address for the van':'Area or address for the van (optional)';fa.required=v}
if(fwSel)fwSel.addEventListener('change',vanNote);vanNote();
if(fm){
  var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};
  var fd=$('#fd'),er=$('#err');fd.min=iso(now);
  var bad=function(el,msg){$$('#fm .inp').forEach(function(i){i.removeAttribute('aria-invalid')});er.textContent=msg;if(el){el.setAttribute('aria-invalid','true');el.focus()}};
  fm.addEventListener('submit',function(e){e.preventDefault();var n=$('#fn').value.trim(),p=$('#fp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),dt=fd.value,van=fwSel.selectedIndex===1,ad=fa.value.trim();
    if(n.length<2)return bad($('#fn'),'Please enter your name.');
    if(!/^[6-9]\d{9}$/.test(p))return bad($('#fp'),'Please enter a valid 10-digit mobile number.');
    if(!dt||dt<iso(now))return bad(fd,'Please choose today or a later date.');
    if(new Date(dt+'T12:00:00').getDay()===1)return bad(fd,'We are closed on Mondays. Please pick another day.');
    if(van&&ad.length<4)return bad(fa,'Please enter your area or address so the van can find you.');
    bad(null,'');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent('Hello Mudpaws, I would like to book a groom.\nName: '+n+'\nMobile: '+p+'\nPet: '+($('#fpet').value.trim()||'not given')+'\nGroom: '+$('#fg').value+'\nDate: '+dt+'\nWhere: '+fwSel.value+(ad?'\nArea: '+ad:'')),'_blank','noopener')});
}
})();
