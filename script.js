// Navbar scroll
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', scrollY > 60);
  });

  // Parallax hero bg (desktop only)
  const heroBg = document.getElementById('heroBg');
  window.addEventListener('scroll', () => {
    if (window.innerWidth > 991) {
      heroBg.style.transform = `translateY(${scrollY * 0.28}px)`;
    }
  });

  // Hamburger toggle
  let navOpen = false;
  function toggleNav() {
    navOpen = !navOpen;
    const btn = document.getElementById('hamburgerBtn');
    const menu = document.getElementById('navMenu');
    btn.classList.toggle('open', navOpen);
    if (navOpen) {
      menu.style.display = 'block';
      menu.style.animation = 'fadeInDown 0.3s ease forwards';
    } else {
      menu.style.display = 'none';
    }
  }

  // Close nav on outside click
  document.addEventListener('click', (e) => {
    const navbar = document.getElementById('navbar');
    if (navOpen && !navbar.contains(e.target)) {
      toggleNav();
    }
  });

  // Fade up observer
  const fadeEls = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  fadeEls.forEach(el => observer.observe(el));

  // Counter animation
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = +e.target.dataset.target;
        const duration = 1600;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          e.target.textContent = Math.floor(current).toLocaleString();
          if (current >= target) clearInterval(timer);
        }, 16);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  counters.forEach(c => counterObserver.observe(c));

  // Gallery
  let gIdx = 0;
  const track = document.getElementById('galleryTrack');
  const slides = track.querySelectorAll('.gallery-slide');
  let visCount = window.innerWidth < 576 ? 1 : window.innerWidth < 992 ? 2 : 3;
  const maxIdx = slides.length - visCount;

  const dotsContainer = document.getElementById('galleryDots');
  for (let i = 0; i <= maxIdx; i++) {
    const d = document.createElement('div');
    d.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    d.onclick = () => { gIdx = i; moveGallery(); };
    dotsContainer.appendChild(d);
  }

  function updateDots() {
    document.querySelectorAll('.gallery-dot').forEach((d, i) => d.classList.toggle('active', i === gIdx));
  }
  function moveGallery() {
    track.style.transform = `translateX(-${gIdx * (100 / visCount)}%)`;
    updateDots();
  }
  function galleryNext() { gIdx = gIdx >= maxIdx ? 0 : gIdx + 1; moveGallery(); }
  function galleryPrev() { gIdx = Math.max(gIdx - 1, 0); moveGallery(); }
  setInterval(galleryNext, 3800);

  // Captcha
  function genCaptcha() {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    return { q: `${a} + ${b} =`, ans: a + b };
  }
  const c1 = genCaptcha();
  document.getElementById('captchaQ').textContent = c1.q;
  const c2 = genCaptcha();
  document.getElementById('captchaQ2').textContent = c2.q;

  // Toast
  function showToast() {
    const t = document.getElementById('successToast');
    t.style.display = 'block';
    setTimeout(() => { t.style.display = 'none'; }, 4200);
  }

  function submitHeroForm() {
    const n = document.getElementById('heroName').value.trim();
    const p = document.getElementById('heroPhone').value.trim();
    const cap = parseInt(document.getElementById('heroCaptcha').value);
    if (!n || !p) { alert('Please fill in your name and phone.'); return; }
    if (isNaN(cap) || cap !== c1.ans) { alert('Incorrect security answer.'); return; }
    showToast();
    document.getElementById('heroName').value = '';
    document.getElementById('heroPhone').value = '';
    document.getElementById('heroCaptcha').value = '';
    document.getElementById('heroPreference').selectedIndex = 0;
  }

  function submitContactForm() {
    const n = document.getElementById('contactName').value.trim();
    const p = document.getElementById('contactPhone').value.trim();
    const cap = parseInt(document.getElementById('contactCaptcha').value);
    if (!n || !p) { alert('Please fill in your name and phone.'); return; }
    if (isNaN(cap) || cap !== c2.ans) { alert('Incorrect security answer.'); return; }
    showToast();
    document.getElementById('contactName').value = '';
    document.getElementById('contactPhone').value = '';
    document.getElementById('contactMessage').value = '';
    document.getElementById('contactCaptcha').value = '';
  }

  // Mobile nav animation style
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInDown {
      from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
      to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
  `;
  document.head.appendChild(style);

  (function () {
  const bar = document.getElementById("mobileStickyBar");

  function handleResize() {
    if (window.innerWidth <= 991) {
      bar.style.display = "flex";
      document.body.style.paddingBottom = "65px";
    } else {
      bar.style.display = "none";
      document.body.style.paddingBottom = "0";
    }
  }

  handleResize();
  window.addEventListener("resize", handleResize);

  // Optional: Hide on scroll down, show on scroll up
  let lastScroll = 0;
  window.addEventListener("scroll", function () {
    let currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll) {
      bar.style.transform = "translateY(100%)"; // hide
    } else {
      bar.style.transform = "translateY(0)"; // show
    }

    lastScroll = currentScroll;
  });

})();

// CLICK TRACKING (for ads optimization)
function trackClick(type) {
  console.log("User clicked:", type);

  // Example: Google Ads / Analytics event
  // gtag('event', type, { event_category: 'sticky_bar' });
}