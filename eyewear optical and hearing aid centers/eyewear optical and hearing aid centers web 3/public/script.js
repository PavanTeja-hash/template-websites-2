(function(){
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches,WA='919872043816';
var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* open / closed (IST): Mon-Sat 10:00-20:00, Sun 10:00-14:00 */
function ist(){var n=new Date(),u=n.getTime()+n.getTimezoneOffset()*6e4;return new Date(u+5.5*36e5)}
var now=ist(),d=now.getDay(),m=now.getHours()*60+now.getMinutes(),op=m>=600&&m<(d===0?840:1200);
var st=$('#st');if(st){st.hidden=false;st.classList.toggle('cl',!op);$('#stt').textContent=op?'Open now':'Closed now'}
var td=$('#hrs [data-d="'+d+'"]');if(td)td.classList.add('td');

/* reveals */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});
setTimeout(function(){$$('.rv').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* mobile nav */
var mn=$('#mnav'),bg=$('#burg');
if(mn&&bg){
var setNav=function(x){mn.classList.toggle('on',x);bg.setAttribute('aria-expanded',x);bg.setAttribute('aria-label',x?'Close menu':'Open menu');document.body.style.overflow=x?'hidden':''};
bg.addEventListener('click',function(){setNav(!mn.classList.contains('on'))});
mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){setNav(false);bg.focus()}});
matchMedia('(min-width:861px)').addEventListener('change',function(e){if(e.matches)setNav(false)});
}

/* magnetic buttons (subtle) */
if(hover&&!reduce)$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.15)+'px '+((e.clientY-r.top-r.height/2)*.22)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});

/* self-check */
var qs=$('#qs'),res=$('#res');
if(qs&&res){
var Q={v:['Do you hold your phone or books further away to read?','Do your eyes feel tired or strained after screen time?','Do you get headaches after reading or driving?','Is night driving harder because of glare?','Has it been over two years since your last eye test?'],
h:['Do you often ask people to repeat themselves?','Is the TV volume higher than others like?','Do conversations in restaurants feel tiring?','Do you hear ringing or buzzing in your ears?','Do you find it hard to hear on the phone?']};
var k='v',ans={};
var draw=function(){qs.innerHTML='';ans={};Q[k].forEach(function(t,i){var r=document.createElement('div');r.className='q';var s=document.createElement('span');s.textContent=t;var g=document.createElement('div');g.className='yn';g.setAttribute('role','group');g.setAttribute('aria-label',t);['Yes','No'].forEach(function(l){var b=document.createElement('button');b.type='button';b.textContent=l;b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){g.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');ans[i]=l==='Yes';score()});g.appendChild(b)});r.appendChild(s);r.appendChild(g);qs.appendChild(r)});score()};
var score=function(){var n=Object.keys(ans).length,y=0;for(var i in ans)if(ans[i])y++;var w=k==='v'?'an eye examination':'a hearing test';
if(!n){res.textContent='Answer the questions to see a suggestion.';return}
var b=document.createElement('b');res.textContent='';if(y>=2){b.textContent='A check-up is a good idea. ';res.appendChild(b);res.appendChild(document.createTextNode('You answered yes to '+y+' questions. Book '+w+' and we will look at this properly.'))}else if(y===1){b.textContent='Worth keeping an eye on. ';res.appendChild(b);res.appendChild(document.createTextNode('One yes is common. If it keeps bothering you, '+w+' is quick and simple.'))}else{b.textContent='Nothing stands out. ';res.appendChild(b);res.appendChild(document.createTextNode(n<5?'Keep going with the remaining questions.':'A routine check every one to two years is still recommended.'))}};
$$('.tabs .tab').forEach(function(t){t.addEventListener('click',function(){k=t.dataset.k;$$('.tabs .tab').forEach(function(x){x.classList.toggle('on',x===t);x.setAttribute('aria-pressed',x===t)});draw()})});draw();
}

/* fee buttons preselect service */
$$('.fee .btn').forEach(function(b){b.addEventListener('click',function(){var s=$('#fs');if(!s)return;for(var i=0;i<s.options.length;i++)if(s.options[i].text===b.dataset.s)s.selectedIndex=i})});

/* booking form: opens WhatsApp, nothing is stored */
var fm=$('#fm');
if(fm){
var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};
var mx=new Date(now.getTime());mx.setMonth(mx.getMonth()+3);
$('#fd').min=iso(now);$('#fd').max=iso(mx);
fm.addEventListener('submit',function(e){e.preventDefault();var n=$('#fn').value.trim(),p=$('#fp').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),dt=$('#fd').value,ts=$('#ft'),er=$('#err');
if(n.length<2){er.textContent='Please enter your name.';$('#fn').focus();return}
if(!/^[6-9]\d{9}$/.test(p)){er.textContent='Please enter a valid 10-digit Indian mobile number.';$('#fp').focus();return}
if(!dt||dt<iso(now)){er.textContent='Please choose today or a later date.';$('#fd').focus();return}
if(dt>iso(mx)){er.textContent='Please choose a date within the next three months.';$('#fd').focus();return}
var p3=dt.split('-'),day=new Date(+p3[0],p3[1]-1,+p3[2]).getDay();
if(day===0&&ts.selectedIndex>0){er.textContent='On Sundays we are open 10 am to 2 pm only. Please pick the morning slot or another day.';ts.focus();return}
er.textContent='';
var u='https://wa.me/'+WA+'?text='+encodeURIComponent('Hello ClearWave, I would like to book an appointment.\nName: '+n+'\nMobile: '+p+'\nService: '+$('#fs').value+'\nDate: '+dt+'\nTime: '+ts.value);
var w=window.open(u,'_blank');if(w)w.opener=null;else location.href=u});
}
})();
