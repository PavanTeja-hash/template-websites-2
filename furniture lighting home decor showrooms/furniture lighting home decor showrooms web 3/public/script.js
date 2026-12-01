(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches,WA='919829054310';
$('#yr').textContent=new Date().getFullYear();
var P=function(n){return 'images/'+n+'.jpg'};

/* open / closed (IST): closed Tuesday */
function ist(){var n=new Date(),u=n.getTime()+n.getTimezoneOffset()*6e4;return new Date(u+5.5*36e5)}
var now=ist(),d=now.getDay(),m=now.getHours()*60+now.getMinutes(),o=d===0?660:630,c=(d===6||d===0)?1260:1230,op=d!==2&&m>=o&&m<c;
$('#st').classList.toggle('cl',!op);$('#stt').textContent=op?'Open now':'Closed now';
var td=$('#hrs [data-d="'+d+'"]');if(td)td.classList.add('td');

/* reveals */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});
setTimeout(function(){$$('.rv').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* nav */
var nav=$('#nav');addEventListener('scroll',function(){nav.classList.toggle('sc',scrollY>60)},{passive:true});
var mn=$('#mnav'),bg=$('#burg');
function menu(o){mn.classList.toggle('on',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
bg.onclick=function(){menu(!mn.classList.contains('on'))};$$('#mnav a').forEach(function(a){a.onclick=function(){menu(false)}});
addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){menu(false);bg.focus()}});

/* cursor: hero spotlight + magnetic buttons */
if(hover&&!reduce){
$$('.lit').forEach(function(l){l.addEventListener('mousemove',function(e){var r=l.getBoundingClientRect();l.style.setProperty('--mx',(e.clientX-r.left)+'px');l.style.setProperty('--my',(e.clientY-r.top)+'px')})});
$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.2)+'px '+((e.clientY-r.top-r.height/2)*.28)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});
}else{$$('.hint').forEach(function(h){h.hidden=true})}

