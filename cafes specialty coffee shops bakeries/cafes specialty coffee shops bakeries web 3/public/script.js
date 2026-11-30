(function(){
var WA='919823061482',$=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
$('#yr').textContent=new Date().getFullYear();
function anim(from,to,ms,fn){if(reduce){fn(to);return}var t0=null;(function s(t){if(!t0)t0=t;var p=Math.min((t-t0)/ms,1);fn(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(performance.now())}
var IMG=function(f){return 'images/'+f+'.jpg'};
function go(u){var w=window.open(u,'_blank','noopener');if(!w)location.href=u}

/* loader: wait for hero video (max 2.2s) */
var ld=$('#ld'),hv=$('#hv'),gone=false;requestAnimationFrame(function(){$('#ldb').style.width='70%'});
function hide(){if(gone)return;gone=true;$('#ldb').style.width='100%';setTimeout(function(){ld.classList.add('gone');$('.hero').classList.add('in');$('.hero h1').classList.add('in')},350)}
hv.addEventListener('canplay',hide);setTimeout(hide,2200);if(reduce){hv.removeAttribute('autoplay');hv.pause()}

/* open / closed (IST) */
function ist(){var n=new Date(),u=n.getTime()+n.getTimezoneOffset()*6e4;return new Date(u+5.5*36e5)}
var now=ist(),mins=now.getHours()*60+now.getMinutes(),isOpen=mins>=450&&mins<1110;
$('#st').classList.toggle('cl',!isOpen);$('#stt').textContent=isOpen?'Open now':'Opens 7:30 am';$('#sunst').textContent=isOpen?'Open now':'Closed now, opens 7:30 am';

/* hero: video reel panel, cursor tilt, parallax */
var hero=$('.hero'),hp=$('#hp'),hpan=$('#hpan'),hpol=$('#hpol'),hbad=$('#hbad'),hvs=$$('#hpan video'),hts=$$('.htab'),hnames=['Espresso','Pour-over','Fresh bakes'],hi=0,ht;
function ld2(v){if(!v.getAttribute('src')&&v.dataset.src){v.src=v.dataset.src;v.preload='auto'}}
function setH(i){hi=i;hvs.forEach(function(v,k){if(k===i){ld2(v);try{v.currentTime=0}catch(e){}var p=v.play();if(p&&p.catch)p.catch(function(){});v.classList.add('on')}else{v.classList.remove('on');setTimeout(function(){if(!v.classList.contains('on'))v.pause()},1300)}});
hts.forEach(function(t,k){t.classList.remove('on');t.setAttribute('aria-selected',k===i);if(k===i){void t.offsetWidth;t.classList.add('on')}});
var n=$('#hnow');n.style.opacity=0;setTimeout(function(){n.textContent=hnames[i];n.style.opacity=1},300);
clearTimeout(ht);if(!reduce){ht=setTimeout(function(){setH((hi+1)%3)},6000);setTimeout(function(){ld2(hvs[(i+1)%3])},2500)}}
hts.forEach(function(t,k){t.onclick=function(){setH(k)}});
if(!reduce)ht=setTimeout(function(){setH(1)},6000),setTimeout(function(){ld2(hvs[1])},2500);
if(!reduce&&matchMedia('(hover:hover)').matches){hero.addEventListener('mousemove',function(e){var r=hp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;x=Math.max(-.8,Math.min(.8,x));y=Math.max(-.8,Math.min(.8,y));
hpan.style.transform='rotateY('+(x*7)+'deg) rotateX('+(-y*5)+'deg)';hpan.style.setProperty('--mx',(x+.5)*100+'%');hpan.style.setProperty('--my',(y+.5)*100+'%');hpol.style.translate=(x*-30)+'px '+(y*-24)+'px';hbad.style.translate=(x*22)+'px '+(y*18)+'px'});
hero.addEventListener('mouseleave',function(){hpan.style.transform='';hpol.style.translate=hbad.style.translate=''})}
function heroScroll(){if(reduce)return;var y=scrollY;if(y>innerHeight*1.2)return;hp.style.translate='0 '+(y*.1)+'px';hvs.forEach(function(v){v.style.translate='0 '+(y*.06)+'px'})}

/* lazy videos: load + play in view, pause out of view */
var vio=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(!v.src&&v.dataset.src){v.src=v.dataset.src;v.addEventListener('loadeddata',function(){v.classList.add('on')},{once:true})}if(!reduce){var p=v.play();if(p&&p.catch)p.catch(function(){})}}else if(!v.paused)v.pause()})},{rootMargin:'200px 0px'}):null;
$$('video.lz').forEach(function(v){v.classList.add('vid');vio?vio.observe(v):(v.src=v.dataset.src)});

