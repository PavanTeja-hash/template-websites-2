(function(){
clearTimeout(window.pcFallback);
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=matchMedia('(hover:hover)').matches,WA='919830651288';
var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
var inr=function(n){return '₹'+Math.round(n).toLocaleString('en-IN')};

/* today's row in the hours table (IST); closed Thursday */
function ist(){var n=new Date(),u=n.getTime()+n.getTimezoneOffset()*6e4;return new Date(u+5.5*36e5)}
var now=ist(),td=$('#hrs [data-d="'+now.getDay()+'"]');if(td)td.classList.add('td');

/* reveals */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in')})},3500);

/* mobile nav: Esc closes and focus returns to the button */
var mn=$('#mnav'),bg=$('#burg');
function menu(on){if(!mn||!bg)return;mn.classList.toggle('on',on);bg.setAttribute('aria-expanded',on);bg.setAttribute('aria-label',on?'Close menu':'Open menu');document.body.style.overflow=on?'hidden':''}
if(mn&&bg){bg.addEventListener('click',function(){menu(!mn.classList.contains('on'))});
$$('#mnav a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){menu(false);bg.focus()}})}

/* hero magnifier lens: uses the high-res file in data-zoom and matches object-fit:cover */
var z=$('#zoom'),lens=$('#lens'),zi=$('#zimg'),ZS=2.4,zh=$('.zh');
if(z&&lens&&zi){
if(hover&&!reduce){var big=zi.getAttribute('data-zoom')||zi.src;lens.style.backgroundImage='url("'+big+'")';
z.addEventListener('mousemove',function(e){var r=z.getBoundingClientRect(),iw=zi.naturalWidth||2,ih=zi.naturalHeight||3,s=Math.max(r.width/iw,r.height/ih),dw=iw*s,dh=ih*s,ox=(r.width-dw)/2,oy=(r.height-dh)/2,x=e.clientX-r.left,y=e.clientY-r.top;
lens.style.left=x+'px';lens.style.top=y+'px';lens.style.backgroundSize=(dw*ZS)+'px '+(dh*ZS)+'px';lens.style.backgroundPosition=(-((x-ox)*ZS-85))+'px '+(-((y-oy)*ZS-85))+'px'})}
else if(zh)zh.hidden=true}

/* magnetic buttons */
if(hover&&!reduce)$$('.mg').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18)+'px '+((e.clientY-r.top-r.height/2)*.25)+'px'});b.addEventListener('mouseleave',function(){b.style.translate=''})});

/* notes box: the wishlist and the ring builder each own one line, so neither wipes the other or what the visitor typed */
var fnote=$('#fnote');
function setLine(prefix,text){if(!fnote)return;var ls=fnote.value.split(' | ').filter(function(l){return l&&l.indexOf(prefix)!==0});if(text)ls.unshift(prefix+text);fnote.value=ls.join(' | ')}

/* wishlist */
var wish=[],wc=$('#wc');
$$('.wl').forEach(function(b){b.addEventListener('click',function(){var n=b.dataset.n,i=wish.indexOf(n);if(i<0)wish.push(n);else wish.splice(i,1);b.classList.toggle('on',i<0);b.setAttribute('aria-pressed',i<0);if(wc)wc.textContent=wish.length;setLine('Wishlist: ',wish.join(', '))})});

