(function(){
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches,WA='919810489270';
var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
var set=function(s,t){var e=$(s);if(e)e.textContent=t};

/* reveals */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* nav background on scroll + hero parallax */
var nav=$('#nav'),hi=$('#himg');
function onScroll(){var y=scrollY;if(nav)nav.classList.toggle('sc',y>60);if(hi&&!reduce&&y<innerHeight)hi.style.transform='translateY('+(y*.25)+'px) scale(1.06)'}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* mobile nav: Esc closes and focus returns to the button */
var mn=$('#mnav'),bg=$('#burg');
function menu(on){if(!mn||!bg)return;mn.classList.toggle('on',on);bg.setAttribute('aria-expanded',on);bg.setAttribute('aria-label',on?'Close menu':'Open menu');document.body.style.overflow=on?'hidden':''}
if(mn&&bg){
bg.addEventListener('click',function(){menu(!mn.classList.contains('on'))});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){menu(false);bg.focus()}});
}

/* cursor: magnetic buttons, tilt on destination cards */
if(hover&&!reduce){
$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18)+'px '+((e.clientY-r.top-r.height/2)*.25)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});
$$('.dc').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(1000px) rotateY('+(x*5)+'deg) rotateX('+(-y*5)+'deg)'});c.addEventListener('mouseleave',function(){c.style.transform=''})})}

/* TRIP BUILDER PRICES (per couple, from Delhi). Edit them here.
   fl = return economy flights for two. night = one night for two in a boutique 4-star stay, with the inclusions listed.
   The "from" prices on the destination cards are fl + night x the card's nights, at Boutique 4-star:
   Maldives 50,000 + 5 x 47,000 = 2,85,000 and so on. Change the cards in index.html if you change these. */
