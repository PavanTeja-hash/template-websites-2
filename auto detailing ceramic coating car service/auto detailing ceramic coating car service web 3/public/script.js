(function(){
'use strict';
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches;
var WA='919415062873';
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};

var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* open / closed, in India time. Mon-Sat 9 am-7 pm, Sun 10 am-4 pm */
function ist(){var n=new Date(),u=n.getTime()+n.getTimezoneOffset()*6e4;return new Date(u+5.5*36e5)}
var now=ist(),d=now.getDay(),m=now.getHours()*60+now.getMinutes(),op=d===0?(m>=600&&m<960):(m>=540&&m<1140);
var st=$('#st'),stt=$('#stt');if(st&&stt){st.classList.toggle('cl',!op);stt.textContent=op?'Open now':'Closed now'}
var td=$('#hrs [data-d="'+d+'"]');if(td){td.classList.add('td');td.setAttribute('aria-current','date')}

/* reveals */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* mobile nav */
var mn=$('#mnav'),bg=$('#burg');
if(mn&&bg){
  var setNav=function(open,refocus){mn.classList.toggle('on',open);bg.setAttribute('aria-expanded',open?'true':'false');bg.setAttribute('aria-label',open?'Close menu':'Open menu');document.body.style.overflow=open?'hidden':'';if(open){var f=mn.querySelector('a');if(f)f.focus()}else if(refocus)bg.focus()};
  bg.addEventListener('click',function(){setNav(!mn.classList.contains('on'),true)});
  $$('#mnav a').forEach(function(a){a.addEventListener('click',function(){setNav(false,false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on'))setNav(false,true)});
  addEventListener('resize',function(){if(innerWidth>860&&mn.classList.contains('on'))setNav(false,false)});
}

/* magnetic buttons (subtle) */
if(hover&&!reduce)$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.15)+'px '+((e.clientY-r.top-r.height/2)*.22)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});

/* booking form helpers */
var fs=$('#fs');
var pickService=function(name){if(!fs)return;name=name.toLowerCase().replace('&','and');for(var i=0;i<fs.options.length;i++)if(fs.options[i].text.toLowerCase()===name){fs.selectedIndex=i;return}};
var goBook=function(){var b=$('#book');if(!b)return;b.scrollIntoView({behavior:reduce?'auto':'smooth'});setTimeout(function(){var n=$('#fn');if(n)n.focus({preventScroll:true})},reduce?0:600)};

/* price bar. Rows: service, columns: [hatch, sedan, SUV, large SUV]. Petrol prices incl. GST. */
var P=[[2799,3299,3899,4699],[3699,4299,4999,5899],[5499,6299,7299,8499],[1999,2299,2599,2999],[1999,2399,2799,3299],[3499,3999,4799,5499]];
var T=['ready in 4 hours','ready in 6 hours','ready next day','ready in 3 hours','ready in 4 hours','ready next day'];
var barF=$('#bar');
if(barF){
  var bar=function(){var c=+$('#bc').value,f=+$('#bf').value,s=+$('#bs').value,p=P[s][c];if(s<3){if(f===1)p*=1.1;if(f===2)p*=.7}p=Math.round(p/10)*10-1;$('#bp').textContent=inr(p);$('#bt').textContent=T[s];return p};
  ['#bc','#bf','#bs'].forEach(function(s){$(s).addEventListener('change',bar)});bar();
  barF.addEventListener('submit',function(e){e.preventDefault();bar();pickService($('#bs').selectedOptions[0].text);var car=$('#fcar');if(car&&!car.value)car.placeholder=$('#bc').selectedOptions[0].text.split(' (')[0]+', '+$('#bf').selectedOptions[0].text;goBook()});
}

/* packages */
var pg=$('#pg');
if(pg){
  var K=[{n:'Basic',h:'Basic service',k:'Every 5,000 km or 6 months',i:[1,1,1,1,0,0,0,0]},{n:'Standard',h:'Standard service',k:'Every 10,000 km or 1 year',i:[1,1,1,1,1,1,0,0]},{n:'Comprehensive',h:'Comprehensive service',k:'Every 20,000 km or 2 years',i:[1,1,1,1,1,1,1,1]}];
  var Lx=['Engine oil replacement','Oil filter replacement','40-point inspection','Foam wash and vacuum','Air filter replacement','Brake cleaning and adjustment','AC filter and coolant replacement','Spark plugs and throttle body cleaning'];
  var tick='<svg viewBox="0 0 24 24" class="ic" stroke-width="2.4" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',cross='<svg viewBox="0 0 24 24" class="ic" stroke-width="2.4" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var pc=0,CN=['hatchback','sedan','SUV'];
  var pk=function(){pg.innerHTML='';K.forEach(function(x,j){var a=document.createElement('article');a.className='pc'+(j===1?' mid':'');var h='<span class="nm">'+x.n+'</span><h3>'+x.h+'</h3><span class="km">'+x.k+'</span><div class="pr">'+inr(P[j][pc])+' <small>incl. GST, '+CN[pc]+'</small></div><ul>';Lx.forEach(function(l,q){h+='<li'+(x.i[q]?'':' class="no"')+'>'+(x.i[q]?tick:cross)+'<span>'+(x.i[q]?'':'<span class="sr">Not included: </span>')+l+'</span></li>'});h+='</ul><a href="#book" class="btn '+(j===1?'btn-o':'btn-l')+'" data-s="'+x.h+'">Book '+x.n.toLowerCase()+'</a>';a.innerHTML=h;pg.appendChild(a)});
    $$('#pg .btn').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();pickService(b.getAttribute('data-s'));goBook()})})};
  $$('#ptg button').forEach(function(b){b.addEventListener('click',function(){pc=+b.getAttribute('data-c');$$('#ptg button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false')});pk()})});pk();
}

/* booking form: validates, then opens WhatsApp with a pre-filled message. Nothing is stored. */
var fm=$('#fm');
if(fm){
  var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};
  var fd=$('#fd'),er=$('#err');fd.min=iso(now);
  var bad=function(el,msg){$$('#fm .inp').forEach(function(i){i.removeAttribute('aria-invalid')});er.textContent=msg;if(el){el.setAttribute('aria-invalid','true');el.focus()}};
  fm.addEventListener('submit',function(e){e.preventDefault();var n=$('#fn').value.trim(),p=$('#fp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),dt=fd.value,tm=$('#ft').value;
    if(n.length<2)return bad($('#fn'),'Please enter your name.');
    if(!/^[6-9]\d{9}$/.test(p))return bad($('#fp'),'Please enter a valid 10-digit mobile number.');
    if(!dt||dt<iso(now))return bad(fd,'Please choose today or a later date.');
    var sun=new Date(dt+'T12:00:00').getDay()===0;
    if(sun&&$('#ft').selectedIndex!==1&&$('#ft').selectedIndex!==2)return bad($('#ft'),'On Sundays we are open 10 am to 4 pm. Please pick the 11 am – 1 pm or 1 – 3 pm slot.');
    bad(null,'');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent('Hello Gearwise, I would like to book a service.\nName: '+n+'\nMobile: '+p+'\nCar: '+($('#fcar').value.trim()||'not given')+'\nService: '+fs.value+'\nDate: '+dt+'\nTime: '+tm+'\nPickup and drop: '+($('#fpk').checked?'Yes':'No')),'_blank','noopener')});
}
})();
