(function(){
var WA='919414052378',$=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#yr').textContent=new Date().getFullYear();

/* header */
var hd=$('#hd');function hs(){hd.classList.toggle('sc',scrollY>60)}addEventListener('scroll',hs,{passive:true});hs();
var mn=$('#mnav'),bg=$('#burg');bg.onclick=function(){var o=mn.classList.toggle('on');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
mn.querySelectorAll('a').forEach(function(a){a.onclick=function(){mn.classList.remove('on');bg.setAttribute('aria-expanded','false');document.body.style.overflow=''}});

/* reveal + counters */
function count(b){var to=+b.dataset.c,s=b.dataset.s||'',t0=null;if(reduce){return}function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1),e=1-Math.pow(1-p,3);b.textContent=Math.round(to*e).toLocaleString('en-IN')+s;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');var c=e.target.querySelector('[data-c]');if(c)count(c);io.unobserve(e.target)})},{threshold:.15,rootMargin:'0px 0px -40px 0px'});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});

/* finishes list swaps the image */
var imgs=$$('#crimg img');$$('#fl li').forEach(function(li){var go=function(){$$('#fl li').forEach(function(x){x.classList.toggle('on',x===li)});imgs.forEach(function(im,i){im.classList.toggle('on',i===+li.dataset.i)})};li.addEventListener('mouseenter',go);li.addEventListener('click',go);li.tabIndex=0;li.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});

/* gentle parallax on the sample-kit band */
var kb=$('#kbg'),kit=$('#kit');if(!reduce){var tk=false;addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){var r=kit.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){kb.style.transform='translateY('+((r.top/innerHeight)*-60)+'px)'}tk=false})},{passive:true})}

/* collection cards and kit button prefill the form */
$$('.cc').forEach(function(c){c.addEventListener('click',function(){$('#qt').value=c.dataset.p})});
$$('[data-kit]').forEach(function(b){b.addEventListener('click',function(){$('#qt').value='Sample kit (₹1,500)'})});

/* quote form -> WhatsApp */
var qd=$('#qd');qd.min=new Date().toISOString().split('T')[0];
$('#qf').addEventListener('submit',function(e){e.preventDefault();var n=$('#qn'),p=$('#qp'),ph=p.value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
if(n.value.trim().length<2){n.focus();n.style.borderColor='#B3443A';return}
if(!/^[6-9]\d{9}$/.test(ph)){p.focus();p.style.borderColor='#B3443A';return}
var fin=$$('.chips input:checked').map(function(x){return x.value}).join(', ')||'Not decided';
var m='Hi Ivory & Ink, I would like a quote.\nName: '+n.value.trim()+($('#qb').value?'\nBrand: '+$('#qb').value:'')+'\nPhone: '+ph+($('#qc').value?'\nCity: '+$('#qc').value:'')+'\nPackaging: '+$('#qt').value+'\nQuantity: '+$('#qq').value+'\nFinishes: '+fin+(qd.value?'\nNeeded by: '+qd.value:'');
open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank')});
$$('#qn,#qp').forEach(function(i){i.addEventListener('input',function(){i.style.borderColor=''})});
})();
