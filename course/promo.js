(()=>{
const frame=document.querySelector('#tuition iframe'),deadline=Date.parse('2026-12-19T00:00:00-05:00'),sale=Date.parse('2026-12-26T00:00:00-05:00');
const open=()=>Date.now()<deadline;
function clock(){
 frame.contentWindow.postMessage({time:document.querySelector('[data-tick]').textContent},'*');
 document.querySelector('#flight').hidden=!open();
 const v=document.querySelector('#flight video');if(v)v.playbackRate=.65;
 document.querySelectorAll('[data-draw]').forEach(n=>n.hidden=!open());
}
setInterval(clock,1000);clock();
function resize(){try{const h=frame.contentDocument.querySelector('#pricing').getBoundingClientRect().height;if(h>150)frame.style.setProperty('height',Math.ceil(h)+'px','important')}catch{}}
frame.addEventListener('load',resize);resize();
window.addEventListener('message',e=>{
 if(e.source!==frame.contentWindow)return;
 if(e.data?.tuition>180&&e.data.tuition<4000)frame.style.setProperty('height',e.data.tuition+'px','important');
 if(e.data==='enroll-course'&&Date.now()<sale)document.querySelector('[data-fa-buy]').click();
});
let accepted=false;
new IntersectionObserver(([e])=>e.target.classList.toggle('in-view',e.isIntersecting)).observe(document.querySelector('#flight'));
window.insertCode=body=>{
 const box=document.createElement('div');box.className='codebox';
 box.innerHTML='<label for="promo-code">Christmas promo code</label><div><input type="text" id="promo-code" value="XmasParis" spellcheck="false"><button type="button">Apply</button></div><p role="status"></p><small data-draw>Eligible US residents 18+ are entered after payment through Dec 18. One entry per person. <a target="_blank" href="christmas/terms.html">Rules</a> · <a target="_blank" href="christmas/enter.html?free=1#enter">Free entry</a></small>';
 body.querySelector('.fa-ck-head').after(box);
 const input=box.querySelector('input'),msg=box.querySelector('p'),btn=box.querySelector('button');
 const refresh=()=>{msg.textContent=accepted?'Applied: $79 today, then 4 × $179. Total $795.':'Apply XmasParis for 55% off month one.';btn.textContent=accepted?'Applied':'Apply';btn.disabled=accepted;body.querySelectorAll('.fa-ck-promo').forEach(n=>n.hidden=true);box.querySelector('small').hidden=!open()};
 input.oninput=()=>{accepted=false;refresh()};
 btn.onclick=()=>{accepted=Date.now()<sale&&input.value.trim().toLowerCase()==='xmasparis';refresh();if(!accepted){msg.textContent='Code not recognized. Enter XmasParis.';input.focus()}else input.value='XmasParis'};
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();btn.click()}};refresh()
};
window.codeReady=body=>{if(!accepted)body.querySelector('.codebox button').click();return accepted&&Date.now()<sale};
window.codeReview=body=>{body.querySelector('.method-tabs').insertAdjacentHTML('beforebegin','<p><b>XmasParis applied</b> · $100 saved</p><p data-draw>Eligible entries are submitted only after confirmed payment. This preview does not enter you.</p>');clock()};
})();
