(function(){
var WA='919810052741',$=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
$('#yr').textContent=new Date().getFullYear();
function anim(from,to,ms,fn){if(reduce){fn(to);return}var t0=null;(function s(t){if(!t0)t0=t;var p=Math.min((t-t0)/ms,1);fn(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(performance.now())}
var IMG=function(f){return 'images/'+f+'.jpg'};
var iso=function(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)};
var CK='<svg viewBox="0 0 24 24" class="ic" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg>';

/* hero strip */
var pns=$$('.pn');pns.forEach(function(p){var go=function(){pns.forEach(function(x){x.classList.toggle('on',x===p)})};p.addEventListener('mouseenter',function(){if(fine)go()});p.addEventListener('click',go);p.addEventListener('focus',go)});

/* concierge */
var CS=[['Unpacking & styling','Every box unpacked, wardrobes and shelves arranged.',4500,'c-unpack','Young couple unpacking boxes and arranging their new apartment'],['Furniture assembly','Beds, wardrobes and tables assembled and levelled.',2500,'c-assembly','Man assembling furniture in a newly moved-in apartment'],['Deep cleaning','New home deep cleaned the day before you move in.',4499,'c-clean','Professional cleaner vacuuming a modern living room'],['AC & appliance setup','AC, geyser, washing machine and RO installed.',3200,'c-ac','Technician repairing an air conditioner unit'],['Pet relocation','Crates, vet papers and a calm journey for your pet.',6500,'c-pet','Couple holding moving boxes with their golden retriever'],['Kids\' room first','Children\'s rooms set up first, just like the old ones.',2000,'c-kids','Family moving into a new home while a child plays among boxes']];
$('#cl').innerHTML=CS.map(function(c,i){return '<label class="co rv'+(i%3?' d'+(i%3):'')+'"><input type="checkbox" value="'+i+'"><div class="ph"><img src="'+IMG(c[3])+'" alt="'+c[4]+'" loading="lazy"></div><div class="bd"><h3>'+c[0]+'</h3><p>'+c[1]+'</p><div class="pv"><span>'+inr(c[2])+'</span><span class="chk">'+CK+'</span></div></div></label>'}).join('');
var ctot=0;
function conc(){var sel=$$('#cl input:checked').map(function(x){return +x.value}),t=0;$$('.co').forEach(function(c){c.classList.toggle('on',c.querySelector('input').checked)});
$('#cli').innerHTML=sel.length?sel.map(function(i){t+=CS[i][2];return '<li><span>'+CS[i][0]+'</span><b>'+inr(CS[i][2])+'</b></li>'}).join(''):'<li class="none">Choose services to build your plan</li>';
var from=ctot;ctot=t;anim(from,t,500,function(v){$('#ct').textContent=inr(v)})}
$('#cl').addEventListener('change',conc);
$('#cbtn').addEventListener('click',function(){var s=$$('#cl input:checked').map(function(x){return CS[+x.value][0]});if(s.length){var m=$('#fm');m.value=(m.value?m.value+'\n':'')+'Settle-in: '+s.join(', ')+' ('+$('#ct').textContent+')';}});
var cc=$('.cc');if(fine)cc.addEventListener('mousemove',function(e){var r=cc.getBoundingClientRect();cc.style.setProperty('--mx',(e.clientX-r.left)+'px');cc.style.setProperty('--my',(e.clientY-r.top)+'px')});

/* package sizes */
$$('#size button').forEach(function(b){b.onclick=function(){$$('#size button').forEach(function(x){x.classList.toggle('on',x===b)});var s=+b.dataset.s;$$('.pr2').forEach(function(p){var ps=p.dataset.p.split(',').map(Number),cur=+(p.dataset.cur||ps[1]);p.dataset.cur=ps[s];anim(cur,ps[s],500,function(v){p.firstChild.nodeValue=inr(Math.round(v/100)*100)})})}});
$$('[data-pk]').forEach(function(b){b.addEventListener('click',function(){$('#fpk').value=b.dataset.pk})});

/* planner */
var PL=[[56,'8 weeks before','Plan',[['Book a home survey and lock your date',1],['List furniture you will sell or donate',0],['Request leave for moving day',0]]],[28,'4 weeks before','Prepare',[['Approve the inventory and floor plan',1],['Give notice to your landlord or society',0],['Book pet relocation and school transfer letters',0]]],[14,'2 weeks before','Arrange',[['Schedule deep cleaning of the new home',1],['Start using up frozen food and pantry items',0],['Apply for address change at your bank',0]]],[7,'1 week before','Pack',[['Packing materials delivered',1],['Pack valuables and documents yourself',0],['Confirm parking and lift booking at both buildings',0]]],[0,'Moving day','Move',[['Crew arrives at 8 am',1],['Walk through with the move manager',0],['Keep an overnight bag with essentials',0]]],[-2,'2 days after','Settle',[['Unpacking and setup completed',1],['Old home cleaned and keys handed over',1],['Update Aadhaar and gas connection address',0]]]];
var md=$('#md'),def=new Date(Date.now()+42*864e5);md.value=iso(def);md.min=iso(new Date());
var done={};
function plan(){var d=new Date(md.value+'T00:00:00'),left=Math.ceil((d-new Date(new Date().toDateString()))/864e5);if(isNaN(left))return;$('#cdd').textContent=Math.max(left,0);
var html='',n=0,k=0,cur=-1;for(var i=0;i<PL.length;i++){if(left>=PL[i][0]){cur=i;break}}if(cur<0)cur=PL.length-1;
PL.forEach(function(p,i){var dt=new Date(d.getTime()-p[0]*864e5),when=dt.toLocaleDateString('en-IN',{day:'numeric',month:'short'});
html+='<div class="wkc'+(i===cur?' now':'')+(i<cur?' past':'')+'"><div class="wh"><h3>'+p[2]+'</h3><span class="when">'+p[1].toUpperCase()+' · '+when+'</span></div>'+p[3].map(function(t,j){var key=i+'-'+j,on=!!done[key];n++;if(on)k++;return '<label class="'+(on?'done':'')+'"><input type="checkbox" data-k="'+key+'"'+(on?' checked':'')+'><span>'+t[0]+(t[1]?'<em class="ours">We do this</em>':'')+'</span></label>'}).join('')+'</div>'});
$('#wk').innerHTML=html;$('#cdt').textContent=k;$('#cdn').textContent=n;$('#pbar').style.width=(n?k/n*100:0)+'%';
$('#pbt').textContent=left<0?'Your move date has passed. Pick a new one.':left<7?'Moving week. Your move manager has it covered.':left<28?'Good timing. Book now to lock your preferred crew.':'Plenty of time. Early bookings get first choice of dates.';fd.value=md.value}
$('#wk').addEventListener('change',function(e){var c=e.target.closest('input[data-k]');if(!c)return;done[c.dataset.k]=c.checked;plan()});
var fd=$('#fd');md.addEventListener('change',plan);plan();

/* moving day timeline */
var tl=$('#tl'),tfill=$('#tfill'),tlis=$$('.tli');

/* reveal + counters */
function count(b){var to=+b.dataset.c,d=+(b.dataset.d||0),s=b.dataset.s||'';anim(0,to,1500,function(v){b.textContent=(d?v.toFixed(d):Math.round(v).toLocaleString('en-IN'))+s})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');Array.prototype.forEach.call(e.target.querySelectorAll('[data-c]'),count);io.unobserve(e.target)})},{threshold:0,rootMargin:'0px 0px -10% 0px'});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});

/* scroll: nav, parallax, timeline fill */
var nav=$('#nav'),par=$$('[data-par]'),tk=false;
function onScroll(){nav.classList.toggle('sc',scrollY>40);
if(!reduce)par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translateY('+(p*-(+el.dataset.par))+'px)'});
var r=tl.getBoundingClientRect(),h=Math.max(0,Math.min(r.height-16,innerHeight*.6-r.top));tfill.style.height=h+'px';tlis.forEach(function(li){li.classList.toggle('lit',li.getBoundingClientRect().top<innerHeight*.6)});tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* menu */
var mn=$('#mnav'),bg=$('#burg');bg.onclick=function(){var o=mn.classList.toggle('on');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''};function closeMenu(){mn.classList.remove('on');bg.setAttribute('aria-expanded','false');bg.setAttribute('aria-label','Open menu');document.body.style.overflow=''}
mn.querySelectorAll('a').forEach(function(a){a.onclick=closeMenu});addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){closeMenu();bg.focus()}});

/* cursor: magnetic buttons + package tilt */
if(fine&&!reduce){
$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.25)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'});b.addEventListener('mouseleave',function(){b.style.translate='0 0'})});
$$('[data-tilt]').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transition='transform .15s ease-out,box-shadow .4s';c.style.transform='perspective(900px) rotateX('+(-y*5)+'deg) rotateY('+(x*5)+'deg) translateY(-6px)'});c.addEventListener('mouseleave',function(){c.style.transition='transform .6s cubic-bezier(.2,.7,.2,1),box-shadow .4s';c.style.transform=''})});
}

/* form -> WhatsApp */
$('#mf').addEventListener('submit',function(e){e.preventDefault();var ok=true,ph=$('#fp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
[['fn',$('#fn').value.trim().length>1],['fp',/^[6-9]\d{9}$/.test(ph)]].forEach(function(c){var el=$('#'+c[0]);el.parentNode.classList.toggle('err',!c[1]);if(!c[1]&&ok){el.focus();ok=false}});if(!ok)return;
var v=function(id){return $('#'+id).value.trim()};
var m='Hi Settle & Co., I am planning a move.\nName: '+v('fn')+'\nPhone: '+ph+(v('ffr')?'\nFrom: '+v('ffr'):'')+(v('fto')?'\nTo: '+v('fto'):'')+'\nPackage: '+v('fpk')+(v('fd')?'\nDate: '+v('fd'):'')+(v('fm')?'\nNotes: '+v('fm'):'');
open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank')});
$$('#fn,#fp').forEach(function(i){i.addEventListener('input',function(){i.parentNode.classList.remove('err')})});
})();
