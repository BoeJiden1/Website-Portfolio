// Load repositories live from the GitHub API (runs after script.js, which draws the featured cards)
(async()=>{
const user='BoeJiden1';
const grid=document.getElementById('grid');
if(!grid)return;

const note=document.createElement('p');
note.className='gh-note';note.setAttribute('role','status');
note.textContent='Loading repositories from GitHub…';
grid.before(note);

// create an element with plain text (API text is never inserted as HTML)
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const link=(url,text)=>{const a=el('a','',text);a.href=url;a.target='_blank';a.rel='noopener';return a};
const meta=r=>{
 const date=new Date(r.pushed_at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
 return el('div','gh-meta',[r.language,'★ '+r.stargazers_count,'Updated '+date].filter(Boolean).join(' · '));
};

// card for a repo that is not in the featured list
function card(r){
 const a=el('article','card proj rv');
 const body=el('div','body'),links=el('div','plinks');
 if(/^https?:\/\//i.test(r.homepage||''))links.append(link(r.homepage,'Live demo'));
 links.append(link(r.html_url,'Source code'));
 body.append(el('span','role','GitHub repository'),el('h3','',r.name.replace(/[-_]+/g,' ').trim()),el('p','',r.description||'No description yet.'),meta(r),links);
 // screenshot: put images/<repo-name>.png (or .jpg) in your images folder, e.g. images/Website-Portfolio.png
 const shot=el('div','shot',r.name);
 const img=document.createElement('img');
 img.alt=r.name+' screenshot';img.loading='lazy';
 let tries=['png','jpg','webp'];
 const next=()=>{const ext=tries.shift();if(!ext){img.remove();return}img.src=`images/${r.name}.${ext}`};
 img.onerror=next;next();
 shot.append(img);
 a.append(shot,body);
 a.addEventListener('mousemove',e=>{const b=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-b.left)+'px');a.style.setProperty('--my',(e.clientY-b.top)+'px')});
 return a;
}

try{
 const res=await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`,{headers:{Accept:'application/vnd.github+json'}});
 if(!res.ok)throw new Error('GitHub API returned '+res.status);
 const repos=(await res.json()).filter(r=>!r.fork&&r.name.toLowerCase()!==user.toLowerCase());
 const featured=[...grid.children];
 repos.forEach(r=>{
  const i=projects.findIndex(p=>p.repo.toLowerCase()===r.name.toLowerCase());
  if(i>-1){featured[i].querySelector('.plinks').before(meta(r));return}
  const c=card(r);grid.appendChild(c);io.observe(c);
 });
 note.textContent=`Live from GitHub: ${repos.length} public ${repos.length===1?'repository':'repositories'}.`;
}catch(err){
 console.warn(err);
 note.textContent='Couldn’t load live data from GitHub, so only featured projects are shown. ';
 note.append(link(`https://github.com/${user}?tab=repositories`,'View all repositories'));
}
})();