/* ring builder. Price = (22,000 + 30,000 x ct^1.35) x shape factor, +2,500 for white gold, rounded to 500. The default in index.html must match. */
var S={sh:'round',k:1,ct:1,mt:'yellow'},MT={yellow:['#F1D9A6','#C9A063','#8E6A35','18K yellow gold'],rose:['#F4CDBF','#C98C76','#8A5444','18K rose gold'],white:['#FFFFFF','#D5D8DB','#9AA0A6','18K white gold']};
var SH={round:'M0-24A24 24 0 1 1 0 24A24 24 0 1 1 0-24z',oval:'M0-30C17-30 18 30 0 30C-18 30-17-30 0-30z',emerald:'M-12-28H12L20-20V20L12 28H-12L-20 20V-20z',pear:'M0-32C10-16 22-4 22 10A22 22 0 0 1-22 10C-22-4-10-16 0-32z'};
var ctf=function(c){return c.toFixed(2).replace(/0$/,'')};
function ring(){var m=MT[S.mt],sc=.75+S.ct*.18;$('#m1').setAttribute('stop-color',m[0]);$('#m2').setAttribute('stop-color',m[1]);$('#m3').setAttribute('stop-color',m[2]);$('#gp').setAttribute('d',SH[S.sh]);$('#gem').setAttribute('transform','translate(100 62) scale('+sc.toFixed(2)+')');
var p=(22000+S.ct*30000*Math.pow(S.ct,.35))*S.k+(S.mt==='white'?2500:0);p=Math.round(p/500)*500;$('#rp').textContent=inr(p);var nm=S.sh.charAt(0).toUpperCase()+S.sh.slice(1);$('#rs').textContent=ctf(S.ct)+' ct '+S.sh+' · '+m[3];$('#lsh').textContent=nm;$('#lct').textContent=ctf(S.ct)+' ct';$('#ct').setAttribute('aria-valuetext',ctf(S.ct)+' carat');$('#lmt').textContent=m[3];return p}
function grp(id,cb){$$('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){$$('#'+id+' button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});cb(b);ring()})})}
if($('#gem')){
grp('sh',function(b){S.sh=b.dataset.v;S.k=+b.dataset.k});grp('mt',function(b){S.mt=b.dataset.v});
$('#ct').addEventListener('input',function(){S.ct=+this.value;ring()});ring();
$('#rgo').addEventListener('click',function(){var p=ring();$('#fi').value='Engagement ring';setLine('Ring idea: ',$('#rs').textContent+', about '+inr(p))})}

/* booking form -> WhatsApp. Closed on Thursdays. Accepts +91 / 0 prefixes. */
var fm=$('#fm');
if(fm){
var iso=function(x){return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)},fd=$('#fd');fd.min=iso(now);
var er=$('#err');
function bad(el,msg){$$('#fm [aria-invalid]').forEach(function(x){x.removeAttribute('aria-invalid')});if(!el){er.textContent='';return false}el.setAttribute('aria-invalid','true');er.textContent=msg;el.focus();return true}
fm.addEventListener('submit',function(e){e.preventDefault();var fn=$('#fn'),fp=$('#fp'),n=fn.value.trim(),p=fp.value.replace(/\D/g,'');
if(p.length===12&&p.indexOf('91')===0)p=p.slice(2);else if(p.length===11&&p.charAt(0)==='0')p=p.slice(1);
if(n.length<2)return bad(fn,'Please enter your name.');
if(!/^[6-9]\d{9}$/.test(p))return bad(fp,'Please enter a valid 10-digit Indian mobile number.');
if(fd.value){var d=new Date(fd.value+'T12:00:00');if(fd.value<fd.min)return bad(fd,'Please choose today or a later date.');if(d.getDay()===4)return bad(fd,'The studio is closed on Thursdays. Please pick another day.')}
var w=$('#fw').value;
var own=fnote.value.split(' | ').filter(function(l){return l.indexOf('Wishlist: ')!==0&&l.indexOf('Ring idea: ')!==0}).join('').trim();
if(w.indexOf('Try at home')===0&&!own)return bad(fnote,'For a try-at-home visit, please add your area in Kolkata in the notes.');
bad(null);
var msg='Hello Aster & Vale, I would like to book an appointment.\nName: '+n+'\nMobile: '+p+'\nType: '+w+'\nInterested in: '+$('#fi').value+'\nDate: '+(fd.value||'flexible')+'\nBudget: '+$('#fb').value+(fnote.value.trim()?'\nNotes: '+fnote.value.trim():'');
window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener')})}
})();
