const $=s=>document.querySelector(s);
$('.burger')?.addEventListener('click',()=>$('nav ul').classList.toggle('open'));
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const lb=$('.lb');document.querySelectorAll('[data-zoom]').forEach(p=>p.addEventListener('click',()=>{lb.querySelector('img').src=p.dataset.zoom;lb.classList.add('on')}));
lb?.addEventListener('click',()=>lb.classList.remove('on'));
const f=$('#kontak');
if(f){const get=()=>{const d=new FormData(f);return `Halo Lookman Djaja Land,%0A%0APerusahaan: ${d.get('co')}%0AEmail: ${d.get('em')}%0AMinat: ${d.get('sb')}%0A%0A${encodeURIComponent(d.get('msg')||'')}`};
const ok=()=>f.reportValidity();
$('#wa').addEventListener('click',()=>{if(ok())window.open('https://wa.me/6281330781781?text='+get(),'_blank')});
$('#ml').addEventListener('click',()=>{if(ok())location.href='mailto:lookmandjajaland@gmail.com?subject='+encodeURIComponent('Pertanyaan: '+f.sb.value)+'&body='+get()})}
