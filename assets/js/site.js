(function(){
  var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.06});
  document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(Math.min(i,6)*40)+'ms';io.observe(el);});
  // mobile nav
  var mbtn=document.querySelector('.menu-btn'), mnav=document.getElementById('primary-nav');
  if(mbtn&&mnav){
    var label=mbtn.textContent.trim();
    var setOpen=function(open){
      mnav.classList.toggle('is-open',open);
      mbtn.setAttribute('aria-expanded',open?'true':'false');
      mbtn.textContent=open?'Close':label;
      document.body.style.overflow=open?'hidden':'';
    };
    mbtn.addEventListener('click',function(){setOpen(!mnav.classList.contains('is-open'));});
    mnav.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
    window.addEventListener('resize',function(){if(window.innerWidth>820)setOpen(false);});
  }
  // index hover preview
  var pv=document.createElement('div'); pv.className='idx__preview'; document.body.appendChild(pv);
  var cache={};
  document.querySelectorAll('.idx__row').forEach(function(row){
    var src=row.getAttribute('data-preview');
    row.addEventListener('mouseenter',function(){
      if(!cache[src]){ fetch(src).then(function(r){return r.text();}).then(function(t){cache[src]=t;pv.innerHTML=t;}); } else { pv.innerHTML=cache[src]; }
      pv.classList.add('is-on');
    });
    row.addEventListener('mousemove',function(ev){
      var x=Math.min(ev.clientX+24,window.innerWidth-280), yy=Math.min(ev.clientY-70,window.innerHeight-200);
      pv.style.left=x+'px'; pv.style.top=yy+'px';
    });
    row.addEventListener('mouseleave',function(){pv.classList.remove('is-on');});
  });
  // filter
  var chips=document.querySelectorAll('.chip'), rows=document.querySelectorAll('.idx__row'), count=document.getElementById('count');
  chips.forEach(function(c){
    c.addEventListener('click',function(){
      chips.forEach(function(o){o.setAttribute('aria-pressed',o===c?'true':'false');});
      var f=c.getAttribute('data-f'), n=0;
      rows.forEach(function(r){
        var ok=(f==='all'||r.getAttribute('data-type')===f);
        r.style.display=ok?'':'none'; if(ok){n++; r.classList.add('in');}
      });
      if(count) count.textContent=n+(n===1?' project':' projects');
    });
  });
  // form
  var form=document.getElementById('enq'), sent=document.getElementById('sent');
  if(form){ form.addEventListener('submit',function(ev){
    ev.preventDefault(); var ok=true;
    ['n','e','m'].forEach(function(id){
      var el=document.getElementById(id), f=el.closest('.field'), v=el.value.trim(), good=v.length>1;
      if(id==='e') good=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
      f.classList.toggle('has-error',!good); if(!good) ok=false;
    });
    if(!ok){ var bad=form.querySelector('.has-error input,.has-error textarea'); if(bad) bad.focus(); return; }
    form.style.display='none'; sent.classList.add('on'); sent.scrollIntoView({block:'center',behavior:'smooth'});
  });}
})();