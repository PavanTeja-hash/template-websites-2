(function(){
var WA='919845072316',$=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};
$('#yr').textContent=new Date().getFullYear();
function anim(from,to,ms,fn){if(reduce){fn(to);return}var t0=null;(function s(t){if(!t0)t0=t;var p=Math.min((t-t0)/ms,1);fn(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(performance.now())}

/* cities */
var C=[['Within Bengaluru',25,'Same day'],['Chennai',350,'2 to 3 days'],['Hyderabad',570,'2 to 3 days'],['Kochi',550,'3 to 4 days'],['Goa',560,'3 to 4 days'],['Pune',840,'3 to 4 days'],['Mumbai',985,'3 to 4 days'],['Ahmedabad',1500,'5 to 6 days'],['Kolkata',1870,'6 to 8 days'],['Delhi NCR',2150,'6 to 8 days']];
var opts=C.map(function(c,i){return '<option value="'+i+'"'+(i===5?' selected':'')+'>'+c[0]+'</option>'}).join('');
$('#qt').innerHTML=opts;$('#et').innerHTML=opts;

/* vehicles: name, capacity cu ft, local fixed, per km */
var V=[['Tata Ace',200,3500,18],['14 ft truck',450,6500,26],['17 ft truck',650,8500,32],['20 ft container',1000,11000,40],['32 ft container',1600,16000,55]];
function pickV(vol){for(var i=0;i<V.length;i++)if(vol<=V[i][1])return i;return V.length-1}

/* inventory */
var ROOMS=[['Living',[['3-seater sofa',35],['2-seater sofa',25],['TV up to 55"',8],['TV unit',15],['Coffee table',8],['Dining table + 4 chairs',40],['Bookshelf',18],['AC (split)',12]]],['Bedroom',[['King bed',45],['Queen bed',35],['Single bed',20],['Mattress',15],['Wardrobe (2 door)',40],['Dressing table',15],['Study table',12],['Office chair',6]]],['Kitchen',[['Double-door fridge',28],['Single-door fridge',18],['Washing machine',15],['Microwave / OTG',4],['Water purifier',3],['Gas stove + cylinder',6],['Utensil cartons',3]]],['Others',[['Boxes / cartons',3],['Suitcases',5],['Bicycle',10],['Plants (large)',6],['Treadmill',30],['Shoe rack',8],['Inverter + battery',6]]]];
var Q={},room=0;
function renderRooms(){$('#rooms').innerHTML=ROOMS.map(function(r,i){var n=r[1].reduce(function(a,it){return a+(Q[it[0]]||0)},0);return '<button class="'+(i===room?'on':'')+'" data-r="'+i+'">'+r[0]+(n?'<b>'+n+'</b>':'')+'</button>'}).join('')}
function renderItems(){$('#items').innerHTML=ROOMS[room][1].map(function(it){var q=Q[it[0]]||0;return '<div class="it'+(q?' has':'')+'"><div><b>'+it[0]+'</b><small>'+it[1]+' cu ft each</small></div><div class="ctr"><button data-k="'+it[0]+'" data-d="-1" aria-label="Remove one '+it[0]+'">&minus;</button><output>'+q+'</output><button data-k="'+it[0]+'" data-d="1" aria-label="Add one '+it[0]+'">+</button></div></div>'}).join('')}
var ALL={};ROOMS.forEach(function(r){r[1].forEach(function(it){ALL[it[0]]=it[1]})});
var invVol=0,shownVol=0;
function invUpdate(){var v=0,c=0,li=[];for(var k in Q){if(!Q[k])continue;v+=ALL[k]*Q[k];c+=Q[k];li.push('<li><span>'+k+'</span><b>'+Q[k]+'</b></li>')}
invVol=Math.round(v*1.15);var from=shownVol;shownVol=invVol;anim(from,invVol,500,function(x){$('#vol').textContent=Math.round(x)});$('#cnt').textContent=c;$('#ilist').innerHTML=li.join('');
if(!c){$('#vn').textContent='Add items to start';$('#vcap').textContent='';$('#cargo').setAttribute('width',0);$('#vnote').textContent='Load fill shows how full the truck will be.';return}
var vi=pickV(invVol),cap=V[vi][1],pct=Math.min(1,invVol/cap);$('#vn').innerHTML='Suggested: <span>'+V[vi][0]+'</span>';$('#vcap').textContent=Math.round(pct*100)+'% full';$('#cargo').setAttribute('width',Math.round(196*pct));
$('#vnote').textContent=pct>.85&&vi<V.length-1?'Close to full. We may send a '+V[vi+1][0]+' for safe stacking.':'Includes 15% extra space for safe packing.'}
$('#rooms').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;room=+b.dataset.r;renderRooms();renderItems()});
$('#items').addEventListener('click',function(e){var b=e.target.closest('button[data-k]');if(!b)return;var k=b.dataset.k;Q[k]=Math.max(0,(Q[k]||0)+(+b.dataset.d));renderRooms();renderItems();invUpdate()});
/* sensible starting list for a 2 BHK */
Q['3-seater sofa']=1;Q['TV up to 55"']=1;Q['Queen bed']=2;Q['Wardrobe (2 door)']=2;Q['Double-door fridge']=1;Q['Washing machine']=1;Q['Boxes / cartons']=25;
renderRooms();renderItems();invUpdate();

/* estimator */
var st={vol:450,floor:0,add:{}};
$$('.tg2').forEach(function(g){var multi=g.hasAttribute('data-multi');g.querySelectorAll('button').forEach(function(b){b.onclick=function(){if(multi){b.classList.toggle('on');if(b.classList.contains('on'))st.add[b.dataset.v]=1;else delete st.add[b.dataset.v]}else{g.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});st[g.dataset.g]=b.dataset.v==='list'?'list':+b.dataset.v}calc()}})});
$('#et').onchange=calc;$('#dv').onchange=calc;
var shown=0;
function calc(){var ci=+$('#et').value,c=C[ci],km=c[1],local=ci===0,vol=st.vol==='list'?Math.max(invVol,80):st.vol,vi=pickV(vol),v=V[vi];
var pack=vol*10,trans=local?v[2]:Math.max(v[2],v[3]*km),lab=vol*5+(st.floor*vol*1.2),ins=local?0:(+$('#dv').value)*.015,add=0;
if(st.add.car)add+=local?3500:9000+km*9;if(st.add.bike)add+=local?1500:3000+km*3;if(st.add.store)add+=2400;if(st.add.unpack)add+=vol*4;
var sub=pack+trans+lab+ins+add,gst=sub*.18,tot=sub+gst;
$('#b1').textContent=inr(pack);$('#b2').textContent=inr(trans);$('#bv').textContent=v[0];$('#b3').textContent=inr(lab);$('#b4').textContent=ins?inr(ins):'Not needed';$('#b5').textContent=add?inr(add):'None';$('#b6').textContent=inr(gst);
$('#r2').textContent=local?'Bengaluru':c[0];$('#rkm').textContent=local?'Local':km.toLocaleString('en-IN')+' km';$('#tt').textContent=c[2];
$('#rng').textContent='Likely range '+inr(tot*.92)+' to '+inr(tot*1.08)+(st.vol==='list'?' · based on your item list ('+vol+' cu ft)':'');
var from=shown;shown=tot;anim(from,tot,600,function(x){$('#tot').textContent=inr(Math.round(x/10)*10)});st._sum=tot}
calc();

