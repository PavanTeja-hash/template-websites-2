(function(){
var WA='919820061447',$=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(hover: none)').matches;
$('#yr').textContent=new Date().getFullYear();

/* menu */
var mn=$('#mnav'),bg=$('#burg');bg.onclick=function(){var o=mn.classList.toggle('on');bg.setAttribute('aria-expanded',o)};mn.querySelectorAll('a').forEach(function(a){a.onclick=function(){mn.classList.remove('on');bg.setAttribute('aria-expanded','false')}});

/* hero drawing: stagger every stroke, then draw */
var dwg=$('.dwg'),paths=dwg.querySelectorAll('.lines path, .lines circle'),marks=dwg.querySelectorAll('.mk path');
setTimeout(function(){dwg.classList.add('go');if(reduce||!dwg.animate)return;
Array.prototype.forEach.call(paths,function(p,i){if(!p.getAttribute('pathLength'))return;p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1600,delay:Math.min(i*12,2000),easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'})});
Array.prototype.forEach.call(marks,function(p,i){p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1100,delay:3500+i*250,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'})})},350);

/* CAD crosshair readout */
var sh=$('#sheet'),ch=$('#ch'),cv=$('#cv'),cxy=$('#cxy');
if(!touch)sh.addEventListener('mousemove',function(e){var r=sh.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;ch.style.top=y+'px';cv.style.left=x+'px';cxy.style.left=Math.min(x+12,r.width-150)+'px';cxy.style.top=Math.max(y-28,4)+'px';var mmx=(x/r.width*52.4).toFixed(2),mmy=((1-y/r.height)*47.6).toFixed(2);cxy.textContent='X '+mmx+' m   Y '+mmy+' m'});

/* reveals, counters, line drawings */
function count(b){var to=+b.dataset.c,s=b.dataset.s||'',t0=null;if(reduce||!to)return;(function st(t){if(!t0)t0=t;var p=Math.min((t-t0)/1500,1);b.textContent=Math.round(to*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(st)})(performance.now())}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');Array.prototype.forEach.call(e.target.querySelectorAll('[data-c]'),count);io.unobserve(e.target)})},{threshold:0,rootMargin:'0px 0px -12% 0px'});$$('.rv,.dr').forEach(function(e){io.observe(e)})}else $$('.rv,.dr').forEach(function(e){e.classList.add('in')});

/* nav + parallax */
var nav=$('#nav'),ly=0,par=$$('[data-par]'),tk=false;
function onScroll(){var y=scrollY;nav.classList.toggle('scd',y>40);if(y>500&&y>ly+4)nav.classList.add('hid');else if(y<ly-4)nav.classList.remove('hid');ly=y;
if(!reduce)par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translateY('+(p*-(+el.dataset.par))+'px)'});tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();


/* service buttons prefill form */
$$('[data-svc]').forEach(function(b){b.addEventListener('click',function(){var r=document.querySelector('input[name=sv][value="'+b.dataset.svc+'"]');if(r)r.checked=true;$('#rs').value='Existing building'})});

/* RFP -> WhatsApp */
$('#rf').addEventListener('submit',function(e){e.preventDefault();var n=$('#rn'),p=$('#rp'),ph=p.value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),ok=true;
[[n,n.value.trim().length>1],[p,/^[6-9]\d{9}$/.test(ph)]].forEach(function(c){c[0].parentNode.classList.toggle('err',!c[1]);if(!c[1]&&ok){c[0].focus();ok=false}});if(!ok)return;
var v=function(id){return $('#'+id).value.trim()},sv=document.querySelector('input[name=sv]:checked').value;
var m='RFP for Datum Structural\nName: '+v('rn')+(v('ro')?'\nFirm: '+v('ro'):'')+'\nMobile: '+ph+(v('rl')?'\nLocation: '+v('rl'):'')+'\nService: '+sv+(v('ra')?'\nArea: '+v('ra')+' sq ft':'')+'\nStage: '+v('rs')+(v('rm')?'\nBrief: '+v('rm'):'');
open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener')});
$$('#rn,#rp').forEach(function(i){i.addEventListener('input',function(){i.parentNode.classList.remove('err')})});
})();
