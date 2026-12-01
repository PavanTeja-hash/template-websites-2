(function(){
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches;
/* WhatsApp number for the booking form: country code + number, digits only */
var WA='919418067245';
var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* reveals */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});
setTimeout(function(){$$('.rv').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* nav + hero parallax */
var nav=$('#nav'),hi=$('#himg');
if(nav)addEventListener('scroll',function(){var y=scrollY;nav.classList.toggle('sc',y>60);if(hi&&!reduce&&y<innerHeight)hi.style.transform='translateY('+(y*.25)+'px) scale(1.05)'},{passive:true});

/* mobile menu */
var mn=$('#mnav'),bg=$('#burg');
if(mn&&bg){
var setMenu=function(on){mn.classList.toggle('on',on);bg.setAttribute('aria-expanded',on);bg.setAttribute('aria-label',on?'Close menu':'Open menu');document.body.style.overflow=on?'hidden':''};
bg.addEventListener('click',function(){setMenu(!mn.classList.contains('on'))});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){setMenu(false);bg.focus()}});
}

/* magnetic buttons */
if(hover&&!reduce)$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18)+'px '+((e.clientY-r.top-r.height/2)*.25)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});

/* trek filter */
$$('#flt button').forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f;$$('#flt button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});$$('#tg .tc').forEach(function(c){var show=f==='all'||c.dataset.d.split(' ').indexOf(f)>=0;c.hidden=!show;if(show)c.classList.add('in')})})});

/* book links prefill trek */
$$('[data-t]').forEach(function(a){a.addEventListener('click',function(){var s=$('#ft');if(!s)return;for(var i=0;i<s.options.length;i++)if(s.options[i].text===a.dataset.t)s.selectedIndex=i})});

/* altitude profile */
var g=$('#pts');
if(g){
var P=[{d:'D1',c:'Jobra',a:3000,k:0,t:'Drive from Manali, then an easy walk through pine and maple forest.'},{d:'D1',c:'Chika',a:3100,k:2,t:'First camp on a grassy meadow beside the river.'},{d:'D2',c:'Balu ka Ghera',a:3600,k:9,t:'Follow the river up the valley, crossing two streams.'},{d:'D3',c:'Hampta Pass',a:4270,k:13,t:'The crossing day: a steep climb, then a long walk down into Lahaul.'},{d:'D3',c:'Shea Goru',a:3900,k:16,t:'Camp in a cold, rocky valley with views of Indrasan.'},{d:'D4',c:'Chatru',a:3300,k:26,t:'Descend to the Chandra river, with an optional drive to Chandratal lake.'}];
var X=function(k){return 50+k/26*560},Y=function(a){return 250-(a-3000)/1500*210};
var dl=P.map(function(p,i){return(i?'L':'M')+X(p.k).toFixed(1)+' '+Y(p.a).toFixed(1)}).join(' ');
$('#pline').setAttribute('d',dl);$('#parea').setAttribute('d',dl+' L'+X(26)+' 262 L'+X(0)+' 262 Z');
var NS='http://www.w3.org/2000/svg';
var sel=function(i){var p=P[i];$$('#pts .pt').forEach(function(x,k){x.classList.toggle('on',k===i);x.setAttribute('aria-pressed',k===i)});$('#tday').textContent=p.d;$('#tcamp').textContent=p.c;$('#tdesc').textContent=p.t;$('#talt').textContent=p.a.toLocaleString('en-IN')+' m'};
P.forEach(function(p,i){var gg=document.createElementNS(NS,'g');gg.setAttribute('class','pt');gg.setAttribute('tabindex','0');gg.setAttribute('role','button');gg.setAttribute('aria-label',p.c+', '+p.a.toLocaleString('en-IN')+' metres');
var h=document.createElementNS(NS,'circle');h.setAttribute('cx',X(p.k));h.setAttribute('cy',Y(p.a));h.setAttribute('r',18);h.setAttribute('fill','transparent');
var c=document.createElementNS(NS,'circle');c.setAttribute('class','c');c.setAttribute('cx',X(p.k));c.setAttribute('cy',Y(p.a));c.setAttribute('r',6);c.setAttribute('fill','#fff');c.setAttribute('stroke','#EE6A24');c.setAttribute('stroke-width','3');
var t=document.createElementNS(NS,'text');t.setAttribute('x',X(p.k));t.setAttribute('y',Y(p.a)-16);t.setAttribute('text-anchor',i===0?'start':i===P.length-1?'end':'middle');t.setAttribute('fill','#C9D0D3');t.setAttribute('font-family','Karla');t.setAttribute('font-size','12');t.textContent=p.c;
gg.appendChild(h);gg.appendChild(c);gg.appendChild(t);g.appendChild(gg);
if(hover)gg.addEventListener('mouseenter',function(){sel(i)});
gg.addEventListener('focus',function(){sel(i)});gg.addEventListener('click',function(){sel(i)});
gg.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sel(i)}})});
sel(3);
}

/* packing checklist */
var cbs=$$('#lists input'),pbar=$('#pbar'),pprog=$('#pprog');
if(cbs.length&&pbar&&pprog){
var pk=function(){var n=cbs.filter(function(c){return c.checked}).length;pbar.style.width=(n/cbs.length*100)+'%';pprog.textContent=n===cbs.length?'All packed. See you at basecamp!':n+' of '+cbs.length+' packed'};
cbs.forEach(function(c){c.addEventListener('change',pk)});pk();
}

/* booking form: opens WhatsApp with a pre-filled message, nothing is stored or sent to a server */
var fm=$('#fm');
if(fm){
var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};
var fd=$('#fd'),fn=$('#fn'),fp=$('#fp'),er=$('#err');fd.min=iso(new Date());
var bad=function(el,msg){[fn,fp,fd].forEach(function(x){x.removeAttribute('aria-invalid')});if(el){el.setAttribute('aria-invalid','true');el.focus()}er.textContent=msg||''};
fm.addEventListener('submit',function(e){e.preventDefault();
var n=fn.value.trim(),p=fp.value.replace(/\D/g,'');
if(p.length===12&&p.slice(0,2)==='91')p=p.slice(2);else if(p.length===11&&p.charAt(0)==='0')p=p.slice(1);
if(n.length<2)return bad(fn,'Please enter your name.');
if(!/^[6-9]\d{9}$/.test(p))return bad(fp,'Please enter a valid 10-digit Indian mobile number.');
if(fd.value&&fd.value<iso(new Date()))return bad(fd,'Please pick a start date from today onwards.');
bad(null,'');
var msg='Hello Ridgeline, I would like to book a trek.\nName: '+n+'\nMobile: '+p+'\nTrek: '+$('#ft').value+'\nTrekkers: '+$('#fg').value+'\nStart date: '+(fd.value||'flexible')+'\nExperience: '+$('#fx').value;
window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener')});
}
})();