/* hero quick bar -> estimator */
$('#qgo').onclick=function(){$('#et').value=$('#qt').value;var hv=$('#qh').value;$$('[data-g=vol] button').forEach(function(b){b.classList.toggle('on',b.dataset.v===hv)});st.vol=+hv;calc();$('#estimate').scrollIntoView({behavior:reduce?'auto':'smooth'})};
$('#uselist').onclick=function(){$$('[data-g=vol] button').forEach(function(b){b.classList.toggle('on',b.dataset.v==='list')});st.vol='list';calc();$('#estimate').scrollIntoView({behavior:reduce?'auto':'smooth'})};
$('#sendlist').addEventListener('click',function(){var li=[];for(var k in Q)if(Q[k])li.push(Q[k]+' x '+k);$('#bm').value='Item list ('+invVol+' cu ft): '+li.join(', ')});
$('#lockp').addEventListener('click',function(){var c=C[+$('#et').value];$('#bto').value=c[0];$('#bm').value=($('#bm').value?$('#bm').value+'\n':'')+'Estimate shown: '+$('#tot').textContent+' ('+$('#bv').textContent+')'});

/* routes table */
$('#rtb').insertAdjacentHTML('beforeend',C.slice(1).map(function(c,i){var vol=450,v=V[pickV(vol)],t=(vol*10+Math.max(v[2],v[3]*c[1])+vol*5+500000*.015)*1.18;return '<div class="rr"><span class="ct"><svg viewBox="0 0 24 24" class="ic"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Bengaluru to '+c[0]+'</span><span class="km">'+c[1].toLocaleString('en-IN')+' km</span><span>'+c[2]+'</span><span class="pr">'+inr(Math.round(t*.92/100)*100)+'</span><button data-ci="'+(i+1)+'">Estimate</button></div>'}).join(''));
$('#rtb').addEventListener('click',function(e){var b=e.target.closest('button[data-ci]');if(!b)return;$('#et').value=b.dataset.ci;calc();$('#estimate').scrollIntoView({behavior:reduce?'auto':'smooth'})});

