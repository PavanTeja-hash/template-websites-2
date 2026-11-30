(function(){
var WA='919847031528'/* PLACEHOLDER studio WhatsApp */,$=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(hover: none)').matches;
$('#yr').textContent=new Date().getFullYear();
var lakh=function(n){return n>=1e7?'₹'+(n/1e7).toFixed(2)+' Cr':'₹'+(n/1e5).toFixed(n<1e6?1:0)+' L'};

/* nav */
var nav=$('#nav'),ly=0,mn=$('#mnav'),bg=$('#burg');
bg.onclick=function(){var o=mn.classList.toggle('on');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
mn.querySelectorAll('a').forEach(function(a){a.onclick=function(){mn.classList.remove('on');bg.setAttribute('aria-expanded','false');document.body.style.overflow=''}});

/* stagger line reveals */
$$('.rvh').forEach(function(h){$$('.ln>span',h).forEach(function(s,i){s.style.transitionDelay=(i*.12)+'s'})});

/* reveal observer (threshold 0 so clipped elements still trigger) */
function count(b){var to=+b.dataset.c,s=b.dataset.s||'',t0=null;if(reduce)return;(function st(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1);b.textContent=Math.round(to*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(st)})(performance.now())}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');Array.prototype.forEach.call(e.target.querySelectorAll('[data-c]'),count);io.unobserve(e.target)})},{threshold:0,rootMargin:'0px 0px -12% 0px'});$$('.rv,.rvh,.mk').forEach(function(e){io.observe(e)})}
else $$('.rv,.rvh,.mk').forEach(function(e){e.classList.add('in')});
requestAnimationFrame(function(){requestAnimationFrame(function(){$('.hero h1').classList.add('in')})});

/* scroll: nav, parallax, process progress */
var par=$$('[data-par]'),steps=$$('.stp'),pbar=$('#pbar'),pcur=$('#pcur'),tk=false;
function onScroll(){var y=scrollY;nav.classList.toggle('sc',y>40);if(y>500&&y>ly+4)nav.classList.add('hid');else if(y<ly-4)nav.classList.remove('hid');ly=y;
if(!reduce)par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translateY('+(p*-(+el.dataset.par))+'px)'});
var act=0;steps.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.55)act=i});steps.forEach(function(s,i){s.classList.toggle('act',i===act)});
pcur.textContent=('0'+(act+1)).slice(-2);var sr=$('#steps').getBoundingClientRect();pbar.style.width=Math.max(0,Math.min(1,(innerHeight*.55-sr.top)/sr.height))*100+'%';tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* project filter + cursor preview */
$$('.flt button').forEach(function(b){b.onclick=function(){$$('.flt button').forEach(function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f;$$('.pr').forEach(function(r,i){var show=f==='all'||r.dataset.k===f;r.classList.toggle('hide',!show);if(show&&!reduce){r.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:500,delay:i*40,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'})}})}});
var pv=$('#prev'),pims=$$('#prev img'),mx=0,my=0,px=0,py=0,run=false;
if(!touch){$$('.pr').forEach(function(r){r.addEventListener('mouseenter',function(){pims.forEach(function(im,i){im.classList.toggle('on',i===+r.dataset.i)});pv.classList.add('on');if(!run){run=true;loop()}});r.addEventListener('mouseleave',function(){pv.classList.remove('on')})});
addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY});
function loop(){px+=(mx-px)*.14;py+=(my-py)*.14;pv.style.left=(px-170)+'px';pv.style.top=(py-210)+'px';requestAnimationFrame(loop)}}

/* before/after */
var ba=$('#ba'),rng=ba.querySelector('input'),sk=ba.querySelector('.sk'),hd=ba.querySelector('.hd');
function setBA(v){sk.style.clipPath='inset(0 '+(100-v)+'% 0 0)';hd.style.left=v+'%'}
rng.addEventListener('input',function(){setBA(+rng.value)});setBA(50);

/* fee estimator */
var st={type:'new',fin:3300,scope:.075},ar=$('#ar'),shown=0;
var TM={new:[4,1],ren:[2,.55],her:[5,.8],com:[5,1.1]},TF={new:1,ren:1.15,her:1.3,com:.9};
$$('.seg').forEach(function(g){g.querySelectorAll('button').forEach(function(b){b.onclick=function(){g.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});var k=g.dataset.g;st[k]=k==='type'?b.dataset.v:+b.dataset.v;fee()}})});
ar.oninput=fee;
function tween(to){var el=$('#fv');if(reduce){el.textContent=lakh(to);shown=to;return}var from=shown,t0=null;shown=to;(function s(t){if(!t0)t0=t;var p=Math.min((t-t0)/600,1);el.textContent=lakh(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(performance.now())}
function fee(){var a=+ar.value,cost=a*st.fin*(st.type==='ren'?.62:st.type==='her'?.85:1),pct=st.scope*TF[st.type],f=cost*pct,bm=Math.round(6+a/450*TM[st.type][1]);
$('#av').textContent=a.toLocaleString('en-IN')+' sq ft';$('#cc').textContent=lakh(cost);$('#dt').textContent=TM[st.type][0]+' months';$('#bt').textContent=Math.min(bm,30)+' months';
$('#sv').textContent=st.scope===.05?'Not included':Math.min(bm,30)*4;$('#fp').textContent=(pct*100).toFixed(1)+'% of construction cost, paid in 6 stages';tween(f)}
fee();
$('#feebtn').addEventListener('click',function(){var t={new:'New home',ren:'Renovation',her:'Heritage restoration',com:'Commercial'}[st.type];$('#ct2').value=t;$('#cm').value='About '+(+ar.value).toLocaleString('en-IN')+' sq ft, '+t.toLowerCase()+'. Your estimator showed a fee of '+$('#fv').textContent+'.';})

/* contact -> WhatsApp */
$('#cf').addEventListener('submit',function(e){e.preventDefault();var n=$('#cn'),p=$('#cp'),ph=p.value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),ok=true;
[[n,n.value.trim().length>1],[p,/^[6-9]\d{9}$/.test(ph)]].forEach(function(c){c[0].parentNode.classList.toggle('err',!c[1]);if(!c[1]&&ok){c[0].focus();ok=false}});if(!ok)return;
var v=function(id){return $('#'+id).value.trim()};
var m='Hi Laterite Studio, I would like to discuss a project.\nName: '+v('cn')+'\nPhone: '+ph+(v('cl')?'\nSite: '+v('cl'):'')+(v('ca')?'\nPlot: '+v('ca')+' cents':'')+'\nType: '+v('ct2')+(v('cm')?'\nAbout us: '+v('cm'):'');
open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank')});
$$('#cn,#cp').forEach(function(i){i.addEventListener('input',function(){i.parentNode.classList.remove('err')})});
})();
