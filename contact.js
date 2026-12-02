// Contact form: validates, then sends the message to your email through Web3Forms (free).
// SETUP: get a free access key at https://web3forms.com (enter your email, the key is emailed to you)
// and paste it below. Until then the form runs in demo mode: it shows the success message but sends nothing.
const WEB3FORMS_KEY='1c684dec-21f7-4a16-bb78-a8c248ed2ab7';

(()=>{
const form=document.getElementById('contact-form');
if(!form)return;
const status=document.getElementById('form-status');
const btn=form.querySelector('button[type=submit]');
const label=btn.querySelector('span');
const count=document.getElementById('msg-count');
const msg=form.elements.message;
const MAX=2000;

const clean=v=>v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'').trim();
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)&&!/[\r\n]/.test(v);
const rules={
 name:v=>clean(v).length>=2||'Please enter your name.',
 email:v=>emailOk(clean(v))||'Please enter a valid email address.',
 subject:v=>clean(v).length<=120||'Subject is too long (120 characters max).',
 message:v=>clean(v).length>=10||'Please write at least 10 characters.'
};
function check(f){
 const input=form.elements[f],res=rules[f](input.value),bad=res!==true;
 input.setAttribute('aria-invalid',bad);
 form.querySelector(`[data-err="${f}"]`).textContent=bad?res:'';
 return !bad;
}
Object.keys(rules).forEach(f=>{
 form.elements[f].addEventListener('blur',()=>check(f));
 form.elements[f].addEventListener('input',()=>{if(form.elements[f].getAttribute('aria-invalid')==='true')check(f)});
});
msg.addEventListener('input',()=>{count.textContent=`${msg.value.length} / ${MAX}`});

const show=(cls,html)=>{status.className='form-status '+cls;status.replaceChildren();
 if(typeof html==='string')status.textContent=html;else status.append(...html)};

form.addEventListener('submit',async e=>{
 e.preventDefault();show('','');
 if(!Object.keys(rules).map(check).every(Boolean)){form.querySelector('[aria-invalid="true"]').focus();return}
 if(form.elements.botcheck.checked){return} // spam trap: real people never tick this hidden box

 const data={name:clean(form.elements.name.value),email:clean(form.elements.email.value),
  subject:clean(form.elements.subject.value)||`Portfolio message from ${clean(form.elements.name.value)}`,
  message:clean(msg.value)};

 btn.disabled=true;label.textContent='Sending…';
 try{
  if(WEB3FORMS_KEY){
   const res=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
    body:JSON.stringify({access_key:WEB3FORMS_KEY,from_name:'Portfolio website',...data})});
   const out=await res.json().catch(()=>({}));
   if(!res.ok||out.success===false)throw new Error(out.message||'Request failed');
  }else{
   console.warn('Demo mode: add your Web3Forms access key in contact.js to receive messages by email.');
  }
  show('ok',`✓ Thanks, ${data.name.split(' ')[0]}! Your message was sent. I’ll reply to ${data.email} soon.`);
  if(typeof toast==='function')toast('Message sent successfully!');
  form.reset();count.textContent=`0 / ${MAX}`;
 }catch(err){
  console.warn(err);
  const a=document.createElement('a');a.href='mailto:rylemelecio7894@gmail.com';a.textContent='rylemelecio7894@gmail.com';
  show('fail',['Sorry, your message couldn’t be sent. Please email me directly at ',a,'.']);
 }finally{btn.disabled=false;label.textContent='Send message'}
});
})();