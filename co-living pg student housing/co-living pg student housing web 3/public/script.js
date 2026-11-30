(function(){
var WA='919822041870',fmt=function(n){return '₹'+n.toLocaleString('en-IN')};
var nav=document.getElementById('nav');addEventListener('scroll',function(){nav.classList.toggle('sc',scrollY>30)},{passive:true});
var nl=document.getElementById('nl');document.getElementById('burg').onclick=function(){nl.classList.toggle('on')};
nl.querySelectorAll('a').forEach(function(a){a.onclick=function(){nl.classList.remove('on')}});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll('.rv').forEach(function(e){io.observe(e)})}else{document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')})}

/* plan toggle */
document.querySelectorAll('.tog button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.tog button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var p=b.dataset.plan;document.querySelectorAll('.pr').forEach(function(el){el.innerHTML=fmt(+el.dataset[p])+'<small> /month'+(p==='s'?', billed per semester':'')+'</small>'});if(window.gsap)gsap.fromTo('.pr',{yPercent:70,opacity:0},{yPercent:0,opacity:1,stagger:.06,duration:.6,ease:'power3.out'})}});

/* estimator */
var st={who:'Student',room:11200,meal:0,add:{}};
document.querySelectorAll('.ch').forEach(function(g){var k=g.dataset.g,multi=g.hasAttribute('data-multi');g.querySelectorAll('button').forEach(function(b){b.onclick=function(){if(multi){b.classList.toggle('on');if(b.classList.contains('on'))st.add[b.textContent]=+b.dataset.v;else delete st.add[b.textContent]}else{g.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');st[k]=k==='who'?b.dataset.v:+b.dataset.v}calc()}})});
var dur=document.getElementById('dur');dur.oninput=calc;
var totEl=document.getElementById('tot');function tw(t){if(!window.gsap||!totEl.dataset.v){totEl.textContent=fmt(t);totEl.dataset.v=t;return}var o={v:+totEl.dataset.v};totEl.dataset.v=t;gsap.to(o,{v:t,duration:.7,ease:'power3.out',onUpdate:function(){totEl.textContent=fmt(Math.round(o.v/10)*10)}});gsap.fromTo(totEl,{scale:1.12,color:'#D9653B'},{scale:1,color:'#F4ECDF',duration:.7,ease:'power3.out'})}
function calc(){var m=+dur.value,ad=0;for(var k in st.add)ad+=st.add[k];var base=st.room+st.meal+ad,d=m>=12?.08:m>=6?.05:0,t=Math.round(base*(1-d)/10)*10;
document.getElementById('durv').textContent=m+(m>1?' months':' month');
tw(t);
document.getElementById('disc').textContent=d?'Includes '+(d*100)+'% discount for '+(m>=12?'12':'6')+'+ months':'Stay 6+ months to save 5%';
document.getElementById('b1').textContent=fmt(st.room);document.getElementById('b2').textContent=(st.meal<0?'- ':'')+fmt(Math.abs(st.meal));document.getElementById('b3').textContent=fmt(ad);document.getElementById('b4').textContent=fmt(st.room);
st.total=t;st.m=m}
calc();
document.getElementById('estbook').onclick=function(){var rn=document.querySelector('[data-g=room] .on').textContent,mn=document.querySelector('[data-g=meal] .on').textContent,ad=Object.keys(st.add).join(', ')||'None';
open('https://wa.me/'+WA+'?text='+encodeURIComponent('Hi Nestora, I used the rent estimator.\nI am a: '+st.who+'\nRoom: '+rn+'\nMeals: '+mn+'\nAdd-ons: '+ad+'\nStay: '+st.m+' months\nEstimated rent: '+fmt(st.total)+'/month\nPlease lock this price for me.'),'_blank')};

/* menu */
var M=[['Kanda poha, chai','Chapati, dal tadka, aloo gobi, rice','Masala dosa, sambar, chutney'],['Idli, sambar','Rajma chawal, salad, curd','Pav bhaji, pulao'],['Upma, banana','Chicken curry or paneer, roti, rice','Veg biryani, raita'],['Aloo paratha, curd','Varan bhaat, bhindi, papad','Chole, puri, jeera rice'],['Misal pav','Kadhi pakora, roti, rice','Egg curry or mushroom masala, roti'],['Sabudana khichdi','Puran poli, amti, rice (special thali)','Pasta night, garlic bread'],['Chole bhature','Chicken or veg biryani, gulab jamun','Light khichdi, kadhi, papad']];
var T=['7:30 to 9:30 am','12:30 to 2:30 pm','8:00 to 10:30 pm'],N=['Breakfast','Lunch','Dinner'],menu=document.getElementById('menu');
function show(i){menu.innerHTML=M[i].map(function(d,j){return '<div class="ml"><span class="t">'+N[j]+'</span><span class="d">'+d+'</span><span class="tm">'+T[j]+'</span></div>'}).join('');if(window.gsap)gsap.from('#menu .ml',{x:60,opacity:0,stagger:.08,duration:.55,ease:'power3.out'})}
document.querySelectorAll('#days button').forEach(function(b,i){b.onclick=function(){document.querySelectorAll('#days button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');show(i)}});show(0);

/* drawer */
var dr=document.getElementById('dr'),ov=document.getElementById('ov'),fr=document.getElementById('fr'),fd=document.getElementById('fd');
fd.min=new Date().toISOString().split('T')[0];
function op(room){if(room)fr.value=room;dr.classList.add('on');ov.classList.add('on');dr.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';window._lenis&&_lenis.stop();setTimeout(function(){document.getElementById('fn').focus()},300)}
function cl(){dr.classList.remove('on');ov.classList.remove('on');dr.setAttribute('aria-hidden','true');document.body.style.overflow='';window._lenis&&_lenis.start()}
document.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){op(b.dataset.room)}});
ov.onclick=cl;document.getElementById('x').onclick=cl;addEventListener('keydown',function(e){if(e.key==='Escape')cl()});
document.getElementById('bf').onsubmit=function(e){e.preventDefault();var v=function(id){return document.getElementById(id).value};
var msg='Hi Nestora, I want to book a free visit.\nName: '+v('fn')+'\nPhone: '+v('fp')+'\nLocation: '+v('fl')+'\nRoom: '+v('fr')+'\nFor: '+v('fg')+'\nDate: '+v('fd')+(v('fc')?'\nCollege/Company: '+v('fc'):'');
open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');cl()};
})();
