(function(){
var mn=document.getElementById('mnav'),bg=document.getElementById('burg'),nav=document.getElementById('nav');
if(!mn||!bg)return;
function menu(o){mn.classList.toggle('on',o);nav.classList.toggle('mo',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
bg.addEventListener('click',function(){menu(!mn.classList.contains('on'))});
Array.prototype.forEach.call(mn.querySelectorAll('a'),function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on')){menu(false);bg.focus()}});
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
