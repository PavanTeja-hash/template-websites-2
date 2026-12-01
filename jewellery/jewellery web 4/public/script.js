(function(){
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches,WA='919825254870';
var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
var set=function(s,t){var e=$(s);if(e)e.textContent=t};

/* GOLD RATES: update these every morning, together with RATE_DATE.
   The same numbers are written into index.html for visitors without JavaScript. */
var RATE_DATE='1 Dec 2026';
var RATE={24:7840,22:7190,20:6530,18:5880,14:4580},SILVER=96;
set('#r24',inr(RATE[24])+'/g');set('#r22',inr(RATE[22])+'/g');set('#r18',inr(RATE[18])+'/g');set('#rsl',inr(SILVER)+'/g');set('#rdt',RATE_DATE);

/* today's row in the hours table (IST) */
function ist(){var n=new Date(),u=n.getTime()+n.getTimezoneOffset()*6e4;return new Date(u+5.5*36e5)}
var now=ist(),td=$('#hrs [data-d="'+now.getDay()+'"]');if(td)td.classList.add('td');

/* reveals */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* mobile nav: Esc closes and focus returns to the button */
var mn=$('#mnav'),bg=$('#burg');
function menu(on){if(!mn||!bg)return;mn.classList.toggle('on',on);bg.setAttribute('aria-expanded',on);bg.setAttribute('aria-label',on?'Close menu':'Open menu');document.body.style.overflow=on?'hidden':''}
if(mn&&bg){
bg.addEventListener('click',function(){menu(!mn.classList.contains('on'))});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){menu(false);bg.focus()}});
}

/* cursor: magnetic buttons + gentle tilt on collection tiles */
if(hover&&!reduce){
$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18)+'px '+((e.clientY-r.top-r.height/2)*.25)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});
$$('.cc').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateY('+(x*6)+'deg) rotateX('+(-y*6)+'deg)'});c.addEventListener('mouseleave',function(){c.style.transform=''})})}

/* price calculator: gold value + making charge + 3% GST */
$$('.tb button').forEach(function(b){b.addEventListener('click',function(){$$('.tb button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$('#p-buy').hidden=b.dataset.p!=='buy';$('#p-old').hidden=b.dataset.p!=='old'})});
function buy(){var p=+$('#bp').value,w=Math.max(0,+$('#bw').value||0),m=+$('#bm').value,g=RATE[p]*w,mc=g*m/100,gst=(g+mc)*.03;set('#bml',m+'%');$('#bm').setAttribute('aria-valuetext',m+' percent');set('#bg',inr(g));set('#bmc',inr(mc));set('#bgst',inr(gst));set('#btot',inr(g+mc+gst))}
if($('#bp')){$('#bp').addEventListener('change',buy);$('#bw').addEventListener('input',buy);$('#bm').addEventListener('input',buy);buy()}
function old(){var p=+$('#op').value,w=Math.max(0,+$('#ow').value||0),dd=+$('#ob').value,v=RATE[p]*w,d=v*dd/100;set('#or',inr(RATE[p])+'/g');set('#od',inr(d));set('#otot',inr(v-d))}
if($('#op')){$('#op').addEventListener('change',old);$('#ob').addEventListener('change',old);$('#ow').addEventListener('input',old);old()}

/* notes box: each tool keeps its own line, so nothing the visitor typed is lost */
function noteLine(key,text){var f=$('#fnote');if(!f)return;var lines=f.value.split(' | ').filter(function(l){return l&&l.indexOf(key)!==0});if(text)lines.push(text);f.value=lines.join(' | ')}

/* savings scheme */
function sch(){var a=+$('#sa').value;set('#sal',inr(a));$('#sa').setAttribute('aria-valuetext',inr(a)+' a month');set('#sp',inr(a*10));set('#sb',inr(a));set('#st',inr(a*11));return a}
if($('#sa')){$('#sa').addEventListener('input',sch);sch()}
var sgo=$('#sgo');if(sgo)sgo.addEventListener('click',function(){$('#fi').value='Savings scheme';noteLine('Suvarna 11:','Suvarna 11: '+inr(sch())+' per month')});
var bgo=$('#bgo');if(bgo)bgo.addEventListener('click',function(){$('#fi').value='Bridal jewellery'});

/* booking form: opens WhatsApp with a pre-filled message, nothing is stored */
var fm=$('#fm');
if(fm){
var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)},today=iso(ist());
$('#fd').min=today;
var bad=function(el,msg){$$('#fm [aria-invalid]').forEach(function(x){x.removeAttribute('aria-invalid')});$('#err').textContent=msg;if(el){el.setAttribute('aria-invalid','true');el.focus()}};
fm.addEventListener('submit',function(e){e.preventDefault();
var n=$('#fn').value.trim(),p=$('#fp').value.replace(/\D/g,''),d=$('#fd').value,note=$('#fnote').value.trim();
if(p.length===12&&p.indexOf('91')===0)p=p.slice(2);else if(p.length===11&&p.charAt(0)==='0')p=p.slice(1);
if(n.length<2)return bad($('#fn'),'Please enter your name.');
if(!/^[6-9]\d{9}$/.test(p))return bad($('#fp'),'Please enter a valid 10-digit mobile number.');
if(d&&d<today)return bad($('#fd'),'Please choose today or a later date.');
bad(null,'');
window.open('https://wa.me/'+WA+'?text='+encodeURIComponent('Hello Rajvi Jewellers, I would like to visit the showroom.\nName: '+n+'\nMobile: '+p+'\nFor: '+$('#fi').value+'\nDate: '+(d||'flexible')+(note?'\nNotes: '+note:'')),'_blank','noopener');
});
}
})();
