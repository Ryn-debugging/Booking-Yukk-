// Navbar shadow on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 20));

// Mobile menu
const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');
burger.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});

// Lightbox BMC
const lb = document.getElementById('lightbox');
document.getElementById('showBmc').addEventListener('click', () => lb.classList.add('open'));
document.getElementById('lbClose').addEventListener('click', () => lb.classList.remove('open'));
lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

// Booking via WhatsApp
const waForm = document.getElementById('waBookingForm');
if (waForm) {
  waForm.addEventListener('submit', e => {
    e.preventDefault();
    const waNumber = '6285793830821'; // 
    const nama = document.getElementById('waNama').value.trim();
    const layanan = document.getElementById('waLayanan').value.trim();
    const tanggal = document.getElementById('waTanggal').value;
    if (!nama || !layanan || !tanggal) return;

    const pesan = `Halo BookingYukk! Saya ingin booking:\n- Nama: ${nama}\n- Layanan: ${layanan}\n- Tanggal: ${tanggal}`;
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(pesan)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