/* story reel: active step swaps the video */
var rv=$$('#reel video'),stps=$$('.stp'),curS=-1;
function setReel(i){if(i===curS)return;curS=i;rv.forEach(function(v,j){var on=j===i;v.classList.toggle('act',on);if(on){if(!v.src)v.src=v.dataset.src;if(!reduce){var p=v.play();if(p&&p.catch)p.catch(function(){})}}else v.pause()});stps.forEach(function(s,j){s.classList.toggle('act',j===i)});$('#cnt').textContent='0'+(i+1)+' / 04'}
var reelIO=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(curS<0)setReel(0);else{var v=rv[curS];if(!reduce&&v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}}}else rv.forEach(function(v){v.pause()})})}):null;
if(reelIO)reelIO.observe($('#reel'));else setReel(0);
if(!reduce)setInterval(function(){if(innerWidth<=1000&&curS>=0){var r=$('#reel').getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)setReel((curS+1)%4)}},5000);

/* menu */
var M=[[[['menu-flat-white','Cappuccino with latte art on a black saucer','Flat white','Double ristretto, velvet milk',220,'Bestseller'],['menu-cold-brew','Glass of iced coffee with cream','Coconut cold brew','18-hour brew, tender coconut water',260,'Goa special'],['menu-jaggery-latte','Latte with heart-shaped art in a blue cup','Jaggery latte','Palm jaggery, cinnamon, oat milk',240,'']],[['Espresso','Double shot, house blend',160],['Pour-over','Single origin, V60 or Chemex',280],['Cortado','Equal parts espresso and milk',200],['Iced Spanish latte','Condensed milk, cold milk',250],['Hot chocolate','70% Kerala cacao',230],['Kokum cooler','No caffeine, very Goa',180]]],
[[['menu-croissant','Fresh croissants served with a cup of coffee','Butter croissant','72-hour laminated, French butter',180,'7:30 batch'],['menu-cinnamon-roll','Homemade cinnamon rolls on parchment paper','Cinnamon roll','Brown butter, cream cheese glaze',210,'9:00 batch'],['menu-avocado-toast','Avocado toast with a breakfast spread','Sourdough loaf','Wild yeast, 36-hour ferment',320,'Take home']],[['Pain au chocolat','Dark chocolate batons',200],['Almond croissant','Twice baked, frangipane',240],['Banana bread','Brown butter, walnuts',170],['Bebinca slice','Goan layered coconut cake',190],['Olive focaccia','Rosemary, sea salt',220],['Cardamom bun','Swedish style, Indian spice',190]]],
[[['menu-avocado-toast','Avocado toast and breakfast spread styled on a table','Avocado sourdough','Chilli crunch, feta, lime',420,'Bestseller'],['menu-croissant','Croissants and coffee on a breakfast table','Croissant breakfast','Eggs your way, croissant, coffee',480,'Combo'],['menu-cinnamon-roll','Cinnamon rolls fresh from the oven','Sweet morning box','Three bakes and two flat whites',650,'For two']],[['Shakshuka','Eggs in tomato, sourdough',380],['Chorizo pao','Goan chorizo, toasted poi bread',360],['Acai bowl','Granola, banana, local honey',390],['Mushroom toast','Garlic, thyme, ricotta',360],['Big Goan breakfast','Eggs, chouriço, beans, poi',520],['Granola parfait','House granola, yoghurt, fruit',290]]]];
function setMenu(t){var d=M[t];$('#mg').innerHTML=d[0].map(function(m){return '<div class="mi mfade"><div class="ph"><img src="'+IMG(m[0])+'" alt="'+m[1]+'" width="720" height="900" loading="lazy">'+(m[5]?'<span class="tg">'+m[5]+'</span>':'')+'</div><div class="row"><h3>'+m[2]+'</h3><span class="pr">'+inr(m[4])+'</span></div><p>'+m[3]+'</p></div>'}).join('');
$('#ml').innerHTML=d[1].map(function(m){return '<div class="mfade"><span>'+m[0]+'<small>'+m[1]+'</small></span><b>'+inr(m[2])+'</b></div>'}).join('')}
$$('#tabs button').forEach(function(b){b.onclick=function(){$$('#tabs button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});setMenu(+b.dataset.t)}});setMenu(0);

/* bake schedule (live from IST) */
var B=[[450,'7:30','Butter croissants','Pain au chocolat too'],[540,'9:00','Cinnamon rolls','And cardamom buns'],[630,'10:30','Sourdough loaves','Sliced to order'],[720,'12:00','Focaccia','Rosemary and olive'],[900,'3:00','Banana bread','For the afternoon slump']];
var nextI=-1;B.forEach(function(b,i){if(nextI<0&&mins<b[0])nextI=i});
$('#batches').innerHTML=B.map(function(b,i){var st=!isOpen&&mins>=1110?'<span class="s">Tomorrow</span>':(mins>=b[0]&&mins<b[0]+120?'<span class="s out">Warm now</span>':(i===nextI?'<span class="s next">In '+Math.max(1,b[0]-mins)+' min</span>':(mins>=b[0]?'<span class="s">Sold out soon</span>':'<span class="s">Later</span>')));return '<div class="bt rv"><span class="t">'+b[1]+'</span><div><b>'+b[2]+'</b><small>'+b[3]+'</small></div>'+st+'</div>'}).join('');
$('#bkl').textContent=nextI>=0&&isOpen?'Next batch: '+B[nextI][2].toLowerCase()+' at '+B[nextI][1]:'Out of the oven';

/* beans */
var BN=[['Baba Budan','Chikmagalur · Washed','#9C4A2E',['Dark chocolate','Orange peel','Brown sugar'],650,'Espresso'],['Ratnagiri Estate','Chikmagalur · Natural','#B36B2C',['Blueberry','Jaggery','Red wine'],720,'Filter'],['Mango Tree Blend','House blend · Medium','#5E3B26',['Cocoa','Caramel','Toasted nuts'],590,'Milk drinks']];
var bq=[0,0,0];
$('#bg').innerHTML=BN.map(function(b,i){return '<div class="bn rv'+(i?' d'+i:'')+'"><div class="ph"><img src="'+IMG('beans')+'" alt="Freshly roasted coffee beans being scooped into bags" width="720" height="495" loading="lazy"><span class="bdg" data-col="'+b[2]+'">Best for<br>'+b[5]+'</span></div><div class="bd"><h3>'+b[0]+'</h3><span class="org">'+b[1]+'</span><div class="notes">'+b[3].map(function(n){return '<span>'+n+'</span>'}).join('')+'</div><div class="ft"><span class="pr">'+inr(b[4])+' <small>/ 250 g</small></span><div class="qty"><button data-i="'+i+'" data-d="-1" aria-label="Remove one '+b[0]+'">&minus;</button><output>0</output><button data-i="'+i+'" data-d="1" aria-label="Add one '+b[0]+'">+</button></div></div></div></div>'}).join('');
$$('.bdg').forEach(function(s){s.style.background=s.dataset.col});
var bagT=0;
$('#bg').addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;var i=+b.dataset.i;bq[i]=Math.max(0,bq[i]+(+b.dataset.d));b.parentNode.querySelector('output').textContent=bq[i];var n=bq.reduce(function(a,c){return a+c},0),t=bq.reduce(function(a,c,j){return a+c*BN[j][4]},0);$('#bagn').textContent=n+(n===1?' bag':' bags');var f=bagT;bagT=t;anim(f,t,400,function(v){$('#bagt').textContent=inr(v)})});
$('#bagbtn').addEventListener('click',function(){var items=BN.map(function(b,i){return bq[i]?bq[i]+' x '+b[0]+' (250 g)':''}).filter(Boolean);var m='Hi Tide & Tamp, I would like to order beans:\n'+(items.length?items.join('\n'):'Please suggest something for me')+'\nTotal: '+inr(bagT)+'\nWhole bean or ground for: ';go('https://wa.me/'+WA+'?text='+encodeURIComponent(m))});

/* promises */
var VQ=[['Beans roasted on Tuesday and never sold more than four weeks after roast.','Fresh beans'],['Every shot dialled in each morning before the gate opens.','Dialled in daily'],['Croissants laminated by hand over three days with French butter.','The bakehouse'],['No flavour syrups. Jaggery, coconut and cacao from India instead.','No syrups'],['Walk-ins always welcome. Reservations held for 15 minutes.','Walk-ins welcome'],['A quiet indoor room with Wi-Fi for anyone who needs to work.','Laptop friendly']]
var vc=function(v){return '<div class="vc"><span>'+v[1]+'</span><p>'+v[0]+'</p></div>'};$('#vq').innerHTML=VQ.map(vc).join('')+VQ.map(vc).join('').replace(/class="vc"/g,'class="vc" aria-hidden="true"');

/* hours */
var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],td=now.getDay();
$('#hours').innerHTML=D.map(function(d,i){return '<div class="'+(i===td?'today':'')+'"><span>'+d+(i===td?' (today)':'')+(i===2?' · roast day':'')+'</span><span>7:30 am to 6:30 pm</span></div>'}).join('');

/* reveal + counters */
function count(b){var to=+b.dataset.c,d=+(b.dataset.d||0),s=b.dataset.s||'';anim(0,to,1500,function(v){b.textContent=(d?v.toFixed(d):Math.round(v))+s})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');Array.prototype.forEach.call(e.target.querySelectorAll('[data-c]'),count);io.unobserve(e.target)})},{threshold:0,rootMargin:'0px 0px -10% 0px'});$$('.rv,.rvh').forEach(function(e){io.observe(e)})}else $$('.rv,.rvh').forEach(function(e){e.classList.add('in')});

/* scroll: nav, hero, parallax, story steps */
var nav=$('#nav'),ly=0,par=$$('[data-par]'),tk=false;
function onScroll(){var y=scrollY;var past=y>innerHeight*.25;nav.classList.toggle('sc',past);if(y>innerHeight&&y>ly+4)nav.classList.add('hid');else if(y<ly-4)nav.classList.remove('hid');ly=y;heroScroll();
if(!reduce)par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translateY('+(p*-(+el.dataset.par))+'px)'});
if(innerWidth>1000&&curS>=0){var best=curS;stps.forEach(function(s,i){var r=s.getBoundingClientRect();if(r.top<innerHeight*.55&&r.bottom>innerHeight*.35)best=i});setReel(best)}tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* menu toggle */
var mn=$('#mnav'),bg=$('#burg');function menu(o){mn.classList.toggle('on',o);nav.classList.toggle('mo',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
bg.onclick=function(){menu(!mn.classList.contains('on'))};mn.querySelectorAll('a').forEach(function(a){a.onclick=function(){menu(false)}});addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){menu(false);bg.focus()}});

/* magnetic buttons */
if(fine&&!reduce)$$('.mgn').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.25)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'});b.addEventListener('mouseleave',function(){b.style.translate='0 0'})});

/* reservation -> WhatsApp */
var rd=$('#rd'),p2=function(n){return (n<10?'0':'')+n},t0=ist();rd.min=t0.getFullYear()+'-'+p2(t0.getMonth()+1)+'-'+p2(t0.getDate());
$('#rf').addEventListener('submit',function(e){e.preventDefault();var ok=true,ph=$('#rp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
[['rn',$('#rn').value.trim().length>1],['rp',/^[6-9]\d{9}$/.test(ph)],['rd',!!rd.value]].forEach(function(c){var el=$('#'+c[0]);el.parentNode.classList.toggle('err',!c[1]);if(!c[1]&&ok){el.focus();ok=false}});if(!ok)return;
var m='Hi Tide & Tamp, I would like to reserve a table.\nName: '+$('#rn').value.trim()+'\nPhone: '+ph+'\nDate: '+rd.value+'\nTime: '+$('#rt').value+'\nGuests: '+$('#rg').value+'\nSeating: '+document.querySelector('input[name=seat]:checked').value;
go('https://wa.me/'+WA+'?text='+encodeURIComponent(m))});
$$('#rn,#rp,#rd').forEach(function(i){i.addEventListener('input',function(){i.parentNode.classList.remove('err')})});
})();
