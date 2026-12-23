(()=>{const $=s=>document.querySelector(s),btn=$('.menu-btn'),menu=$('#menu');
const toggle=o=>{menu.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
btn.onclick=()=>toggle(!menu.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){toggle(false);btn.focus()}});
const ur={home:'ہوم',about:'ہمارے بارے میں',services:'خدمات',team:'ٹیم',clients:'کلائنٹس',faq:'سوالات',contact:'رابطہ'},en={};let on=false;
$('#lang-toggle').onclick=()=>{on=!on;document.documentElement.dir=on?'rtl':'ltr';document.body.lang=on?'ur':'en';$('#lang-label').textContent=on?'English':'اردو';
document.querySelectorAll('[data-nav]').forEach(a=>{const s=a.firstElementChild,k=a.dataset.nav;en[k]??=s.textContent;s.textContent=on?ur[k]:en[k]});
const h=$('#hero-title');if(h){h.dataset.en??=h.textContent;h.textContent=on?'آپ کے قانونی حقوق۔ ہمارا عزم۔':h.dataset.en}};
const slug=t=>t.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
if(/services(\.html)?$/.test(location.pathname)){document.querySelectorAll('main h2,main h3').forEach(h=>{let c=h;while(c.parentElement&&!c.querySelector('a'))c=c.parentElement;const a=c.querySelector('a[href^="contact"]');if(a&&c.tagName!=='MAIN'){c.id=slug(h.textContent);a.href='contact.html?service='+c.id+'#contact-form'}});
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()}
const f=$('#contact-form');if(!f)return;const st=$('#contact-status'),want=new URLSearchParams(location.search).get('service');
const sel=f.querySelector('select[name=service]')||f.querySelectorAll('select')[1];
if(want&&sel)for(const o of sel.options)if(slug(o.text)===want)sel.value=o.value;
const say=(t,bad)=>{st.classList.remove('hidden');st.textContent=t;st.style.color=bad?'#ba1a1a':'#003426'};st.setAttribute('role','status');
const text=()=>[...f.elements].filter(e=>e.name&&e.name!=='website'&&e.value).map(e=>(e.labels[0]?.textContent.trim()||e.name)+': '+e.value.trim()).join('\n');
const ready=()=>{if(f.website.value)return false;if(!f.reportValidity()){say('Please complete the highlighted fields.',true);return false}if(f.phone.value.replace(/\D/g,'').length<10){say('Enter a phone number with at least 10 digits.',true);f.phone.focus();return false}return true};
f.onsubmit=async e=>{e.preventDefault();if(!ready())return;
if(f.dataset.endpoint){const b=f.querySelector('[type=submit]');b.disabled=true;say('Sending…');
try{const r=await fetch(f.dataset.endpoint,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();say('Your request was sent. We will contact you.')}catch{say('Your request was not sent. Call +92 300 6622189 or try again.',true)}b.disabled=false;return}
window.open('https://wa.me/923006622189?text='+encodeURIComponent(text()),'_blank','noopener');say('Press Send in WhatsApp to deliver your message. If it did not open, use email below.')};
$('#by-email').onclick=()=>{if(!ready())return;location.href='mailto:asma@asmalawyersinpakistan.com?subject='+encodeURIComponent(f.subject.value)+'&body='+encodeURIComponent(text());say('Press Send in your email app to deliver your message.')}})();
