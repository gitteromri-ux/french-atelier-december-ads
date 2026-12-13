const header=document.querySelector('header'),menu=document.querySelector('#navToggle');
if(header&&!menu&&header.querySelector('nav')){
 const bt=document.createElement('button');bt.textContent='Menu';bt.className='rules-menu';bt.setAttribute('aria-expanded','false');header.querySelector('nav').after(bt);
 bt.onclick=()=>bt.setAttribute('aria-expanded',document.body.classList.toggle('nav-open'));
}
window.addEventListener('scroll',()=>header?.classList.toggle('scrolled',scrollY>42),{passive:true});
menu?.addEventListener('click',()=>menu.setAttribute('aria-expanded',document.body.classList.toggle('nav-open')));
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>document.body.classList.remove('nav-open'));
document.querySelectorAll('.faq-item').forEach(item=>{item.onclick=()=>item.classList.toggle('open')});
document.querySelectorAll('.reveal').forEach(x=>x.classList.add('in'));
const f=document.querySelector('#xentry');
if(f){
 const input=f.elements.date,choices=[...f.querySelectorAll('.xchoice button')],status=f.querySelector('[role=status]');
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date());
 function mode(free){
  choices.forEach((bt,i)=>bt.setAttribute('aria-pressed',Boolean(i)===free));
  document.querySelector('#dfield').hidden=free;input.disabled=free;input.required=!free;
  input.max=[today(),'2026-12-18'].sort()[0];status.textContent='Preview only. Use sample details. No entry will be sent.'
 }
 choices.forEach((bt,i)=>bt.onclick=()=>mode(!!i));mode(new URLSearchParams(location.search).get('free')==='1');
 const closed=()=>Date.now()>=Date.parse('2026-12-19T00:00:00-05:00');
 if(closed()){status.textContent='Entries closed on December 18.';f.querySelector('[type=submit]').disabled=true}
 f.addEventListener('submit',e=>{e.preventDefault();if(closed())return;
 if(f.elements.name.value.trim().length<2||!/^\+?[\d\s().-]+$/.test(f.elements.phone.value)||!/^1?\d{10}$/.test(f.elements.phone.value.replace(/\D/g,''))){status.textContent='Please enter your name and a valid US telephone number.';return}
 status.textContent=(input.disabled?'Free entry':'December enrollment entry')+' checked. Preview only: nothing was sent or saved.'});
}