/* packing layers */
var figs=$$('#stack figure'),lys=$$('.ly');
lys.forEach(function(l){var go=function(){lys.forEach(function(x){x.classList.toggle('act',x===l)});figs.forEach(function(f,i){f.classList.toggle('act',i===+l.dataset.f)})};l.addEventListener('mouseenter',go);l.addEventListener('click',go);l.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});

/* reveal + counters */
function count(b){var to=+b.dataset.c,d=+(b.dataset.d||0),s=b.dataset.s||'';anim(0,to,1500,function(v){b.textContent=(d?v.toFixed(d):Math.round(v).toLocaleString('en-IN'))+s})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');Array.prototype.forEach.call(e.target.querySelectorAll('[data-c]'),count);io.unobserve(e.target)})},{threshold:0,rootMargin:'0px 0px -10% 0px'});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});

/* nav, menu, parallax */
var nav=$('#nav'),mn=$('#mnav'),bg=$('#burg'),par=$$('[data-par]'),tk=false;
bg.onclick=function(){var o=mn.classList.toggle('on');bg.setAttribute('aria-expanded',o)};mn.querySelectorAll('a').forEach(function(a){a.onclick=function(){mn.classList.remove('on');bg.setAttribute('aria-expanded','false')}});
function onScroll(){nav.classList.toggle('sc',scrollY>10);if(!reduce)par.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>innerHeight+100)return;var p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform='translateY('+(p*-(+el.dataset.par))+'px)'});tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* booking -> WhatsApp */
var bd=$('#bd');bd.min=new Date().toISOString().split('T')[0];
$('#bf').addEventListener('submit',function(e){e.preventDefault();var ok=true,ph=$('#bp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
[['bn',$('#bn').value.trim().length>1],['bp',/^[6-9]\d{9}$/.test(ph)]].forEach(function(c){var el=$('#'+c[0]);el.parentNode.classList.toggle('err',!c[1]);if(!c[1]&&ok){el.focus();ok=false}});if(!ok)return;
var v=function(id){return $('#'+id).value.trim()};
var m='Hi Mile & Crate, I want to book a survey.\nName: '+v('bn')+'\nPhone: '+ph+(v('bfr')?'\nFrom: '+v('bfr'):'')+(v('bto')?'\nTo: '+v('bto'):'')+(v('bd')?'\nDate: '+v('bd'):'')+'\nHome: '+v('bh')+(v('bm')?'\nNotes: '+v('bm'):'');
open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank')});
$$('#bn,#bp').forEach(function(i){i.addEventListener('input',function(){i.parentNode.classList.remove('err')})});
})();
