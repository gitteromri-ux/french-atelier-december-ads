(()=>{
 const end=Date.parse('2026-12-26T00:00:00-05:00'),ticks=document.querySelectorAll('[data-tick]'),bar=document.querySelector('#enrollConsole');
 const pad=n=>String(n).padStart(2,'0');
 function update(){
 const t=Math.ceil((end-Date.now())/1000);
 if(t<=0){
  document.querySelector('#tuition .gift').hidden=true;bar.hidden=true;
  document.querySelectorAll('[data-fa-buy]').forEach(el=>el.disabled=true);
  document.querySelector('#ended').hidden=false;
  document.querySelector('[data-offer-copy]').textContent='Please contact an advisor for current tuition.';
  window.closeStore?.();return;
 }
 const value=Math.floor(t/86400)+'d '+pad(Math.floor(t/3600)%24)+':'+pad(Math.floor(t/60)%60)+':'+pad(t%60);
 ticks.forEach(node=>{node.textContent=value});setTimeout(update,1000);
 }
 update();
 const obs=new IntersectionObserver(entries=>{bar.classList.toggle('at-sale',entries[0].isIntersecting)},{threshold:0.19});
 obs.observe(document.querySelector('#tuition'));
 document.querySelectorAll('a[href$="#tuition"],a[href$="#lead-form"],a[href$="#fa"]').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();document.querySelector(a.hash)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 }));
})();
