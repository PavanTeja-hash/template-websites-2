(function(){var n=document.getElementById('nav'),m=document.getElementById('mnav'),b=document.getElementById('burg');
b.onclick=function(){var o=m.classList.toggle('on');b.setAttribute('aria-expanded',o)};
addEventListener('scroll',function(){n.classList.toggle('sc',scrollY>10)},{passive:true});n.classList.toggle('sc',scrollY>10);
document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')})})();
