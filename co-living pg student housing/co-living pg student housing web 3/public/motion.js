(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var ld=$('#ld'),G=window.gsap&&window.ScrollTrigger,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(hover: none)').matches;
if(!G||reduce){ld&&ld.remove();return}
gsap.registerPlugin(ScrollTrigger);
var R=document.documentElement;R.classList.remove('js');R.classList.add('g');clearTimeout(window._fb);R.style.scrollBehavior='auto';

/* smooth scroll */
var lenis=null;
if(window.Lenis){lenis=new Lenis({lerp:.085});window._lenis=lenis;lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);lenis.stop();
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href'),t=id.length>1&&$(id);if(!t)return;e.preventDefault();lenis.scrollTo(t,{offset:-70,duration:1.6})})})}

/* nav hide + progress */
var nav=$('#nav'),ly=0;function onS(y){if(y>400&&y>ly+3)nav.classList.add('hid');else if(y<ly-3)nav.classList.remove('hid');ly=y}
lenis?lenis.on('scroll',function(l){onS(l.scroll)}):addEventListener('scroll',function(){onS(scrollY)},{passive:true});
gsap.to('#prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});

/* helpers */
function split(el){(function walk(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return}var o=document.createElement('span'),i=document.createElement('span');o.className='sw';i.textContent=t;o.appendChild(i);f.appendChild(o)});n.replaceChild(f,c)}else if(c.nodeType===1)walk(c)})})(el);return $$('.sw>span',el)}
function rev(els,from,opt){if(typeof els==='string')els=$$(els);if(!els.length)return;gsap.set(els,from);ScrollTrigger.batch(els,{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,Object.assign({x:0,y:0,opacity:1,rotation:0,rotationX:0,scale:1,duration:1.1,stagger:.1,ease:'power3.out',overwrite:'auto'},opt||{}))}})}
function count(b,delay){var to=+b.dataset.c,d=+(b.dataset.d||0),s=b.dataset.s||'',o={v:0};b.textContent=(d?(0).toFixed(d):'0')+s;gsap.to(o,{v:to,duration:2,delay:delay||0,ease:'power2.out',onUpdate:function(){b.textContent=(d?o.v.toFixed(d):Math.round(o.v).toLocaleString('en-IN'))+s}})}

/* preloader -> hero */
var cnt={v:0},num=$('.ldn',ld),hw=split($('.hero h1')),hEls=['.hero .tag','.hero p','.hb','.hstat'];
gsap.set(hw,{yPercent:115,rotation:6});gsap.set(hEls,{y:30,opacity:0});gsap.set('.himg .m',{clipPath:'inset(100% 0% 0% 0%)'});gsap.set(['.hbadge','.hbadge2'],{scale:0,opacity:0});
gsap.timeline({onComplete:function(){ld.remove();lenis&&lenis.start();gsap.to('.hbadge',{y:-10,repeat:-1,yoyo:true,duration:2.4,ease:'sine.inOut'});gsap.to('.hbadge2',{y:8,repeat:-1,yoyo:true,duration:2,ease:'sine.inOut'})}})
.to('#ld path',{strokeDashoffset:0,duration:1.5,ease:'power2.inOut'},0)
.to(cnt,{v:100,duration:1.5,ease:'power2.inOut',onUpdate:function(){num.textContent=String(Math.round(cnt.v)).padStart(2,'0')}},0)
.to('#ld .ldi',{y:-50,opacity:0,duration:.45,ease:'power2.in'},1.65)
.to('#ld .pn span',{yPercent:-100,duration:1,stagger:.08,ease:'power4.inOut'},1.8)
.to('.himg .m',{clipPath:'inset(0% 0% 0% 0%)',duration:1.4,ease:'power4.inOut'},2.05)
.from('.himg .m img',{scale:1.5,duration:2,ease:'power3.out'},2.05)
.to(hw,{yPercent:0,rotation:0,duration:1.2,stagger:.05,ease:'power4.out'},2.2)
.to(hEls,{y:0,opacity:1,stagger:.1,duration:.9,ease:'power3.out'},2.5)
.to(['.hbadge','.hbadge2'],{scale:1,opacity:1,stagger:.15,duration:.8,ease:'back.out(2.2)'},2.9);
$$('.hstat [data-c]').forEach(function(b){count(b,2.6)});
$$('[data-c]').filter(function(b){return !b.closest('.hstat')}).forEach(function(b){ScrollTrigger.create({trigger:b,start:'top 92%',once:true,onEnter:function(){count(b)}})});

