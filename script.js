/* =====================================================
   script.js — Botanical Intelligence 다크 에디토리얼 인터랙션
===================================================== */

// ---- 1. 스크롤 퍼센트 업데이트 ----
const pctEl = document.getElementById('scrollPct');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const pct = total > 0 ? Math.round((window.scrollY / total) * 100) : 0;
  if (pctEl) pctEl.textContent = pct + '%';
}, { passive: true });

// ---- 2. Fade-up 애니메이션 ----
const fades = document.querySelectorAll('.feat-item, .stat-blk, .review-card, .app-left, .phone-dark');
fades.forEach(el => el.classList.add('fade-up'));

const fadeObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // 약간의 딜레이로 순차적 등장
      const siblings = [...entry.target.parentElement.children];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 80);
      fadeObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fades.forEach(el => fadeObs.observe(el));

// ---- 3. 카운트업 애니메이션 (통계) ----
const counters = document.querySelectorAll('.stat-big');
const cntObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target, 10);
    const dur = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4); // easeOutQuart
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    cntObs.unobserve(el);
  });
}, { threshold: 0.4 });
counters.forEach(el => cntObs.observe(el));

// ---- 4. 메뉴 버튼 (미니 오버레이) ----
const menuBtn = document.getElementById('menuBtn');
let menuOpen = false;

// 간단한 메뉴 오버레이 동적 생성
const overlay = document.createElement('div');
overlay.style.cssText = `
  position: fixed; inset: 0; background: rgba(0,0,0,0.97);
  z-index: 200; display: none; flex-direction: column;
  align-items: center; justify-content: center; gap: 2rem;
`;
overlay.innerHTML = `
  <button id="closeMenu" style="position:absolute;top:2rem;right:2rem;background:none;color:rgba(255,255,255,0.5);font-size:1.5rem;cursor:pointer;">✕</button>
  ${['Technology','Grow Guide','Shop','Support'].map(item =>
    `<a href="#" style="font-family:'Manrope',sans-serif;font-size:clamp(2.5rem,6vw,5rem);font-weight:800;color:rgba(255,255,255,0.85);letter-spacing:-0.04em;transition:color 0.2s;" onmouseover="this.style.color='#fff'" onmouseout="this.style.color='rgba(255,255,255,0.85)'">${item}</a>`
  ).join('')}
`;
document.body.appendChild(overlay);

menuBtn.addEventListener('click', () => {
  menuOpen = true;
  overlay.style.display = 'flex';
});
document.getElementById('closeMenu').addEventListener('click', () => {
  menuOpen = false;
  overlay.style.display = 'none';
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuOpen) {
    menuOpen = false;
    overlay.style.display = 'none';
  }
});

// ---- 5. 마우스 포지션에 따른 미묘한 궤도 기울기 ----
const orbitStage = document.querySelector('.orbit-stage');
if (orbitStage) {
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    orbitStage.style.transform = `rotate(${orbitStage._rotation || 0}deg) perspective(800px) rotateX(${dy * -8}deg) rotateY(${dx * 8}deg)`;
  }, { passive: true });
}

// ---- 6. 업로드 박스 드래그 앤 드롭 시각 효과 ----
const uploadBox = document.querySelector('.upload-box');
if (uploadBox) {
  ['dragover', 'dragenter'].forEach(evt => {
    uploadBox.addEventListener(evt, (e) => {
      e.preventDefault();
      uploadBox.style.background = 'rgba(61,220,132,0.12)';
      uploadBox.style.borderColor = 'rgba(61,220,132,0.4)';
    });
  });
  ['dragleave', 'drop'].forEach(evt => {
    uploadBox.addEventListener(evt, () => {
      uploadBox.style.background = '';
      uploadBox.style.borderColor = '';
    });
  });
}

// ---- 7. 히어로 헤드라인 글자 등장 효과 ----
window.addEventListener('DOMContentLoaded', () => {
  const headline = document.querySelector('.display-hero');
  if (!headline) return;
  headline.style.opacity = '0';
  headline.style.transform = 'translateY(20px)';
  headline.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  setTimeout(() => {
    headline.style.opacity = '1';
    headline.style.transform = 'translateY(0)';
  }, 400);
});
