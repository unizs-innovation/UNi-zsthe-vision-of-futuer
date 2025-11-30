
// particles init
tsParticles.load('tsparticles', {
  fpsLimit: 60,
  interactivity: { events: { onHover: { enable: true, mode: 'grab' }, onClick: { enable: true, mode: 'push' } } },
  particles: {
    number: { value: 60 },
    color: { value: ['#00bfff', '#7a5cff'] },
    links: { enable: true, color: '#00bfff', opacity: 0.06 },
    move: { enable: true, speed: 0.6 }
  }
});

// floating parallax effect for cards
const cards = document.querySelectorAll('.floating-card');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  cards.forEach((card, idx) => {
    const depth = Number(card.getAttribute('data-depth') || 20);
    const dx = (e.clientX - cx) / depth;
    const dy = (e.clientY - cy) / depth;
    card.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotateX(${dy/8}deg) rotateY(${dx/8}deg)`;
  });
});

// popup
function openPopup(){ const p=document.getElementById('popup'); p.style.display='flex'; p.setAttribute('aria-hidden','false'); }
function closePopup(){ const p=document.getElementById('popup'); p.style.display='none'; p.setAttribute('aria-hidden','true'); }

// simple contact form handling
function sendForm(e){ e.preventDefault(); alert('Thanks! We received your message. We will contact you soon.'); e.target.reset(); }

document.getElementById('year').innerText = new Date().getFullYear();
