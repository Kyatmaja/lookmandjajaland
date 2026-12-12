const $ = s => document.querySelector(s);

// Toggle menu mobile terpusat
const burger = $('.burger');
const navList = $('nav ul');
burger?.addEventListener('click', () => {
  navList?.classList.toggle('open');
});
navList?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navList.classList.remove('open'));
});

// Animasi scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// Lightbox zoom gambar (membuat elemen .lb jika belum ada di DOM)
let lb = $('.lb');
if (!lb && document.querySelector('[data-zoom]')) {
  lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Pratinjau gambar diperbesar');
  const lbImg = document.createElement('img');
  lbImg.alt = 'Pratinjau gambar';
  lb.appendChild(lbImg);
  document.body.appendChild(lb);
}

document.querySelectorAll('[data-zoom]').forEach(p => {
  p.addEventListener('click', () => {
    if (!lb) return;
    const img = lb.querySelector('img');
    if (img) {
      img.src = p.dataset.zoom;
      img.alt = p.querySelector('img')?.alt || 'Pratinjau gambar';
    }
    lb.classList.add('on');
  });
});

lb?.addEventListener('click', () => lb.classList.remove('on'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lb?.classList.contains('on')) {
    lb.classList.remove('on');
  }
});

// Form kontak: WhatsApp & Email
const f = $('#kontak');
if (f) {
  const buildText = () => {
    const d = new FormData(f);
    return [
      'Halo Lookman Djaja Land,',
      '',
      `Perusahaan: ${d.get('co') || '-'}`,
      `Email: ${d.get('em') || '-'}`,
      `Minat: ${d.get('sb') || '-'}`,
      '',
      `${d.get('msg') || ''}`
    ].join('\n');
  };
  const ok = () => f.reportValidity();

  $('#wa')?.addEventListener('click', () => {
    if (!ok()) return;
    const url = 'https://wa.me/6281330781781?text=' + encodeURIComponent(buildText());
    window.open(url, '_blank', 'noopener');
  });

  $('#ml')?.addEventListener('click', () => {
    if (!ok()) return;
    const subject = encodeURIComponent('Pertanyaan: ' + (f.sb?.value || 'Umum'));
    const body = encodeURIComponent(buildText());
    location.href = `mailto:lookmandjajacs@gmail.com?subject=${subject}&body=${body}`;
  });
}