/* hero scroll + tilt */
gsap.fromTo('.hg>div:first-child',{yPercent:0,opacity:1},{yPercent:-25,opacity:.15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.himg',{yPercent:14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
if(!touch){var hm=$('.himg .m');gsap.set(hm,{transformPerspective:900});var rx=gsap.quickTo(hm,'rotationX',{duration:.8,ease:'power3'}),ry=gsap.quickTo(hm,'rotationY',{duration:.8,ease:'power3'});
$('.hero').addEventListener('pointermove',function(e){ry((e.clientX/innerWidth-.5)*12);rx(-(e.clientY/innerHeight-.5)*12)});$('.hero').addEventListener('pointerleave',function(){rx(0);ry(0)})}

/* marquee reacts to scroll speed + direction */
var si=$('.strip-in');si.style.animation='none';var loop=gsap.to(si,{xPercent:-50,repeat:-1,duration:26,ease:'none'});loop.totalTime(loop.duration()*60);
ScrollTrigger.create({start:0,end:'max',onUpdate:function(s){var v=Math.min(Math.abs(s.getVelocity())/220,7);gsap.to(loop,{timeScale:s.direction*(1+v),duration:.2,overwrite:true,onComplete:function(){gsap.to(loop,{timeScale:s.direction,duration:1.4})}})}});

var mm=gsap.matchMedia();
/* arch window opens into the room */
mm.add({d:'(min-width:861px)',m:'(max-width:860px)'},function(ctx){var d=ctx.conditions.d;var ah=split($('.arch-t h2'));
gsap.set('.arch-side',{opacity:d?1:0});
gsap.timeline({scrollTrigger:{trigger:'.arch',start:'top top',end:'+=160%',scrub:1,pin:true}})
.fromTo('.arch-img',{width:d?'30vw':'76vw',height:d?'64vh':'56vh',borderRadius:'400px 400px 24px 24px'},{width:'100vw',height:'100vh',borderRadius:'0px 0px 0px 0px',ease:'power2.inOut',duration:1},0)
.fromTo('.arch-img img',{scale:1.5},{scale:1,ease:'none',duration:1},0)
.to('.arch-side.l',{xPercent:-150,opacity:0,ease:'power2.in',duration:.6},0)
.to('.arch-side.r',{xPercent:150,opacity:0,ease:'power2.in',duration:.6},0)
.fromTo('.arch-t span',{y:40,opacity:0},{y:0,opacity:1,duration:.25},.7)
.fromTo(ah,{yPercent:115},{yPercent:0,stagger:.03,duration:.3},.72);
});

/* section headings, tags, leads */
$$('h2').forEach(function(h){if(h.closest('.arch'))return;var w=split(h);gsap.from(w,{yPercent:115,rotation:5,duration:1.1,stagger:.045,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 88%',once:true}})});
$$('.tag').forEach(function(t){if(t.closest('.hero'))return;gsap.from(t,{x:-40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:t,start:'top 90%',once:true}})});
$$('.lead').forEach(function(t){if(t.closest('.hero'))return;gsap.from(t,{y:30,opacity:0,duration:1,delay:.25,ease:'power3.out',scrollTrigger:{trigger:t,start:'top 92%',once:true}})});

/* worries: cards flip up, quotes get struck out */
rev('.wc',{rotationX:-80,y:90,opacity:0,transformOrigin:'50% 0%',transformPerspective:1000},{duration:1.2,stagger:.12});
$$('.wc').forEach(function(c){ScrollTrigger.create({trigger:c,start:'top 82%',once:true,onEnter:function(){c.classList.add('str')}})});

/* rooms: horizontal scroll on desktop */
mm.add('(min-width:1025px)',function(){var sec=$('.rooms'),tr=$('.rooms .rg');sec.classList.add('hz');
var dist=function(){return tr.scrollWidth-innerWidth};
var tw=gsap.to(tr,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:function(){return '+='+dist()},pin:true,scrub:1,invalidateOnRefresh:true,anticipatePin:1,onUpdate:function(s){gsap.set('.rprog i',{scaleX:s.progress})}}});
$$('.rc,.rend',tr).forEach(function(c){gsap.from(c,{y:140,rotation:6,opacity:0,ease:'power2.out',scrollTrigger:{trigger:c,containerAnimation:tw,start:'left 100%',end:'left 62%',scrub:true}})});
$$('.rc .ph img',tr).forEach(function(i){gsap.fromTo(i,{xPercent:-10,scale:1.25},{xPercent:10,ease:'none',scrollTrigger:{trigger:i.closest('.rc'),containerAnimation:tw,start:'left right',end:'right left',scrub:true}})});
return function(){sec.classList.remove('hz')}});
mm.add('(max-width:1024px)',function(){rev('.rc,.rend',{y:80,opacity:0})});

/* life grid: clip reveal, parallax, skew on scroll speed */
rev('.li',{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.4,ease:'power4.inOut',stagger:.15});
$$('.li img').forEach(function(i){gsap.fromTo(i,{scale:1.35,yPercent:-7},{scale:1.08,yPercent:7,ease:'none',scrollTrigger:{trigger:i.parentElement,scrub:true}})});
if(lenis){var sk=gsap.quickTo('.lg','skewY',{duration:.5,ease:'power3'});lenis.on('scroll',function(l){sk(gsap.utils.clamp(-3.5,3.5,l.velocity*.12))})}

/* included: pop grid + cursor spotlight */
rev('.it',{scale:.6,opacity:0,y:40},{stagger:.06,ease:'back.out(1.6)',duration:.9});
var its=$$('.it');$('.ig').addEventListener('pointermove',function(e){its.forEach(function(it){var r=it.getBoundingClientRect();it.style.setProperty('--x',e.clientX-r.left+'px');it.style.setProperty('--y',e.clientY-r.top+'px')})});

/* food: circle reveal */
rev('.fimg',{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)',duration:1.6,ease:'power3.inOut'});
gsap.fromTo('.fimg img',{scale:1.3},{scale:1,ease:'none',scrollTrigger:{trigger:'.fimg',scrub:true}});
rev('.fs',{y:60,opacity:0},{delay:.8});

/* safety: day turns to night */
ScrollTrigger.create({trigger:'.safety',start:'top 55%',end:'bottom 45%',toggleClass:{targets:'.safety',className:'night'}});
rev('.si',{x:-80,opacity:0},{stagger:.12});rev('.sbox',{x:90,opacity:0,rotation:3});
var tls=$$('.tl div');ScrollTrigger.create({trigger:'.tl',start:'top 80%',end:'bottom 40%',scrub:true,onUpdate:function(s){var n=Math.ceil(s.progress*tls.length);tls.forEach(function(d,i){d.classList.toggle('lit',i<n)})}});
gsap.fromTo('.moon',{y:90,opacity:0,rotation:-50},{y:0,opacity:1,rotation:0,ease:'none',scrollTrigger:{trigger:'.safety',start:'top 75%',end:'top 15%',scrub:true}});

/* locations: rise + 3D tilt */
rev('.lc',{y:130,opacity:0,rotation:5},{stagger:.12});
if(!touch)$$('.lc').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();gsap.to(c,{rotationY:((e.clientX-r.left)/r.width-.5)*16,rotationX:-((e.clientY-r.top)/r.height-.5)*16,transformPerspective:800,duration:.5,ease:'power2.out'})});c.addEventListener('pointerleave',function(){gsap.to(c,{rotationY:0,rotationX:0,duration:1,ease:'elastic.out(1,.5)'})})});

