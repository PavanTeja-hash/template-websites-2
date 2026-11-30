(function(){
'use strict';
/* Business WhatsApp number: country code + mobile, digits only. Also update the tel: links and JSON-LD in index.html. */
var WA='919414052378';
var FOUNDED=1987;

var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var yr=new Date().getFullYear();
var y=$('#yr');if(y)y.textContent=yr;

/* years in business stays correct every January */
var ys=$('[data-since]');if(ys){var n=yr-(+ys.dataset.since||FOUNDED);ys.dataset.c=n;ys.textContent=n}

/* header */
var hd=$('#hd');function hs(){hd.classList.toggle('sc',window.scrollY>60)}addEventListener('scroll',hs,{passive:true});hs();

/* mobile menu */
var mn=$('#mnav'),bg=$('#burg');
function setMenu(o){
  mn.classList.toggle('on',o);bg.setAttribute('aria-expanded',o?'true':'false');bg.setAttribute('aria-label',o?'Close menu':'Open menu');
  document.body.classList.toggle('lock',o);hd.classList.toggle('sc',o||window.scrollY>60);
  if(o){var f=mn.querySelector('a');if(f)f.focus()}
}
bg.addEventListener('click',function(){setMenu(!mn.classList.contains('on'))});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
document.addEventListener('keydown',function(e){
  if(!mn.classList.contains('on'))return;
  if(e.key==='Escape'){setMenu(false);bg.focus();return}
  if(e.key==='Tab'){var l=[bg].concat(Array.prototype.slice.call(mn.querySelectorAll('a'))),i=l.indexOf(document.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();l[l.length-1].focus()}else if(!e.shiftKey&&i===l.length-1){e.preventDefault();l[0].focus()}}
});
addEventListener('resize',function(){if(innerWidth>900&&mn.classList.contains('on'))setMenu(false)});

/* reveal + counters */
function count(b){var to=+b.dataset.c,s=b.dataset.s||'',t0=null;if(reduce||!to)return;function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1),e=1-Math.pow(1-p,3);b.textContent=Math.round(to*e).toLocaleString('en-IN')+s;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');var c=e.target.querySelector('[data-c]');if(c)count(c);io.unobserve(e.target)})},{threshold:.15,rootMargin:'0px 0px -40px 0px'});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});

/* finishes list swaps the image */
var imgs=$$('#crimg img'),items=$$('#fl li');
items.forEach(function(li){
  var b=li.querySelector('button');
  var go=function(){items.forEach(function(x){var on=x===li;x.classList.toggle('on',on);x.querySelector('button').setAttribute('aria-expanded',on?'true':'false')});imgs.forEach(function(im,i){im.classList.toggle('on',i===+li.dataset.i)})};
  li.addEventListener('mouseenter',go);b.addEventListener('click',go);
});

/* gentle parallax on the sample-kit band */
var kb=$('#kbg'),kit=$('#kit');
if(!reduce&&kb&&kit){var tk=false;addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){var r=kit.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){kb.style.transform='translateY('+((r.top/innerHeight)*-60)+'px)'}tk=false})},{passive:true})}

/* collection cards and kit button prefill the form */
var qt=$('#qt');
function pick(v){for(var i=0;i<qt.options.length;i++){if(qt.options[i].text===v){qt.selectedIndex=i;return}}}
$$('.cc').forEach(function(c){c.addEventListener('click',function(){pick(c.dataset.p)})});
$$('[data-kit]').forEach(function(b){b.addEventListener('click',function(){pick('Sample kit (₹1,500)')})});

/* quote form -> WhatsApp */
function today(){var d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}
var qd=$('#qd');qd.min=today();
function err(el,msg){var e=document.getElementById(el.id+'-e');el.setAttribute('aria-invalid',msg?'true':'false');if(e)e.textContent=msg||''}
var fs=$('#qs');
$('#qf').addEventListener('submit',function(e){
  e.preventDefault();
  var n=$('#qn'),p=$('#qp'),ph=p.value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),bad=null;
  err(n,'');err(p,'');err(qd,'');fs.textContent='';
  if(qd.value&&qd.value<today()){err(qd,'Please pick today or a later date.');bad=qd}
  if(!/^[6-9]\d{9}$/.test(ph)){err(p,'Enter a 10-digit Indian mobile number.');bad=p}
  if(n.value.trim().length<2){err(n,'Please enter your name.');bad=n}
  if(bad){bad.focus();return}
  var v=function(id){return $(id).value.trim()};
  var fin=$$('.chips input:checked').map(function(x){return x.value}).join(', ')||'Not decided';
  var m='Hi Ivory & Ink, I would like a quote.\nName: '+n.value.trim()+(v('#qb')?'\nBrand: '+v('#qb'):'')+'\nPhone: '+ph+(v('#qc')?'\nCity: '+v('#qc'):'')+'\nPackaging: '+qt.value+'\nQuantity: '+$('#qq').value+'\nFinishes: '+fin+(qd.value?'\nNeeded by: '+qd.value.split('-').reverse().join('/'):'');
  var url='https://wa.me/'+WA+'?text='+encodeURIComponent(m),w=window.open(url,'_blank');
  if(w){try{w.opener=null}catch(x){}fs.textContent='WhatsApp opened in a new tab with your details. Press send there to reach us.'}
  else location.href=url;
});
['#qn','#qp','#qd'].forEach(function(s){var i=$(s);i.addEventListener('input',function(){if(i.getAttribute('aria-invalid')==='true')err(i,'')})});
})();
