(function(){
'use strict';
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches;
var WA='919822071546';
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
var openWA=function(msg){window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener')};

var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* reveals */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* mobile nav */
var mn=$('#mnav'),bg=$('#burg');
if(mn&&bg){
  var setNav=function(open,refocus){mn.classList.toggle('on',open);bg.setAttribute('aria-expanded',open?'true':'false');bg.setAttribute('aria-label',open?'Close menu':'Open menu');document.body.style.overflow=open?'hidden':'';if(open){var f=mn.querySelector('a');if(f)f.focus()}else if(refocus)bg.focus()};
  bg.addEventListener('click',function(){setNav(!mn.classList.contains('on'),true)});
  mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false,false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on'))setNav(false,true)});
  matchMedia('(min-width:861px)').addEventListener('change',function(m){if(m.matches)setNav(false,false)});
}

/* magnetic buttons (subtle) */
if(hover&&!reduce)$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.15)+'px '+((e.clientY-r.top-r.height/2)*.22)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});

/* quick estimate */
var qc=$('#qc');
if(qc){
  var drv=0,qv=$('#qv'),qd=$('#qd'),qn=$('#qn');
  var est=function(){var base=+qv.value,t=+qd.value,n=Math.max(1,Math.min(200,parseInt(qn.value,10)||1)),disc=n>=20?.92:n>=10?.95:n>=5?.97:1,per=Math.round((base*t*disc+(drv?28000:0))/500)*500;$('#qp').textContent=inr(per);$('#qtot').textContent=inr(per*n)+' for '+n+' truck'+(n>1?'s':'');return {per:per,n:n}};
  $$('#qt button').forEach(function(b){b.addEventListener('click',function(){drv=+b.dataset.v;$$('#qt button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false')});est()})});
  qv.addEventListener('change',est);qd.addEventListener('change',est);qn.addEventListener('input',est);
  qn.addEventListener('blur',function(){qn.value=est().n});
  est();
  qc.addEventListener('submit',function(e){e.preventDefault();var r=est();openWA('Hello Haulmark, I would like a lease quote.\nVehicle: '+qv.selectedOptions[0].text+'\nLease: '+(drv?'With driver':'Vehicle only')+'\nTerm: '+qd.selectedOptions[0].text+'\nTrucks: '+r.n+'\nEstimate seen: '+inr(r.per)+' per truck per month')});
}

/* quote form */
var fm=$('#fm');
if(fm){
  var er=$('#err');
  var fail=function(id,msg){er.className='err';er.textContent=msg;$$('#fm .inp').forEach(function(i){i.removeAttribute('aria-invalid')});var el=$(id);el.setAttribute('aria-invalid','true');el.focus()};
  fm.addEventListener('submit',function(e){e.preventDefault();
    var c=$('#fc').value.trim(),n=$('#fn').value.trim(),p=$('#fp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),q=parseInt($('#fq').value,10),r=$('#fr').value.trim();
    if(c.length<2)return fail('#fc','Please enter your company name.');
    if(n.length<2)return fail('#fn','Please enter your name.');
    if(!/^[6-9]\d{9}$/.test(p))return fail('#fp','Please enter a valid 10-digit mobile number.');
    if(!(q>=1&&q<=500))return fail('#fq','Please enter how many trucks you need (1 to 500).');
    er.textContent='';$$('#fm .inp').forEach(function(i){i.removeAttribute('aria-invalid')});
    openWA('Hello Haulmark, please send a lease quote.\nCompany: '+c+'\nName: '+n+'\nMobile: '+p+'\nVehicle: '+$('#fv').value+'\nTrucks: '+q+'\nLease type: '+$('#fl').value+(r?'\nRoutes: '+r:''));
    er.className='err ok';er.textContent='WhatsApp should open in a new tab. If it did not, call +91 712 206 4390.';
  });
}
})();
