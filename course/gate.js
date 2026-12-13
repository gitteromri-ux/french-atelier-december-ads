(()=>{
 const path=location.pathname,store=/\/store(?:\/index\.html)?\/?$/.test(path);
 const params=new URLSearchParams(location.search);
 let ref='';
 try{ref=new URL(document.referrer).hostname}catch{}
 const meta=/^[A-Za-z0-9_-]{10,}$/.test(params.get('fbclid')||'')||/(^|\.)(facebook|instagram|messenger|fb)\.com$/.test(ref)||ref==='fb.me'||(params.get('utm_source')==='facebook'&&params.get('cq_src')==='facebook');
 if((store||/(^|\.)frenchatelierlive\.com$/.test(location.hostname))&&!meta){
 document.documentElement.hidden=true;location.replace('https://www.frenchatelierlive.com/');
 }
 window.addEventListener('message',e=>{
 const frame=document.querySelector('.store-powered iframe');
 if(frame&&e.source===frame.contentWindow&&e.data?.poweredHeight>0&&e.data.poweredHeight<3000)frame.style.setProperty('height',e.data.poweredHeight+'px','important');
 });
 document.addEventListener('submit',e=>{
 if(e.target.closest('#fa-ck'))return;
 e.preventDefault();e.stopImmediatePropagation();
 let msg=e.target.querySelector('[data-notice]');
 if(!msg){msg=document.createElement('p');msg.setAttribute('role','status');msg.dataset.notice='1';e.target.append(msg)}
 msg.textContent='Preview: no consultation request was sent.';
 },true);
})();
