(function(){
  var h=document.querySelector('.site-header'),b=h&&h.querySelector('.menu-btn');
  if(!b)return;
  function set(o){h.classList.toggle('nav-open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')}
  b.addEventListener('click',function(){set(!h.classList.contains('nav-open'))});
  h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  matchMedia('(min-width:861px)').addEventListener('change',function(e){if(e.matches)set(false)});
})();