var D=[{n:'Maldives',in:'the Maldives',img:'maldives',alt:'Overwater villas on a jetty above a turquoise lagoon',best:'Nov to Apr',fl:50000,night:47000,inc:['Return flights from Delhi','Seaplane or speedboat transfers','Water villa with breakfast and dinner','Sunset cruise']},
{n:'Bali',in:'Bali',img:'bali',alt:'Terraced rice fields in Bali seen from above',best:'Apr to Oct',fl:60000,night:17500,inc:['Return flights from Delhi','Private pool villa in Ubud','Beach resort in Uluwatu','Private driver for sightseeing']},
{n:'Santorini',in:'Santorini',img:'santorini',alt:'White cliffside houses above the sea in Santorini',best:'May to Oct',fl:109000,night:38500,inc:['Return flights via Athens','Cliffside suite with caldera view','Catamaran cruise with dinner','Schengen visa assistance']},
{n:'Switzerland',in:'Switzerland',img:'switzerland',alt:'Alpine church below snowy mountains in Switzerland',best:'May to Sep',fl:101000,night:42000,inc:['Return flights from Delhi','Swiss Travel Pass for two','Hotels in Lucerne, Interlaken and Zermatt','Schengen visa assistance']},
{n:'Dubai',in:'Dubai',img:'dubai',alt:'Dubai skyline silhouetted at sunset',best:'Oct to Mar',fl:40000,night:19000,inc:['Return flights from Delhi','Hotel with breakfast','Desert safari with dinner','Visa assistance']},
{n:'Mauritius',in:'Mauritius',img:'mauritius',alt:'Palm trees on a white sand beach in Mauritius',best:'May to Dec',fl:81000,night:21500,inc:['Return flights from Delhi','Beach resort, half board','Catamaran day trip','Private airport transfers']}];
var S={d:0,n:5,s:1,x:[]},SM=[1,1.3,1.9],SN=['Boutique 4-star','Luxury 5-star','Private villa'],tick='<svg viewBox="0 0 24 24" class="ic" stroke-width="2.4" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
function est(){var d=D[S.d],p=d.fl+d.night*S.n*SM[S.s];S.x.forEach(function(v){p+=v});p=Math.round(p/1000)*1000;
set('#ld',d.n);set('#ln',S.n+' nights');set('#ls',SN[S.s]);set('#etitle',S.n+' nights in '+d.in);set('#ebest','Best: '+d.best);set('#eprice',inr(p));
var nn=$('#nn');if(nn)nn.setAttribute('aria-valuetext',S.n+' nights');
var ul=$('#einc');if(ul){ul.innerHTML='';d.inc.concat([SN[S.s]+' stay']).forEach(function(t){var li=document.createElement('li');li.innerHTML=tick;li.appendChild(document.createTextNode(t));ul.appendChild(li)})}
var im=$('#eimg'),src='/images/est-'+d.img+'.jpg';if(im&&im.getAttribute('src')!==src){im.style.opacity=0;setTimeout(function(){im.onload=function(){im.style.opacity=1};im.src=src;im.alt=d.alt},250)}return p}
if($('#sd')){
var one=function(id,cb){$$('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){$$('#'+id+' button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});cb(+b.dataset.v);est()})})};
one('sd',function(v){S.d=v});one('ss',function(v){S.s=v});
$$('#sx button').forEach(function(b){b.addEventListener('click',function(){var on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);S.x=$$('#sx button.on').map(function(x){return +x.dataset.v});est()})});
$('#nn').addEventListener('input',function(){S.n=+this.value;est()});est();
var pick=function(i){S.d=i;$$('#sd button').forEach(function(x,k){x.classList.toggle('on',k===i);x.setAttribute('aria-pressed',k===i)});est()};
$$('[data-dst]').forEach(function(a){a.addEventListener('click',function(){pick(+a.dataset.dst)})});
}

/* notes box: each button keeps its own line, so nothing the visitor typed is lost */
function noteLine(key,text){var f=$('#fnote');if(!f)return;var lines=f.value.split(' | ').filter(function(l){return l&&l.indexOf(key)!==0});if(text)lines.push(text);f.value=lines.join(' | ')}
var ego=$('#ego');if(ego)ego.addEventListener('click',function(){var p=est(),d=D[S.d];$('#fdst').value=d.n;var ex=$$('#sx button.on').map(function(b){return b.textContent});noteLine('Builder:','Builder: '+S.n+' nights, '+SN[S.s]+(ex.length?', '+ex.join(', '):'')+', estimate seen '+inr(p))});
var igo=$('#igo');if(igo)igo.addEventListener('click',function(){$('#fdst').value='Bali';noteLine('Itinerary:','Itinerary: the 6-night Bali plan')});

/* enquiry form: opens WhatsApp with a pre-filled message, nothing is stored */
var fm=$('#fm');
if(fm){
var fd=$('#fd'),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],t=new Date();
for(var i=0;i<15;i++){var m=new Date(t.getFullYear(),t.getMonth()+i,1),o=document.createElement('option');o.textContent=M[m.getMonth()]+' '+m.getFullYear();fd.appendChild(o)}
var bad=function(el,msg){$$('#fm [aria-invalid]').forEach(function(x){x.removeAttribute('aria-invalid')});$('#err').textContent=msg;if(el){el.setAttribute('aria-invalid','true');el.focus()}};
fm.addEventListener('submit',function(e){e.preventDefault();
var n=$('#fn').value.trim(),p=$('#fp').value.replace(/\D/g,''),note=$('#fnote').value.trim();
if(p.length===12&&p.indexOf('91')===0)p=p.slice(2);else if(p.length===11&&p.charAt(0)==='0')p=p.slice(1);
if(n.length<2)return bad($('#fn'),'Please enter your name.');
if(!/^[6-9]\d{9}$/.test(p))return bad($('#fp'),'Please enter a valid 10-digit mobile number.');
bad(null,'');
window.open('https://wa.me/'+WA+'?text='+encodeURIComponent('Hello Salt & Sky, we would like to plan a trip.\nName: '+n+'\nMobile: '+p+'\nDestination: '+$('#fdst').value+'\nMonth: '+fd.value+'\nTrip: '+$('#ftype').value+'\nBudget: '+$('#fb').value+(note?'\nNotes: '+note:'')),'_blank','noopener');
});
}
})();
