(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const toggle=$('#menuToggle'),links=$('#navLinks');
 if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});$$('a',links).forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));}
 const photo=$('#profilePhoto'),fallback=$('#photoFallback');if(photo&&fallback){const show=()=>fallback.style.display='none';const hide=()=>fallback.style.display='grid';photo.addEventListener('load',show);photo.addEventListener('error',hide);if(photo.complete&&photo.naturalWidth)show();else if(photo.complete)hide();}
 const role=$('#roleText'),roles=['AI & Machine Learning','Software Development','Creative Problem-Solving','Learning by Building'];let i=0;if(role)setInterval(()=>{i=(i+1)%roles.length;role.textContent=roles[i];},2600);
 const reveal=$$('.reveal');if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});reveal.forEach(el=>observer.observe(el));}else reveal.forEach(el=>el.classList.add('visible'));
 const progress=$('#progress'),update=()=>{if(progress){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';}};addEventListener('scroll',update,{passive:true});update();
 const filters=$$('.filter'),cards=$$('.project[data-category]');filters.forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter||'all';filters.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});cards.forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter);}));
 const year=$('#year');if(year)year.textContent=new Date().getFullYear();
})();
