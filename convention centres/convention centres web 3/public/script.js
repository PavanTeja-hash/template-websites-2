(function(){
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches;
var WA='919842071800';

var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* reveals */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* mobile nav */
var mn=$('#mnav'),bg=$('#burg');
if(mn&&bg){
  var setNav=function(open,refocus){mn.classList.toggle('on',open);bg.setAttribute('aria-expanded',open);bg.setAttribute('aria-label',open?'Close menu':'Open menu');document.body.style.overflow=open?'hidden':'';if(open){var f=mn.querySelector('a');if(f)f.focus()}else if(refocus)bg.focus()};
  bg.addEventListener('click',function(){setNav(!mn.classList.contains('on'))});
  mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on'))setNav(false,true)});
}

/* magnetic buttons (subtle) */
if(hover&&!reduce)$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.15)+'px '+((e.clientY-r.top-r.height/2)*.22)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});

/* capacity table: highlight chosen layout column */
var tbl=$('#tbl');
if(tbl){
  var hi=function(c){$$('#tbl tbody tr').forEach(function(r){Array.prototype.forEach.call(r.children,function(td,i){td.classList.toggle('hi',i===c&&!td.classList.contains('na'))})})};
  $$('#lay button').forEach(function(b){b.addEventListener('click',function(){$$('#lay button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});hi(+b.dataset.c)})});
  hi(2);
}

/* hall finder: c = [theatre, classroom, banquet, reception], keep in step with the capacity table */
var res=$('#res');
if(res){
  var H=[{n:'Exhibition Hall A',c:[5000,2800,3200,6000],st:300,i:'th-hall-a'},{n:'Exhibition Hall B',c:[2600,1400,1700,3200],st:160,i:'th-hall-b'},{n:'Plenary Auditorium',c:[1200,0,0,0],st:0,i:'th-auditorium'},{n:'Grand Ballroom',c:[1400,800,1000,1600],st:0,i:'th-ballroom'},{n:'Ballroom, one third',c:[450,250,300,500],st:0,i:'th-ballroom-third'},{n:'Meeting Rooms 1–4',c:[120,70,80,130],st:0,i:'th-meeting-l'},{n:'Meeting Rooms 5–8',c:[30,18,20,35],st:0,i:'th-meeting-s'}];
  var LN=['theatre','classroom','banquet','reception'];
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  var find=function(){var t=$('#ft').value,g=+$('#fg').value,list=[];$('#fgo').textContent=g.toLocaleString('en-IN');res.textContent='';
    if(t==='x'){H.forEach(function(h){if(h.st&&h.c[3]>=g)list.push({h:h,cap:h.c[3],txt:'Up to '+h.st+' stalls, about '+h.c[3].toLocaleString('en-IN')+' visitors at a time'})});list.sort(function(a,b){return a.cap-b.cap})}
    else{var k=+t-2;H.forEach(function(h){var c=h.c[k];if(c&&c>=g)list.push({h:h,cap:c,txt:'Up to '+c.toLocaleString('en-IN')+' in '+LN[k]+' layout'})});list.sort(function(a,b){return a.cap-b.cap});list=list.slice(0,3)}
    if(!list.length){res.appendChild(el('div','empty','For this many guests, we combine spaces. Send us an enquiry and our team will plan a layout across halls.'));return}
    list.forEach(function(x,j){var r=el('div','ri'+(j===0?' best':'')),im=el('img');im.src='/images/'+x.h.i+'.jpg';im.alt='';im.width=92;im.height=72;im.loading='lazy';var d=el('div');if(j===0)d.appendChild(el('em',null,'Best fit'));d.appendChild(el('b',null,x.h.n));d.appendChild(el('span',null,x.txt));r.appendChild(im);r.appendChild(d);res.appendChild(r)})};
  $('#ft').addEventListener('change',find);$('#fg').addEventListener('input',find);find();
  $('#fgo2').addEventListener('click',function(){var o=$('#ft').selectedOptions[0].text,s=$('#qt');for(var i=0;i<s.options.length;i++)if(s.options[i].text===o)s.selectedIndex=i;$('#qg').value=$('#fg').value});
}

/* toolkit links prefill */
$$('.kit a').forEach(function(a){a.addEventListener('click',function(){var m=$('#qm');if(!m)return;if(m.value.indexOf(a.dataset.doc)>-1)return;m.value=(m.value?m.value+', ':'Please send: ')+a.dataset.doc})});

/* enquiry form -> WhatsApp */
var fm=$('#fm');
if(fm){
  var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)};
  var today=iso(new Date());$('#qd').min=today;
  var er=$('#err');
  var bad=function(id,msg){$$('#fm .inp').forEach(function(i){i.removeAttribute('aria-invalid')});er.textContent=msg;var f=$(id);f.setAttribute('aria-invalid','true');f.focus();return false};
  fm.addEventListener('submit',function(e){e.preventDefault();
    var n=$('#qn').value.trim(),o=$('#qo').value.trim(),p=$('#qp').value.replace(/\D/g,''),em=$('#qe').value.trim(),g=$('#qg').value.trim(),d=$('#qd').value,m=$('#qm').value.trim();
    if(p.length===12&&p.indexOf('91')===0)p=p.slice(2);else if(p.length===11&&p.charAt(0)==='0')p=p.slice(1);
    if(n.length<2)return bad('#qn','Please enter your name.');
    if(!/^[6-9]\d{9}$/.test(p))return bad('#qp','Please enter a valid 10-digit mobile number.');
    if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return bad('#qe','Please check your email address.');
    if(g&&(!/^\d+$/.test(g)||+g<1))return bad('#qg','Please enter the expected attendance as a number.');
    if(d&&d<today)return bad('#qd','Please choose a start date from today onwards.');
    $$('#fm .inp').forEach(function(i){i.removeAttribute('aria-invalid')});er.textContent='';
    var msg='Hello Avanti, we would like to check availability.\nName: '+n+(o?'\nOrganisation: '+o:'')+'\nMobile: '+p+(em?'\nEmail: '+em:'')+'\nEvent: '+$('#qt').value+'\nAttendance: '+(g||'not sure')+'\nStart date: '+(d||'flexible')+'\nDuration: '+$('#qdd').value+(m?'\nNotes: '+m:'');
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener');
  });
}
})();