/* parents */
rev($$('.pimg img'),{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.5,ease:'power4.inOut'});
gsap.fromTo('.pimg img',{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:'.pimg',scrub:true}});
rev('.pq',{x:80,opacity:0,rotation:8},{delay:.7,ease:'back.out(1.5)'});

/* reviews fan in */
rev('.rvc',{y:110,opacity:0,rotation:function(i){return i%2?5:-5}},{stagger:.14});

/* everything else */
rev($$('.rv').filter(function(e){return !e.matches('.wc,.rc,.rend,.li,.it,.fimg,.lc,.rvc,.pimg,.sbox,.si,.himg,.cta,.rhead')&&!e.querySelector('h2')&&!e.closest('.hero')}),{y:50,opacity:0});

/* CTA scales in, footer wordmark rises */
gsap.fromTo('.cta',{scale:.84,borderRadius:90},{scale:1,borderRadius:28,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'top 45%',scrub:true}});
gsap.from('.fbig span',{yPercent:110,rotation:8,duration:1.2,stagger:.06,ease:'power4.out',scrollTrigger:{trigger:'.fbig',start:'top 98%',once:true}});

/* cursor + magnetic buttons */
if(!touch){var cu=$('.cur'),cd=$('.curd'),lab=$('.cur b'),xs=gsap.quickTo(cu,'x',{duration:.12,ease:'power2'}),ys=gsap.quickTo(cu,'y',{duration:.12,ease:'power2'});
addEventListener('pointermove',function(e){cu.classList.add('on');cd.classList.add('on');xs(e.clientX);ys(e.clientY);gsap.set(cd,{x:e.clientX,y:e.clientY})});
document.addEventListener('pointerover',function(e){var t=e.target,l=t.closest('a,button,summary,input,select,label'),v=!l&&t.closest('.li,.rc .ph,.fimg,.pimg,.himg,.arch');cu.classList.toggle('big',!!v);cu.classList.toggle('lk',!!l);if(v)lab.textContent=v.closest('.arch')?'SCROLL':'VIEW'});
document.addEventListener('pointerleave',function(){cu.classList.remove('on');cd.classList.remove('on')});
$$('.btn').forEach(function(b){var qx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.35);qy((e.clientY-r.top-r.height/2)*.45)});b.addEventListener('pointerleave',function(){qx(0);qy(0)})})}

addEventListener('load',function(){ScrollTrigger.refresh()});
})();
