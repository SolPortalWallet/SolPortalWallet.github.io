(function(){
  var hover=window.matchMedia('(hover:hover)');
  var dds=document.querySelectorAll('.dd');
  function closeAll(except){dds.forEach(function(x){if(x!==except){x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')}})}
  dds.forEach(function(d){
    var b=d.firstElementChild;
    b.addEventListener('click',function(e){e.stopPropagation();var o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))});
    d.addEventListener('mouseenter',function(){if(hover.matches){closeAll(d);d.classList.add('open');b.setAttribute('aria-expanded','true')}});
    d.addEventListener('mouseleave',function(){if(hover.matches){d.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  });
  document.addEventListener('click',function(){closeAll(null)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll(null)});
  var nav=document.getElementById('nav'),bg=document.querySelector('.burger');
  if(bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',String(o))})}
  document.querySelectorAll('.mgroup>button').forEach(function(b){b.addEventListener('click',function(){b.parentElement.classList.toggle('open')})});
  document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');closeAll(null)})});
  var tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(function(b){b.addEventListener('click',function(){
    tabs.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',String(on))});
    ['ios','and'].forEach(function(id){var el=document.getElementById(id);if(el)el.classList.toggle('hide',b.dataset.t!==id)});
  })});
  if(/Android/i.test(navigator.userAgent)){var a=document.querySelector('[data-t=and]');if(a)a.click()}
})();
