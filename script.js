const projects=[
{n:"LungSight AI",role:"Project Manager",img:"lungsight.png",d:"AI-powered chest X-ray triage and hospital management platform that speeds up radiologist reviews, with 89.2%+ sensitivity and under 3.2 seconds of analysis.",t:["Python","Streamlit","Supabase","ResNet-50"],repo:"LungSightAI",live:"https://lungsight-ai.streamlit.app"},
{n:"Solera ERP System",role:"Developer",img:"solera-erp.png",d:"Django ERP for inventory, requisitions, purchase orders and suppliers, with role-based dashboards, approval workflows, activity logging and PDF generation.",t:["Django","SQLite","Pandas","ReportLab"],repo:"SOLERA-ERP-SYSTEM"},
{n:"Room Scheduling System",role:"Full-stack Developer",img:"room-scheduling.png",d:"Room booking platform with PostgreSQL stored procedures, row-level security, audit triggers, recurring bookings and a 12-theme CSS system.",t:["Laravel 12","Livewire","PostgreSQL"],repo:"Room-Scheduling-System"},
{n:"Save & Smile Dental Clinic",role:"Project Manager",img:"save-and-smile.png",d:"Dental clinic system with a PyQt5 desktop app and a PHP website for appointments, patient records and Gmail notifications.",t:["PHP","PyQt5","MySQL"],repo:"Save-and-Smile-Dental-Clinic-Appointment-System"},
{n:"Senior Citizen Assistance System",role:"Developer",img:"senior-citizen.png",d:"ASP.NET MVC app for managing senior citizens, financial assistance records and reports, with ZKTeco fingerprint enrollment and biometric verification.",t:["ASP.NET MVC 5","C#","SQL Server","Biometrics"],repo:"Senior-Citizen-Financial-Assistance-System-Biometric-"},
{n:"Mini Enrollment System",role:"Developer",img:"enrollment.png",d:"Student enrollment web app where students register, submit details, pick courses and log in to view their enrollment records.",t:["Django","SQLite","Responsive UI"],repo:"-Mini-Enrollment-System-Django-"}];
const IC={
'Python':`<svg viewBox='0 0 40 40'><rect x='9' y='6' width='17' height='16' rx='7' fill='#3776ab'/><rect x='14' y='18' width='17' height='16' rx='7' fill='#ffd43b'/><circle cx='14.500' cy='11.500' r='1.600' fill='#fff'/><circle cx='25.500' cy='28.500' r='1.600' fill='#3776ab'/></svg>`,
'HTML':`<svg viewBox='0 0 40 40'><path d='M7 5h26l-2.400 27L20 36 9.400 32z' fill='#e44d26'/><path d='M20 8v26l9-3 2-21z' fill='#f16529'/><text x='20' y='26' text-anchor='middle' font-size='15' font-weight='700' fill='#fff' font-family='Arial'>5</text></svg>`,
'CSS':`<svg viewBox='0 0 40 40'><path d='M7 5h26l-2.400 27L20 36 9.400 32z' fill='#1572b6'/><path d='M20 8v26l9-3 2-21z' fill='#33a9dc'/><text x='20' y='26' text-anchor='middle' font-size='15' font-weight='700' fill='#fff' font-family='Arial'>3</text></svg>`,
'PHP':`<svg viewBox='0 0 40 40'><ellipse cx='20' cy='20' rx='17' ry='10' fill='#777bb3'/><text x='20' y='24' text-anchor='middle' font-size='11' font-weight='700' fill='#fff' font-family='Arial'>php</text></svg>`,
'C#':`<svg viewBox='0 0 40 40'><path d='M20 4l14 8v16l-14 8-14-8V12z' fill='#68217a'/><text x='20' y='25' text-anchor='middle' font-size='13' font-weight='700' fill='#fff' font-family='Arial'>C#</text></svg>`,
'SQL':`<svg viewBox='0 0 40 40' fill='none' stroke='#d98a1c' stroke-width='2.500'><ellipse cx='20' cy='10' rx='10' ry='4'/><path d='M10 10v20c0 2.200 4.500 4 10 4s10-1.800 10-4V10M10 20c0 2.200 4.500 4 10 4s10-1.800 10-4'/></svg>`,
'Django':`<svg viewBox='0 0 40 40'><rect x='5' y='5' width='30' height='30' rx='8' fill='#1f8a5b'/><text x='20' y='26' text-anchor='middle' font-size='16' font-weight='700' fill='#fff' font-family='Arial'>dj</text></svg>`,
'ASP.NET':`<svg viewBox='0 0 40 40'><rect x='5' y='5' width='30' height='30' rx='8' fill='#512bd4'/><text x='20' y='24' text-anchor='middle' font-size='11' font-weight='700' fill='#fff' font-family='Arial'>.NET</text></svg>`,
'PyQt':`<svg viewBox='0 0 40 40'><rect x='5' y='5' width='30' height='30' rx='8' fill='#41cd52'/><text x='20' y='26' text-anchor='middle' font-size='15' font-weight='700' fill='#fff' font-family='Arial'>Qt</text></svg>`,
'Laravel':`<svg viewBox='0 0 40 40'><rect x='5' y='5' width='30' height='30' rx='8' fill='#ff2d20'/><text x='20' y='28' text-anchor='middle' font-size='20' font-weight='700' fill='#fff' font-family='Arial'>L</text></svg>`,
'Figma':`<svg viewBox='0 0 40 40'><path d='M14 4h6v10h-6a5 5 0 010-10z' fill='#f24e1e'/><path d='M20 4h6a5 5 0 010 10h-6z' fill='#ff7262'/><path d='M14 14h6v10h-6a5 5 0 010-10z' fill='#a259ff'/><circle cx='25' cy='19' r='5' fill='#1abcfe'/><path d='M20 24v5a5 5 0 11-5-5z' fill='#0acf83'/></svg>`,
'Git':`<svg viewBox='0 0 40 40'><rect x='8' y='8' width='24' height='24' rx='4' transform='rotate(45 20 20)' fill='#f05032'/><g stroke='#fff' stroke-width='2.400' fill='#fff'><path d='M16 17l5 5M20 14v4' fill='none'/><circle cx='16' cy='16' r='2.400'/><circle cx='22' cy='23' r='2.400'/><circle cx='21' cy='13' r='2.400'/></g></svg>`,
'GitHub':`<svg viewBox='0 0 40 40'><circle cx='20' cy='20' r='15' fill='#4a5568'/><path d='M13 20c0-5 3-7 7-7s7 2 7 7c0 4-3 6-7 6s-7-2-7-6z' fill='#fff'/><path d='M13 12l4 3M27 12l-4 3' stroke='#fff' stroke-width='3' stroke-linecap='round'/></svg>`,
'Google Workspace':`<svg viewBox='0 0 40 40' fill='none' stroke-width='5' stroke-dasharray='17.300 51.800' transform='rotate(-45)'><circle cx='20' cy='20' r='11' stroke='#ea4335'/><circle cx='20' cy='20' r='11' stroke='#fbbc05' stroke-dashoffset='-17.300'/><circle cx='20' cy='20' r='11' stroke='#34a853' stroke-dashoffset='-34.600'/><circle cx='20' cy='20' r='11' stroke='#4285f4' stroke-dashoffset='-51.800'/></svg>`,
'Microsoft Office':`<svg viewBox='0 0 40 40'><path d='M9 14l13-7v26l-13-7z' fill='#d83b01'/><path d='M22 7l9 3v20l-9 3z' fill='#ff8f6b'/></svg>`,
'Notion':`<svg viewBox='0 0 40 40'><rect x='8' y='7' width='24' height='26' rx='4' fill='#fff' stroke='#3b3b3b' stroke-width='2.500'/><text x='20' y='27' text-anchor='middle' font-size='16' font-weight='700' fill='#111' font-family='Georgia'>N</text></svg>`,
'Jira (Basic)':`<svg viewBox='0 0 40 40'><path d='M20 6l13 14-13 14L7 20z' fill='#2684ff'/><path d='M20 14l6 6-6 6-6-6z' fill='#fff'/></svg>`,
'Manual Testing':`<svg viewBox='0 0 40 40' fill='none' stroke='#12a36b' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><circle cx='20' cy='20' r='14'/><path d='M13 20.500l5 5 9-10'/></svg>`,
'Bug Reporting':`<svg viewBox='0 0 40 40' fill='none' stroke='#e5484d' stroke-width='2.800' stroke-linecap='round' stroke-linejoin='round'><ellipse cx='20' cy='23' rx='7' ry='9'/><path d='M15 14a5 5 0 0110 0M13 22H7M33 22h-6M14 29l-5 4M26 29l5 4M14 17l-5-3M26 17l5-3M20 14v18'/></svg>`,
'Regression Checks':`<svg viewBox='0 0 40 40' fill='none' stroke='#0f8b8d' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M31 20a11 11 0 11-3.200-7.800M31 7v7h-7'/></svg>`,
'Security Testing':`<svg viewBox='0 0 40 40' fill='none' stroke='#6b4fbb' stroke-width='2.800' stroke-linecap='round' stroke-linejoin='round'><path d='M20 5l12 4v9c0 8-5 14-12 17-7-3-12-9-12-17V9z'/><path d='M15 20l4 4 7-8'/></svg>`,
'Technical Docs':`<svg viewBox='0 0 40 40' fill='none' stroke='#8a94a6' stroke-width='2.800' stroke-linecap='round' stroke-linejoin='round'><path d='M12 5h12l6 6v24H12z'/><path d='M24 5v6h6M16 18h10M16 24h10M16 30h6'/></svg>`};
const stack=[
{t:"Languages",d:"What I write code in",s:8,i:[["Python","Py","#3776ab"],["HTML","H5","#e44d26"],["CSS","CSS","#1572b6"],["PHP","php","#777bb3"],["C#","C#","#68217a"],["SQL","SQL","#d98a1c"]]},
{t:"Frameworks",d:"Apps I build with",s:4,i:[["Django","dj","#1f8a5b"],["ASP.NET",".NET","#512bd4"],["PyQt","Qt","#2fa84a"],["Laravel","Lv","#e0301e"]]},
{t:"Design and tools",d:"How I design and ship",s:5,i:[["Figma","Fg","#a259ff"],["Git","Git","#f05032"],["GitHub","GH","#4a5568"]]},
{t:"Workspace",d:"How I stay organized",s:7,i:[["Google Workspace","G","#4285f4"],["Microsoft Office","Of","#d83b01"],["Notion","N","#3b3b3b"],["Jira (Basic)","Ji","#0052cc"]]},
{t:"Testing",d:"How I check my work",s:12,i:[["Manual Testing","QA","#12a36b"],["Bug Reporting","Bug","#e5484d"],["Regression Checks","Rg","#0f8b8d"],["Security Testing","Sec","#6b4fbb"],["Technical Docs","Doc","#5b6472"]]}];
document.getElementById('stack').innerHTML=stack.map(c=>`<div class="st rv" style="--s:${c.s}"><div class="st-head"><h3>${c.t}</h3><span>${c.d}</span></div><div class="items">${c.i.map(x=>`<div class="it" style="--c:${x[2]}"><span class="ic">${IC[x[0]]||x[1]}</span>${x[0]}</div>`).join('')}</div></div>`).join('');
const g=document.getElementById('grid');
projects.forEach(p=>{
 const a=document.createElement('article');a.className='card proj rv';
 a.innerHTML=`<div class="shot">Add screenshot<br>images/${p.img}<img src="images/${p.img}" alt="${p.n} screenshot" onerror="this.remove()"></div>
 <div class="body"><span class="role">${p.role}</span><h3>${p.n}</h3><p>${p.d}</p>
 <div class="tags">${p.t.map(x=>`<span>${x}</span>`).join('')}</div>
 <div class="plinks">${p.live?`<a href="${p.live}" target="_blank" rel="noopener">Live demo</a>`:''}<a href="https://github.com/BoeJiden1/${p.repo}" target="_blank" rel="noopener">Source code</a></div></div>`;
 a.addEventListener('mousemove',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-r.left)+'px');a.style.setProperty('--my',(e.clientY-r.top)+'px')});
 g.appendChild(a)});
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
// progress bar
addEventListener('scroll',()=>{const h=document.documentElement;document.getElementById('bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
// theme
const root=document.documentElement;
try{const s=localStorage.getItem('theme');if(s)root.dataset.theme=s}catch(e){}
document.getElementById('theme').onclick=()=>{
 const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
 root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};
// bug ticket
const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3200)};
document.getElementById('fix').onclick=()=>{
 const t=document.getElementById('ticket');t.classList.add('fixed');
 document.getElementById('st').textContent='Fixed';document.getElementById('act').textContent='Reading this page';
 toast('Thanks for taking a look!');
 setTimeout(()=>document.getElementById('contact').scrollIntoView({behavior:'smooth'}),900)};

// mobile menu
(()=>{const m=document.getElementById('menu'),l=document.getElementById('links');
const set=o=>{l.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'✕':'☰'};
m.onclick=()=>set(!l.classList.contains('open'));
l.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)))})();

// email button: open Gmail compose on desktop, normal mailto (Gmail app / default mail app) on phones
(()=>{const a=document.getElementById('mail');if(!a)return;
const to='rylemelecio7894@gmail.com',su='Internship opportunity for Ryle',body='Hi Ryle,\n\nI saw your portfolio and would like to talk about...\n';
a.addEventListener('click',e=>{
 if(matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent))return;
 e.preventDefault();
 window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to)+'&su='+encodeURIComponent(su)+'&body='+encodeURIComponent(body),'_blank','noopener')})})();

// profile photo preview
(()=>{const av=document.querySelector('.avatar'),lb=document.getElementById('lb');if(!av||!lb)return;
const big=lb.querySelector('img'),x=lb.querySelector('.lb-x');
const open=()=>{const im=av.querySelector('img');if(!im)return;big.src=im.src;lb.classList.add('show');document.body.style.overflow='hidden';x.focus()};
const close=()=>{lb.classList.remove('show');document.body.style.overflow='';av.focus()};
av.addEventListener('click',open);
av.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
lb.addEventListener('click',e=>{if(e.target!==big)close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&lb.classList.contains('show'))close()})})();