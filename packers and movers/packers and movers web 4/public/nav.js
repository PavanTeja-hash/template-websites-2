(function(){var n=document.getElementById('nav'),m=document.getElementById('mnav'),b=document.getElementById('burg');
function close(){m.classList.remove('on');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Open menu');document.body.style.overflow=''}
b.onclick=function(){var o=m.classList.toggle('on');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''};
m.querySelectorAll('a').forEach(function(a){a.onclick=close});
addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('on')){close();b.focus()}});
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')})})();
