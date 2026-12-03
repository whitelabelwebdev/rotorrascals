(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var $=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

  // header
  var top=d.querySelector('.top');
  function onScroll(){ if(top) top.classList.toggle('solid',scrollY>40); par(); }
  // parallax
  var pars=$('[data-par]');
  function par(){ if(reduce) return; pars.forEach(function(el){var r=el.parentNode.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return; el.style.transform='translateY('+((r.top+r.height/2-innerHeight/2)*-0.12).toFixed(1)+'px)';}); }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // hero slider
  $('.hero').forEach(function(hero){
    var slides=$('.slide',hero),dots=hero.querySelector('.dots'),cap=hero.querySelector('.hero-cap'),i=0,t,DUR=6500;
    if(slides.length<2) return;
    hero.style.setProperty('--dur',DUR+'ms');
    slides.forEach(function(s,n){var b=d.createElement('button');b.type='button';b.setAttribute('aria-label','Show slide '+(n+1));b.onclick=function(){go(n)};dots.appendChild(b);});
    var btns=$('button',dots);
    function go(n){ slides[i].classList.remove('on');btns[i].classList.remove('on'); i=(n+slides.length)%slides.length; slides[i].classList.add('on'); void btns[i].offsetWidth; btns[i].classList.add('on'); if(cap) cap.textContent=slides[i].getAttribute('data-cap')||''; clearTimeout(t); if(!reduce) t=setTimeout(function(){go(i+1)},DUR); }
    hero.querySelector('.prev').onclick=function(){go(i-1)}; hero.querySelector('.next').onclick=function(){go(i+1)};
    var x0=null; hero.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    hero.addEventListener('touchend',function(e){ if(x0===null) return; var dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>50) go(i+(dx<0?1:-1)); x0=null; });
    go(0);
  });

  // marquee: duplicate for seamless loop
  $('.marq-track').forEach(function(m){m.innerHTML+=m.innerHTML;});

  // stagger + reveal
  $('[data-stagger]').forEach(function(g){$(':scope > *',g).forEach(function(c,n){ if(!c.hasAttribute('data-r')) c.setAttribute('data-r',''); c.style.setProperty('--d',(n*0.11)+'s'); });});
  var els=$('[data-r],.flow');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);} });},{threshold:.14,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){io.observe(e)});
  } else els.forEach(function(e){e.classList.add('in')});

  // compare slider
  $('.cmp').forEach(function(c){var r=c.querySelector('input');function s(){c.style.setProperty('--p',r.value+'%')} r.addEventListener('input',s); s();});

  // carousel buttons
  $('[data-car]').forEach(function(b){b.onclick=function(){var c=d.querySelector('.car'); c.scrollBy({left:(b.getAttribute('data-car')==='next'?1:-1)*480,behavior:'smooth'});};});

  // forms have no backend in this concept
  $('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault(); var b=f.querySelector('button[type=submit]'); b.textContent='Thanks, form is a concept preview';});});
})();
(function(){
  var d=document;
  Array.prototype.forEach.call(d.querySelectorAll('.tview'),function(v){
    var tr=v.querySelector('.ttrack'),n=tr.children.length,dots=v.querySelector('.dots'),i=0,t;
    for(var k=0;k<n;k++){(function(k){var b=d.createElement('button');b.type='button';b.setAttribute('aria-label','Show review '+(k+1));b.onclick=function(){go(k)};dots.appendChild(b);})(k);}
    v.style.setProperty('--dur','7000ms');
    function go(k){dots.children[i].classList.remove('on');i=(k+n)%n;tr.style.transform='translateX('+(-100*i)+'%)';void dots.children[i].offsetWidth;dots.children[i].classList.add('on');clearTimeout(t);t=setTimeout(function(){go(i+1)},7000);}
    v.querySelector('.tp').onclick=function(){go(i-1)};v.querySelector('.tn').onclick=function(){go(i+1)};
    go(0);
  });
})();
(function(){
  var top=document.querySelector('.top'),b=document.querySelector('.burger'); if(!b) return;
  function set(o){top.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');}
  b.addEventListener('click',function(){set(!top.classList.contains('open'))});
  Array.prototype.forEach.call(document.querySelectorAll('.nav a'),function(a){a.addEventListener('click',function(){set(false)})});
})();