/* rooms */
var R=[
{t:'The living room',p:'Layer three kinds of light: a soft ceiling glow, a lamp by the sofa for reading, and something warm low down for the evenings.',i:'room-living',a:'Living room lit by a floor lamp',l:[['Arc floor lamp','Brushed brass, linen shade','₹14,500'],['Opal ceiling pendant','60 cm, dimmable','₹11,800'],['Ceramic table lamp','Hand-glazed, 2700K','₹6,400']],tip:'Keep the main light dimmable. Most living rooms are used at half brightness after 8 pm.'},
{t:'The dining room',p:'One statement piece over the table, hung low enough to feel intimate, with soft wall light so faces look warm.',i:'room-dining',a:'Dining room with vintage chandeliers',l:[['Six-arm chandelier','Antique brass, candle bulbs','₹38,000'],['Linear glass pendant','For 6 to 8 seater tables','₹22,500'],['Pair of wall sconces','Smoked glass','₹9,600']],tip:'Hang the bottom of the light 75 to 85 cm above the table top.'},
{t:'The bedroom',p:'Warm, low and glare-free. Bedside lamps you can switch off without getting up, and a gentle overhead light for dressing.',i:'room-bedroom',a:'Lamp on a bedside table',l:[['Bedside lamp pair','Fluted ceramic, warm white','₹8,900'],['Swing-arm wall light','Matte black, for reading','₹5,200'],['Flush ceiling light','Opal glass, 40 cm','₹7,400']],tip:'Choose 2700K or warmer in bedrooms. Cooler light can keep you awake.'},
{t:'The study',p:'Bright, focused light on the desk and a softer light behind you, so your eyes are not working against the screen.',i:'room-study',a:'Table lamp glowing on a desk',l:[['Adjustable desk lamp','Matte black, 4000K','₹5,800'],['Floor reading lamp','Directional head','₹10,200'],['Track spots','Set of three','₹12,600']],tip:'Put the desk lamp on the side opposite your writing hand to avoid shadows.'}];
var ri=0,rimg=$('#rimg'),rl=$('#rl');
function setRoom(i){ri=i;var r=R[i];$$('#tabs .tab').forEach(function(t,k){t.classList.toggle('on',k===i);t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});$('#rtx').setAttribute('aria-labelledby','tab'+i);
rimg.classList.add('fade');setTimeout(function(){rimg.onload=function(){rimg.classList.remove('fade')};rimg.src=P(r.i);rimg.alt=r.a;if(rimg.complete)rimg.classList.remove('fade')},250);
$('#rt').textContent=r.t;$('#rp').textContent=r.p;$('#rtip').textContent=r.tip;rl.innerHTML='';r.l.forEach(function(x){var li=document.createElement('li'),dv=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small'),pr=document.createElement('span');b.textContent=x[0];s.textContent=x[1];pr.textContent=x[2];dv.appendChild(b);dv.appendChild(s);li.appendChild(dv);li.appendChild(pr);rl.appendChild(li)})}
var tabs=$$('#tabs .tab');tabs.forEach(function(t){t.onclick=function(){setRoom(+t.dataset.r)};t.onkeydown=function(e){var k=e.key,n=null;if(k==='ArrowRight'||k==='ArrowDown')n=(ri+1)%tabs.length;else if(k==='ArrowLeft'||k==='ArrowUp')n=(ri+tabs.length-1)%tabs.length;else if(k==='Home')n=0;else if(k==='End')n=tabs.length-1;if(n!==null){e.preventDefault();setRoom(n);tabs[n].focus()}}});setRoom(0);
R.forEach(function(r){var im=new Image();im.src=P(r.i)});

/* colour temperature slider */
var kel=$('#kel'),tint=$('#tint');
function kv(){var k=+kel.value,t=(k-2200)/2800,c;if(t<.5){var u=t/.5;c='rgba('+Math.round(255)+','+Math.round(150+80*u)+','+Math.round(60+150*u)+','+(.75-.5*u).toFixed(2)+')'}else{var w=(t-.5)/.5;c='rgba('+Math.round(255-90*w)+','+Math.round(230-20*w)+','+Math.round(210+45*w)+','+(.25+.45*w).toFixed(2)+')'}
tint.style.background=c;$('#kk').textContent=k+'K';var n,u2;if(k<2600){n='Candle warm';u2='<b>Cosy and intimate.</b> Lovely for dining by evening and bedside lamps.'}else if(k<3200){n='Warm white';u2='<b>Our most popular.</b> Living rooms, bedrooms and most of the home.'}else if(k<4200){n='Neutral white';u2='<b>Clear and natural.</b> Kitchens, bathrooms and dressing areas.'}else{n='Cool daylight';u2='<b>Crisp and focused.</b> Study desks, workshops and task lighting.'}$('#kn').textContent=n;$('#use').innerHTML=u2}
kel.addEventListener('input',kv);kv();

/* lumen calculator */
function calc(){var lm=+$('#crm').value,a=Math.max(0,Math.min(2000,+$('#car').value||0)),t=Math.round(lm*a/100)*100,f=Math.max(1,Math.round(t/800));$('#clm').textContent=t.toLocaleString('en-IN')+' lm';$('#cfx').textContent=a?'That is roughly '+f+(f>1?' to '+(f+1):'')+' warm LED fittings of about 800 lumens each. Spread them across ceiling, wall and lamp light.':'Enter your room size to see an estimate.'}
$('#crm').onchange=calc;$('#car').oninput=calc;calc();

/* booking form */
var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};$('#fd').min=iso(now);
var fe=$('#ferr');
function bad(el,msg){$$('#fm .inp').forEach(function(x){x.removeAttribute('aria-invalid')});if(el){el.setAttribute('aria-invalid','true');el.focus()}fe.textContent=msg||'';return false}
$('#fm').onsubmit=function(e){e.preventDefault();
var nm=$('#fn').value.trim(),ph=$('#fp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),dt=$('#fd').value,p=dt.split('-'),day=dt?new Date(+p[0],+p[1]-1,+p[2]).getDay():-1;
if(nm.length<2)return bad($('#fn'),'Please enter your name.');
if(!/^[6-9]\d{9}$/.test(ph))return bad($('#fp'),'Please enter a valid 10-digit mobile number.');
if(!/^\d{4}-\d{2}-\d{2}$/.test(dt)||dt<iso(ist()))return bad($('#fd'),'Please pick today or a later date.');
if(day===2)return bad($('#fd'),'The showroom is closed on Tuesdays. Please pick another day.');
bad(null);
var url='https://wa.me/'+WA+'?text='+encodeURIComponent('Hello Dusk & Brass, I would like to book a showroom visit.\nName: '+nm+'\nPhone: +91 '+ph+'\nDate: '+dt+'\nLooking for: '+$('#fw').value+($('#fr').value.trim()?'\nNotes: '+$('#fr').value.trim():''));
var w=window.open(url,'_blank');if(w)w.opener=null;else location.href=url};
window.dbReady=1;
})();
