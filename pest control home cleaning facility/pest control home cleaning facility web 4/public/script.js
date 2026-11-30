(function(){
var WA='919840063218',$=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
$$('.yr').forEach(function(e){e.textContent=new Date().getFullYear()});
function anim(from,to,ms,fn){if(reduce){fn(to);return}var t0=null;(function s(t){if(!t0)t0=t;var p=Math.min((t-t0)/ms,1);fn(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(performance.now())}
function press(group,on){group.forEach(function(x){x.classList.toggle('on',x===on);x.setAttribute('aria-pressed',x===on?'true':'false')})}

/* nav + mobile menu (shared by all pages) */
var nav=$('#nav'),mn=$('#mnav'),bg=$('#burg');
function closeMenu(){if(!mn)return;mn.classList.remove('on');bg.setAttribute('aria-expanded','false')}
if(bg&&mn){
bg.addEventListener('click',function(){document.documentElement.style.setProperty('--nb',Math.round(nav.getBoundingClientRect().bottom)+'px');var o=mn.classList.toggle('on');bg.setAttribute('aria-expanded',o?'true':'false');bg.setAttribute('aria-label',o?'Close menu':'Open menu')});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){closeMenu();bg.focus()}});
document.addEventListener('click',function(e){if(mn.classList.contains('on')&&!mn.contains(e.target)&&!bg.contains(e.target))closeMenu()});
addEventListener('resize',function(){if(innerWidth>1100)closeMenu()});
}

/* reveal + counters */
function count(b){var to=+b.dataset.c,d=+(b.dataset.d||0),s=b.dataset.s||'';anim(0,to,1500,function(v){b.textContent=(d?v.toFixed(d):Math.round(v).toLocaleString('en-IN'))+s})}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');Array.prototype.forEach.call(e.target.querySelectorAll('[data-c]'),count);io.unobserve(e.target)})},{threshold:0,rootMargin:'0px 0px -10% 0px'}):null;

var tk=false,par=$$('[data-par]');
function onScroll(){if(nav)nav.classList.toggle('sc',scrollY>20);if(!reduce)par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translateY('+(p*-(+el.dataset.par))+'px)'});tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* everything below is home page only */
if(!$('#sg')){$$('.rv').forEach(function(e){e.classList.add('in')});return}

/* services data: price for 1/2/3/4 BHK */
var S=[
{c:'Pest control',n:'Cockroach & ant control',d:'Odourless gel in kitchen and bathroom hotspots. No need to empty cabinets or leave home.',img:'svc-cockroach',alt:'Technician in protective gear treating a living room sofa',p:[999,1199,1499,1899],t:'2 hrs',o:'0 hrs'},
{c:'Pest control',n:'Termite treatment',d:'Drill-fill-seal injection along walls and woodwork, with a 3-year written warranty.',img:'svc-termite',alt:'Technician in a protective suit spraying treatment indoors',p:[3499,4999,6499,8499],t:'5 hrs',o:'4 hrs'},
{c:'Pest control',n:'Bed bug treatment',d:'Two-visit spray and steam programme for beds, sofas and cupboards, 14 days apart.',img:'svc-bedbug',alt:'White bedding and pillows laid out on a wooden floor',p:[1799,2299,2899,3599],t:'3 hrs',o:'4 hrs'},
{c:'Pest control',n:'Mosquito & rodent control',d:'Larvicide for drains and balconies, bait stations and entry-point sealing for rats.',img:'svc-mosquito',alt:'Technician in a protective suit fogging a living room',p:[1199,1499,1799,2299],t:'2 hrs',o:'1 hr'},
{c:'Deep cleaning',n:'Full home deep clean',d:'Every room, fan, window, cupboard exterior, kitchen and bathroom, with machine scrubbing.',img:'svc-deep-clean',alt:'Two cleaners vacuuming and sweeping a modern living room',p:[3299,4499,5799,7499],t:'6 hrs',o:'0 hrs'},
{c:'Deep cleaning',n:'Kitchen deep clean',d:'Chimney, stove, tiles, cabinets inside and out, and the sink, degreased and sanitised.',img:'svc-kitchen',alt:'Gloved hand cleaning a kitchen stove',p:[1499,1799,2099,2499],t:'3 hrs',o:'0 hrs'},
{c:'Deep cleaning',n:'Bathroom deep clean',d:'Hard-water stains, tile grout, fittings and glass cleaned and descaled. Price per bathroom.',img:'svc-bathroom',alt:'Gloved hand squeegeeing a glass shower screen',p:[599,599,599,599],t:'1.5 hrs',o:'0 hrs',u:'per bathroom'},
{c:'Deep cleaning',n:'Move-in / move-out clean',d:'Empty-home clean including inside cupboards, windows, grills and balconies.',img:'svc-move',alt:'Person vacuuming a wooden floor in a bright room',p:[3799,4999,6299,7999],t:'7 hrs',o:'0 hrs'},
{c:'Specialty',n:'Sofa shampoo',d:'Fabric-safe foam shampoo and extraction, dries in 4 to 6 hours. Price for a 5-seater.',img:'svc-sofa',alt:'Handheld vacuum cleaning a beige sofa',p:[1299,1299,1599,1899],t:'2 hrs',o:'0 hrs'},
{c:'Specialty',n:'Mattress cleaning',d:'UV and steam sanitisation that kills dust mites and lifts sweat stains. Per mattress.',img:'svc-mattress',alt:'Minimalist bedroom with a white mattress',p:[699,699,699,699],t:'1 hr',o:'0 hrs',u:'per mattress'},
{c:'Specialty',n:'Carpet & rug cleaning',d:'Hot-water extraction for carpets and rugs, with spot treatment for stains.',img:'svc-carpet',alt:'Vacuum cleaner on a patterned rug',p:[899,1199,1499,1899],t:'2 hrs',o:'0 hrs'},
{c:'Specialty',n:'Window & glass care',d:'Inside and outside glass, grills, sliding tracks and balcony railings.',img:'svc-window',alt:'Woman wiping an indoor window with a blue cloth',p:[899,1199,1499,1899],t:'2.5 hrs',o:'0 hrs'}];
var PLANS=[['Essential plan',999],['Family plan',1799],['Complete plan',2999]];
var bhk=1,BH=['1 BHK','2 BHK','3 BHK','4 BHK+'];
var IMG=function(n){return 'images/'+n+'.jpg'};
var esc=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')};

/* build cards */
var PLUS='<svg viewBox="0 0 24 24" class="ic" stroke-width="2.4" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
$('#sg').innerHTML=S.map(function(s,i){return '<div class="sc rv" data-tilt="7" data-cat="'+s.c+'" data-i="'+i+'"><div class="ph"><span class="cat">'+s.c+'</span><img src="'+IMG(s.img)+'" alt="'+esc(s.alt)+'" width="800" height="600" loading="lazy"></div><div class="bd"><h3>'+esc(s.n)+'</h3><p>'+s.d+'</p><div class="ft"><div class="pr"><span class="pv">'+inr(s.p[bhk])+'</span><small>'+(s.u||'for '+BH[bhk])+'</small></div><button type="button" class="add" aria-label="Book '+esc(s.n)+'" data-i="'+i+'">'+PLUS+'</button></div></div></div>'}).join('');
var bs=$('#bs');bs.innerHTML=S.map(function(s,i){return '<option value="'+i+'">'+esc(s.n)+'</option>'}).join('')+PLANS.map(function(p,i){return '<option value="p'+i+'">'+p[0]+'</option>'}).join('');

$$('.rv').forEach(function(e){io?io.observe(e):e.classList.add('in')});

/* filter + BHK */
var fb=$$('#flt button'),hb=$$('#bhk button');
fb.forEach(function(b){b.addEventListener('click',function(){press(fb,b);var f=b.dataset.f,k=0;$$('#sg .sc').forEach(function(c){var show=f==='all'||c.dataset.cat===f;c.classList.toggle('hide',!show);if(show&&!reduce&&c.animate){c.animate([{opacity:0,transform:'translateY(24px) scale(.97)'},{opacity:1,transform:'none'}],{duration:500,delay:(k++)*45,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'})}})})});
function setBhk(n){var old=bhk;bhk=n;press(hb,hb[n]);$$('#sg .sc').forEach(function(c){var s=S[+c.dataset.i];var pv=c.querySelector('.pv');anim(s.p[old],s.p[bhk],500,function(v){pv.textContent=inr(Math.round(v))});c.querySelector('.pr small').textContent=s.u||'for '+BH[bhk]});$('#bh').selectedIndex=bhk;setRec(cur,true);est()}
hb.forEach(function(b){b.addEventListener('click',function(){setBhk(+b.dataset.b)})});

/* problem picker */
var cur=0,rec=$('#rec'),cb=$$('#chips button');
function setRec(i,quiet){cur=i;var s=S[i];var ri=$('#ri');ri.src=IMG(s.img);ri.alt=s.alt;$('#rcat').textContent=s.c;$('#rt').textContent=s.n;$('#rd').textContent=s.d;$('#rm1').textContent=s.t;$('#rm2').textContent=s.o;$('#rm3').textContent=inr(s.p[bhk]);$('#rm3').nextElementSibling.textContent=s.u?'From, '+s.u:'From, '+BH[bhk];
if(!quiet&&!reduce){rec.classList.remove('sw');void rec.offsetWidth;rec.classList.add('sw')}}
cb.forEach(function(b){b.addEventListener('click',function(){press(cb,b);setRec(+b.dataset.s)})});setRec(0,true);
$('#rbtn').addEventListener('click',function(){bs.value=String(cur);est()});
$('#sg').addEventListener('click',function(e){var a=e.target.closest('.add');if(!a)return;bs.value=a.dataset.i;est();$('#book').scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(function(){bs.focus({preventScroll:true})},reduce?0:600)});

/* plans toggle */
var yearly=true,tb=$$('#tog button');
var planPrice=function(m){return yearly?Math.round(m*.85):m};
tb.forEach(function(b){b.addEventListener('click',function(){var was=yearly;press(tb,b);yearly=b.dataset.p==='y';if(was===yearly)return;$$('.pc .pr').forEach(function(p){var m=+p.dataset.m,to=yearly?Math.round(m*.85):m,from=yearly?m:Math.round(m*.85),bill=p.nextElementSibling;anim(from,to,500,function(v){p.firstChild.nodeValue=inr(v)});bill.textContent=yearly?inr(Math.round(m*.85*12/10)*10)+' billed yearly':'Billed monthly, cancel anytime'});est()})});
$$('[data-plan]').forEach(function(b){b.addEventListener('click',function(){bs.value='p'+PLANS.map(function(p){return p[0]}).indexOf(b.dataset.plan);est()})});

/* promise marquee (second copy is hidden from screen readers) */
var R=[
['<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>','Names and photos first','Your team\'s names and photos reach you on WhatsApp the evening before the visit.'],
['<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>','Price agreed before we start','If extra rooms or heavy dirt change the price, the team lead tells you first, and you can say no.'],
['<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>','We bring everything','Machines, chemicals, ladders, cloths and shoe covers. You only provide water and power.'],
['<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/>','Photo report after every visit','Before and after photos, what was used, and the next due date, sent on WhatsApp.'],
['<path d="M20 6 9 17l-5-5"/>','Pay after the walk-through','Check the work with the team lead, then pay by UPI. No advance, ever.'],
['<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>','30-day re-service','Pests back or a spot missed within 30 days? We return and fix it free.']];
var card=function(r){return '<div class="rc"><div class="pi"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true">'+r[0]+'</svg></div><h3>'+r[1]+'</h3><p>'+r[2]+'</p></div>'};
$('#rvwi').innerHTML=R.map(card).join('')+R.map(card).join('').replace(/class="rc"/g,'class="rc" aria-hidden="true"');

/* booking estimate + form */
function est(){var v=bs.value,h=$('#bh').selectedIndex,p;if(v.charAt(0)==='p'){var m=PLANS[+v.slice(1)][1];p=inr(planPrice(m))+' /month'+(yearly?', billed yearly':'')}else{var s=S[+v];p=inr(s.p[h])+(s.u?' '+s.u:'')}$('#bpr').textContent=p}
bs.addEventListener('change',est);$('#bh').addEventListener('change',function(){var n=$('#bh').selectedIndex;if(n!==bhk)setBhk(n)});est();
var bd=$('#bd'),d0=new Date(),today=d0.getFullYear()+'-'+('0'+(d0.getMonth()+1)).slice(-2)+'-'+('0'+d0.getDate()).slice(-2);bd.min=today;
$('#bf').addEventListener('submit',function(e){e.preventDefault();var ok=true,ph=$('#bp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
[['bn',$('#bn').value.trim().length>1],['bp',/^[6-9]\d{9}$/.test(ph)],['bd',!!bd.value&&bd.value>=today]].forEach(function(c){var el=$('#'+c[0]);el.parentNode.classList.toggle('err',!c[1]);el.setAttribute('aria-invalid',c[1]?'false':'true');if(!c[1]&&ok){el.focus();ok=false}});if(!ok)return;
var m='Hi Kosha, I want to book.\nService: '+bs.options[bs.selectedIndex].text+'\nHome: '+$('#bh').value+'\nDate: '+bd.value+'\nSlot: '+document.querySelector('input[name=sl]:checked').value+($('#ba').value.trim()?'\nArea: '+$('#ba').value.trim():'')+'\nName: '+$('#bn').value.trim()+'\nPhone: '+ph+'\nEstimate: '+$('#bpr').textContent;
var url='https://wa.me/'+WA+'?text='+encodeURIComponent(m);var w=open(url,'_blank','noopener');if(!w)location.href=url});
$$('#bn,#bp,#bd').forEach(function(i){i.addEventListener('input',function(){i.parentNode.classList.remove('err');i.setAttribute('aria-invalid','false')})});

/* ===== cursor interactions (mouse only, motion allowed) ===== */
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine&&!reduce){
var ha=$('.hv .a'),hb2=$('.hv .b'),bk=$('.bk');
$('.hero').addEventListener('mousemove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;ha.style.translate=(x*-14)+'px '+(y*-10)+'px';hb2.style.translate=(x*18)+'px '+(y*14)+'px';bk.style.translate=(x*30)+'px '+(y*22)+'px'});
$('.hero').addEventListener('mouseleave',function(){ha.style.translate=hb2.style.translate=bk.style.translate='0 0'});
document.addEventListener('mousemove',function(e){var t=e.target.closest&&e.target.closest('[data-tilt]');if(!t)return;var r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,a=+t.dataset.tilt;
t.style.setProperty('--mx',px*100+'%');t.style.setProperty('--my',py*100+'%');t.style.transition='transform .15s ease-out,box-shadow .45s';t.style.transform='perspective(900px) rotateX('+((.5-py)*a)+'deg) rotateY('+((px-.5)*a)+'deg) translateY(-6px)'});
document.addEventListener('mouseout',function(e){var t=e.target.closest&&e.target.closest('[data-tilt]');if(!t||t.contains(e.relatedTarget))return;t.style.transition='transform .6s cubic-bezier(.2,.7,.2,1),box-shadow .45s';t.style.transform=''});
$$('.st').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
var pk=$('.pick');pk.addEventListener('mousemove',function(e){var r=pk.getBoundingClientRect();pk.style.setProperty('--mx',(e.clientX-r.left)+'px');pk.style.setProperty('--my',(e.clientY-r.top)+'px')});
$$('.btn,.chips button,.sc .add').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.25)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'});b.addEventListener('mouseleave',function(){b.style.translate='0 0'})});
var band=$('.band'),bimg=$('.band>img');band.addEventListener('mousemove',function(e){var r=band.getBoundingClientRect();bimg.style.translate=(((e.clientX-r.left)/r.width-.5)*-30)+'px 0'});band.addEventListener('mouseleave',function(){bimg.style.translate='0 0'});
}
})();
