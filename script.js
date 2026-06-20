/* ─────────────────────────────────────────────
   Nav – scroll & drawer
───────────────────────────────────────────── */
const nav       = document.querySelector('.nav');
const menuBtn   = document.getElementById('menuBtn');
const drawer    = document.getElementById('drawer');
const backdrop  = document.getElementById('backdrop');
const drawerClose = document.getElementById('drawerClose');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

function openDrawer() {
  drawer.classList.add('open');
  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  drawer.classList.remove('open');
  backdrop.classList.remove('show');
  document.body.style.overflow = '';
}

menuBtn.addEventListener('click', openDrawer);
drawerClose.addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);

document.querySelectorAll('.drawer-link').forEach(link => {
  link.addEventListener('click', closeDrawer);
});

/* ─────────────────────────────────────────────
   Intersection Observer – reveal on scroll
───────────────────────────────────────────── */
function addReveal() {
  const targets = document.querySelectorAll(
    '.section-tag, .section-title, .about-avatar, .about-text, .stats-row, ' +
    '.skill-group, .bars, .card, .tl-item, .contact-item, .contact-desc'
  );

  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => io.observe(el));
}

/* ─────────────────────────────────────────────
   Skill bars – animate when visible
───────────────────────────────────────────── */
function initBars() {
  const bars = document.querySelectorAll('.bar-item');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pct = entry.target.dataset.pct;
        const fill = entry.target.querySelector('.bar-fill');
        fill.style.width = pct + '%';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => io.observe(bar));
}

/* ─────────────────────────────────────────────
   Card hover – tilt effect (touch-friendly)
───────────────────────────────────────────── */
function initCardTilt() {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -12;
      card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ─────────────────────────────────────────────
   Smooth active nav link highlight
───────────────────────────────────────────── */
function initActiveSections() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.drawer-link');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${entry.target.id}`
            ? 'var(--text)'
            : '';
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => io.observe(s));
}

/* ─────────────────────────────────────────────
   Coffee Chat Modal
───────────────────────────────────────────── */
const FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSeoDj8iUHnl95etNstaAM-Wl7CijzqLSpsqA0li7MBAB3A7wQ/formResponse';
const FORM_VIEW   = 'https://docs.google.com/forms/d/e/1FAIpQLSeoDj8iUHnl95etNstaAM-Wl7CijzqLSpsqA0li7MBAB3A7wQ/viewform';

function initCoffeeModal() {
  const modal       = document.getElementById('coffeeModal');
  const coffeeBtn   = document.getElementById('coffeeBtn');
  const mBackdrop   = document.getElementById('modalBackdrop');
  const mClose      = document.getElementById('modalClose');
  const form        = document.getElementById('coffeeForm');
  const successEl   = document.getElementById('coffeeSuccess');

  function openModal() {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('cf-name').focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  coffeeBtn.addEventListener('click', openModal);
  mClose.addEventListener('click', closeModal);
  mBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  /* ── validation helpers ── */
  function setErr(id, msg) {
    const el = document.getElementById(id);
    el.textContent = msg;
    el.previousElementSibling.classList.toggle('invalid', !!msg);
  }

  function validate() {
    let ok = true;
    const name    = document.getElementById('cf-name').value.trim();
    const contact = document.getElementById('cf-contact').value.trim();
    const msg     = document.getElementById('cf-msg').value.trim();

    setErr('err-name',    name    ? '' : '이름을 입력해주세요.');
    setErr('err-contact', contact ? '' : '연락처를 입력해주세요.');
    setErr('err-msg',     msg     ? '' : '문의 내용을 입력해주세요.');

    if (!name || !contact || !msg) ok = false;
    return ok;
  }

  /* ── submit → Google Forms (no-cors fetch) ── */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const name    = document.getElementById('cf-name').value.trim();
    const contact = document.getElementById('cf-contact').value.trim();
    const msg     = document.getElementById('cf-msg').value.trim();

    const submitBtn = form.querySelector('.cform-submit');
    submitBtn.textContent = '전송 중...';
    submitBtn.disabled = true;

    /* Google Forms no-cors 제출 (entry ID는 실제 폼 소스에서 확인 후 교체) */
    const body = new URLSearchParams();
    body.append('entry.2005620554', name);    // TODO: replace with real entry ID
    body.append('entry.1045781291', contact); // TODO: replace with real entry ID
    body.append('entry.839337160',  msg);     // TODO: replace with real entry ID

    try {
      await fetch(FORM_ACTION, { method: 'POST', mode: 'no-cors', body });
    } catch (_) { /* no-cors always resolves – errors are expected */ }

    /* 구글 폼도 새 탭으로 열어 제출 이중 보장 */
    const prefill = new URL(FORM_VIEW);
    prefill.searchParams.set('usp', 'pp_url');
    window.open(prefill.toString(), '_blank', 'noopener');

    form.hidden = true;
    successEl.hidden = false;

    setTimeout(() => {
      form.reset();
      form.hidden = false;
      successEl.hidden = true;
      submitBtn.textContent = '신청하기 →';
      submitBtn.disabled = false;
      closeModal();
    }, 3500);
  });
}

/* ─────────────────────────────────────────────
   Init
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  addReveal();
  initBars();
  initCardTilt();
  initActiveSections();
  initCoffeeModal();
});
