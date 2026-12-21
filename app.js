const $=s=>document.querySelector(s)
$('.menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
document.addEventListener('click',e=>document.querySelectorAll('nav details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false}))
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('details').forEach(d=>d.open=false);$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded',false)}})
for(const f of document.forms){
const message=()=>['Hola, AG Motors. '+f.dataset.subject,...Array.from(new FormData(f),([k,v])=>v.trim()?k+': '+v:'').filter(Boolean)].join('\n')
const whatsapp=()=>window.open('https://wa.me/34644870593?text='+encodeURIComponent(message()),'_blank','noopener')
f.onsubmit=e=>{e.preventDefault();if(f.classList.contains('mini'))return whatsapp();location.href='mailto:info@agcheckimport.es?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(message());f.querySelector('small').textContent='Completa el envío en tu aplicación de correo. Si no se abre, escríbenos a info@agcheckimport.es.'}
const w=f.querySelector('[data-wa]');if(w)w.onclick=()=>{if(f.reportValidity())whatsapp()}
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>{x.setAttribute('aria-pressed',x===b);document.getElementById(x.dataset.tab).hidden=x!==b})})
document.querySelectorAll('[data-choice]').forEach(a=>a.onclick=()=>{const sel=$('select[name="Servicio"]');if(sel)sel.value=a.dataset.choice})
