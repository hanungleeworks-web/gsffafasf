/* =====================================================
   script.js — Botanical Intelligence 인터랙션 스크립트
===================================================== */

// ---- 1. 네비게이션: 스크롤 시 그림자 추가 ----
const navHeader = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  navHeader.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ---- 2. 햄버거 메뉴 토글 (모바일) ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const icon = hamburger.querySelector('.material-symbols-outlined');
  icon.textContent = mobileMenu.classList.contains('open') ? 'close' : 'menu';
});

// 모바일 메뉴 링크 클릭 시 닫기
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelector('.material-symbols-outlined').textContent = 'menu';
  });
});

// ---- 3. 스크롤 Fade-Up 애니메이션 (Intersection Observer) ----
const fadeEls = document.querySelectorAll('.fade-up');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target); // 한 번만 실행
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => fadeObserver.observe(el));

// ---- 4. 숫자 카운트업 애니메이션 (통계 배너) ----
const statNumbers = document.querySelectorAll('.stat-number');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800; // ms
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo 커브
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.4 });

statNumbers.forEach(el => countObserver.observe(el));

// ---- 5. 활성 네비게이션 링크 하이라이트 (스크롤 기반) ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionObserver.observe(s));

// ---- 6. 부드러운 스크롤 (앵커 링크) ----
document.querySelectorAll('a[href^="#"], button[data-href^="#"]').forEach(el => {
  el.addEventListener('click', (e) => {
    const href = el.getAttribute('href') || el.dataset.href;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80; // 고정 헤더 높이
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- 7. 특징 카드 — 마우스 기울기 효과 ----
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform =
      `translateY(-8px) scale(1.01) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- 8. CTA 섹션 — 배경 파티클 (가볍게) ----
(function createParticles() {
  const cta = document.querySelector('.cta-section');
  if (!cta) return;
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement('div');
    const size = Math.random() * 6 + 3;
    dot.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(160,244,200,${Math.random() * 0.3 + 0.1});
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      pointer-events: none;
      animation: particleDrift ${6 + Math.random() * 6}s ease-in-out infinite;
      animation-delay: ${Math.random() * 4}s;
    `;
    cta.appendChild(dot);
  }

  // 파티클 드리프트 키프레임 동적 주입
  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleDrift {
      0%, 100% { transform: translateY(0) scale(1); opacity: 0.5; }
      50%       { transform: translateY(-24px) scale(1.3); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
})();

// ---- 9. 페이지 로드 완료 후 히어로 텍스트 즉시 표시 ----
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.querySelectorAll('.hero .fade-up').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);
});
