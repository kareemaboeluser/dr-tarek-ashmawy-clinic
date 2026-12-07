(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.querySelector('.bar'), pbar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(pbar) pbar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
    if(bar) bar.classList.toggle('on',scrollY>8);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var h1=document.querySelector('.hero__h');
  if(h1) requestAnimationFrame(function(){h1.classList.add('in')});

  var rev=$$('.reveal');
  if(!('IntersectionObserver' in window)||reduce){rev.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -6% 0px',threshold:.1});
    rev.forEach(function(e){io.observe(e)});
  }

  var rail=document.getElementById('rail');
  if(rail){
    var fill=document.getElementById('railfill'), prev=document.getElementById('railPrev'), next=document.getElementById('railNext');
    var step=function(){
      var s=rail.querySelector('.stage');
      return s? s.getBoundingClientRect().width+1 : 300;
    };
    function sync(){
      var max=rail.scrollWidth-rail.clientWidth;
      var p=max>0? Math.min(Math.abs(rail.scrollLeft)/max,1) : 1;
      if(fill) fill.style.width=(p*100).toFixed(2)+'%';
      var atStart=Math.abs(rail.scrollLeft)<=1, atEnd=Math.abs(rail.scrollLeft)>=max-1;
      if(prev) prev.setAttribute('aria-disabled',atStart?'true':'false');
      if(next) next.setAttribute('aria-disabled',atEnd?'true':'false');
    }
    rail.addEventListener('scroll',sync,{passive:true});
    addEventListener('resize',sync);
    if(prev) prev.addEventListener('click',function(){rail.scrollBy({left:step(),behavior:reduce?'auto':'smooth'})});
    if(next) next.addEventListener('click',function(){rail.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'})});
    rail.addEventListener('keydown',function(e){
      if(e.key==='ArrowLeft'){e.preventDefault();rail.scrollBy({left:-step(),behavior:'smooth'})}
      if(e.key==='ArrowRight'){e.preventDefault();rail.scrollBy({left:step(),behavior:'smooth'})}
    });
    var down=false,sx=0,sl=0;
    rail.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'){down=true;sx=e.clientX;sl=rail.scrollLeft;rail.classList.add('drag');}
    });
    addEventListener('pointerup',function(){if(down){down=false;rail.classList.remove('drag')}});
    rail.addEventListener('pointermove',function(e){
      if(!down)return; e.preventDefault(); rail.scrollLeft=sl+(e.clientX-sx);
    });
    sync();
  }

  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2)return;
      var t=document.querySelector(id); if(!t)return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-70,behavior:reduce?'auto':'smooth'});
    });
  });
})();
