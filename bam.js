// BAM effect for the "Mark as fixed" button (replaces the click handler from script.js)
(()=>{
const btn=document.getElementById('fix'),ticket=document.getElementById('ticket');
if(!btn||!ticket)return;
const colors=['#3d5afe','#ff9f1c','#12a36b','#e5484d','#a259ff'];

function burst(x,y){
 for(let i=0;i<70;i++){
  const p=document.createElement('i');p.className='bit';
  p.style.left=x+'px';p.style.top=y+'px';p.style.background=colors[i%colors.length];
  document.body.appendChild(p);
  const angle=Math.random()*Math.PI*2,power=80+Math.random()*200;
  const dx=Math.cos(angle)*power,dy=Math.sin(angle)*power,spin=Math.random()*720-360;
  p.animate([
   {transform:'translate(0,0) rotate(0)',opacity:1},
   {transform:`translate(${dx}px,${dy}px) rotate(${spin}deg)`,opacity:1,offset:.6},
   {transform:`translate(${dx*1.15}px,${dy+140}px) rotate(${spin*1.5}deg)`,opacity:0}
  ],{duration:900+Math.random()*500,easing:'cubic-bezier(.15,.7,.4,1)',fill:'forwards'}).onfinish=()=>p.remove();
 }
}

btn.onclick=()=>{
 const r=btn.getBoundingClientRect();
 btn.disabled=true;btn.textContent='Fixed ✓';
 ticket.classList.add('fixed','bam');
 document.getElementById('st').textContent='Fixed';
 document.getElementById('act').textContent='Reading this page';
 const stamp=document.createElement('div');
 stamp.className='stamp';stamp.textContent='BAM!';stamp.setAttribute('aria-hidden','true');
 ticket.appendChild(stamp);
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)burst(r.left+r.width/2,r.top+r.height/2);
 toast('Bug squashed! Thanks for taking a look.');
 setTimeout(()=>document.getElementById('contact').scrollIntoView({behavior:'smooth'}),2000);
};
})();