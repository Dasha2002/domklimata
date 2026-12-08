(function () {
 'use strict';
 var data=window.ventilationCases||[];
 var slug=new URLSearchParams(location.search).get('project');
 var item=data.find(function(c){return c.slug===slug;});
 var article=document.querySelector('[data-case]');
 if(!article)return;
 if(!item){document.querySelector('[data-case-title]').textContent='Кейс не найден';article.querySelector('.story__layout').hidden=true;return;}
 var root=document.body.dataset.root;
 document.title=item.title+' | Дом Климата';
 document.querySelector('meta[name=description]').content=item.lead;
 document.querySelector('[data-case-title]').textContent=item.title;
 document.querySelector('[data-case-lead]').textContent=item.lead;
 document.querySelector('[data-case-meta]').textContent=item.kind+' · '+item.meta;
 var body=document.querySelector('[data-case-body]');
 function section(title,id,paragraphs){
  var section=document.createElement('section');section.id=id;
  var h=document.createElement('h2');h.textContent=title;section.appendChild(h);
  paragraphs.forEach(function(text){var p=document.createElement('p');p.textContent=text;section.appendChild(p);});body.appendChild(section);
 }
 section('Об объекте','object',item.about);
 section('Какие задачи решены','tasks',item.tasks);
 section('Оборудование','equipment',[item.equipment]);
 section('Результат','result',[item.result]);
 var gallery=document.querySelector('[data-case-gallery]');
 var track=document.createElement('div');track.className='case-photos__track';gallery.appendChild(track);
 item.images.forEach(function(src,i){
  var link=document.createElement('a');
  link.href=root+src;
  link.setAttribute('data-fancybox','case-photos');
  link.setAttribute('aria-label',item.kind+' — фото '+(i+1)+'. Открыть галерею');

  {
   var img=document.createElement('img');img.src=root+src;img.alt=item.kind+' — '+(i+1)+'-я фотография проекта';img.width=600;img.height=800;img.loading=i?'lazy':'eager';img.decoding='async';link.appendChild(img);
  }
  track.appendChild(link);
 });
 var page=0;
 var links=Array.from(track.children);
 var maxPage=Math.max(0,links.length-3);
 var pageCount=maxPage+1;
 function offset(index){return links[index].offsetLeft-links[0].offsetLeft;}
 function updateControls(){
  links.forEach(function(link,i){
   var visible=i>=page&&i<page+3;
   link.tabIndex=visible?0:-1;link.setAttribute('aria-hidden',String(!visible));
   if(i>=page-1&&i<page+6)link.querySelector('img').loading='eager';
  });
  counter.textContent=(page+1)+' / '+pageCount;
  prev.disabled=page===0;next.disabled=page===maxPage;
 }
 var controls=document.createElement('nav');controls.className='case-photos__controls';controls.setAttribute('aria-label','Переключение фотографий проекта');
 function arrow(label,icon){var button=document.createElement('button');button.type='button';button.className='case-photos__control';button.setAttribute('aria-label',label);var span=document.createElement('span');span.className='icon icon--'+icon;span.setAttribute('aria-hidden','true');button.appendChild(span);controls.appendChild(button);return button;}
 var prev=arrow('Предыдущее фото','chevron-left');
 var counter=document.createElement('span');counter.className='case-photos__counter';counter.setAttribute('role','status');counter.setAttribute('aria-live','polite');counter.setAttribute('aria-atomic','true');controls.appendChild(counter);
 var next=arrow('Следующее фото','chevron-right');
 gallery.after(controls);
 var settleFrame=0;
 function cancelSettle(){if(settleFrame)cancelAnimationFrame(settleFrame);settleFrame=0;}
 function showPage(index,instant){
  cancelSettle();
  page=Math.max(0,Math.min(index,maxPage));
  updateControls();
  var target=offset(page);var from=gallery.scrollLeft;
  gallery.classList.add('is-settling');
  if(instant||matchMedia('(prefers-reduced-motion: reduce)').matches||Math.abs(target-from)<1){
   gallery.scrollLeft=target;gallery.classList.remove('is-settling');return;
  }
  var started=performance.now();
  var duration=320;
  function tick(now){
   var progress=Math.min(1,(now-started)/duration);
   var ease=1-Math.pow(1-progress,3);
   gallery.scrollLeft=from+(target-from)*ease;
   if(progress<1){settleFrame=requestAnimationFrame(tick);}else{
    settleFrame=0;gallery.scrollLeft=target;gallery.classList.remove('is-settling');
   }
  }
  settleFrame=requestAnimationFrame(tick);
 }
 prev.addEventListener('click',function(){showPage(page-1);});next.addEventListener('click',function(){showPage(page+1);});
 controls.hidden=pageCount<2;
 showPage(0,true);
 var frame=0;
 gallery.addEventListener('scroll',function(){
  if(frame)return;
  frame=requestAnimationFrame(function(){
   frame=0;
   var step=links.length>1?offset(1):1;
   page=Math.max(0,Math.min(Math.round(gallery.scrollLeft/step),maxPage));
   updateControls();
  });
 },{passive:true});
 var gesture=null;
 var suppressClick=false;
 gallery.addEventListener('dragstart',function(event){event.preventDefault();});
 // Touch scrolling is native: horizontal swipes, momentum and vertical page
 // scrolling are coordinated by the browser instead of competing handlers.
 gallery.addEventListener('pointerdown',function(event){
  if(event.pointerType!=='mouse'){cancelSettle();gallery.classList.remove('is-settling');return;}
  if(event.button!==0||maxPage===0)return;
  cancelSettle();
  suppressClick=false;
  gesture={id:event.pointerId,x:event.clientX,y:event.clientY,dragging:false,start:gallery.scrollLeft,page:page,delta:0};
 });
 gallery.addEventListener('pointermove',function(event){
  if(!gesture||gesture.id!==event.pointerId)return;
  var dx=event.clientX-gesture.x;var dy=event.clientY-gesture.y;
  if(!gesture.dragging){
   if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
   if(Math.abs(dy)>Math.abs(dx)){gesture=null;showPage(page);return;}
   gesture.dragging=true;suppressClick=true;
   gallery.setPointerCapture(event.pointerId);gallery.classList.add('is-dragging');
  }
  event.preventDefault();gesture.delta=dx;
  gallery.scrollLeft=gesture.start-dx;
 });
 function finish(event){
  if(!gesture||gesture.id!==event.pointerId)return;
  var current=gesture;gesture=null;
  if(!current.dragging){showPage(page);return;}
  // Keep snapping disabled until the interpolation has reached its target.
  gallery.classList.add('is-settling');
  gallery.classList.remove('is-dragging');
  if(gallery.hasPointerCapture(event.pointerId))gallery.releasePointerCapture(event.pointerId);
  var threshold=Math.min(40,gallery.clientWidth*.08);
  var direction=event.type==='pointercancel'||Math.abs(current.delta)<threshold?0:(current.delta<0?1:-1);
  var nearest=Math.round(gallery.scrollLeft/(links.length>1?offset(1):1));
  if(nearest===current.page&&direction)nearest=current.page+direction;
  showPage(nearest);
 }
 gallery.addEventListener('pointerup',finish);
 gallery.addEventListener('pointercancel',finish);
 gallery.addEventListener('lostpointercapture',function(event){if(gesture&&gesture.dragging)finish(event);});
 gallery.addEventListener('pointerleave',function(){if(gesture&&!gesture.dragging){gesture=null;showPage(page);}});
 gallery.addEventListener('click',function(event){if(suppressClick){event.preventDefault();event.stopImmediatePropagation();suppressClick=false;}},true);
 if(window.ResizeObserver){new ResizeObserver(function(){if(!gesture)showPage(page,true);}).observe(gallery);}else{window.addEventListener('resize',function(){showPage(page,true);});}
 var related=document.querySelector('[data-case-related]');
 data.filter(function(c){return c.slug!==item.slug;}).forEach(function(c){
  var a=document.createElement('a');a.className='case-related';a.href='?project='+c.slug;
  var img=document.createElement('img');img.src=root+c.images[0];img.alt='';img.loading='lazy';a.appendChild(img);
  var h=document.createElement('h3');h.textContent=c.title;a.appendChild(h);related.appendChild(a);
 });
})();
