(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-header nav');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));

  // Reading progress
  const progress = document.getElementById('progress');
  const backTop = document.createElement('button');
  backTop.className = 'back-to-top';
  backTop.type = 'button';
  backTop.setAttribute('aria-label', 'Trở về đầu trang');
  backTop.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.appendChild(backTop);

  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
    backTop.classList.toggle('is-visible', window.scrollY > 420);
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  // Moving portfolio marquee
  const header = document.querySelector('.site-header');
  if (header && !document.querySelector('.marquee')) {
    const marquee = document.createElement('div');
    marquee.className = 'marquee';
    marquee.setAttribute('aria-label', 'K71 Tài năng Hóa học · HUS · Digital Portfolio');
    marquee.innerHTML = '<div class="marquee-track"><span>K71 TÀI NĂNG HÓA HỌC</span><i>✳</i><span>HUS · VNU</span><i>✳</i><span>DIGITAL LEARNING PORTFOLIO</span><i>✳</i><span>LEARN · EXPLORE · CREATE</span><i>✳</i><span>K71 TÀI NĂNG HÓA HỌC</span><i>✳</i><span>HUS · VNU</span><i>✳</i><span>DIGITAL LEARNING PORTFOLIO</span><i>✳</i><span>LEARN · EXPLORE · CREATE</span><i>✳</i></div>';
    header.insertAdjacentElement('afterend', marquee);
  }

  // Reveal content as it enters the viewport
  const revealTargets = document.querySelectorAll('.hero-grid > div, .stat, .section-head, .project-card, .feature, .about-grid > *, .principle, .page-heading, .report-hero, .document > *, .report-inline-figure, .evidence, .report-sequence, .summary-card, .timeline-item');
  revealTargets.forEach((el, index) => {
    if (el.closest('.hero-grid') && el.closest('.hero')) el.classList.add('hero-enter');
    else el.classList.add('reveal');
    if (el.classList.contains('project-card') || el.classList.contains('stat') || el.classList.contains('principle')) {
      el.style.setProperty('--reveal-delay', `${(index % 4) * 85}ms`);
    }
  });

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('.reveal, .hero-enter').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal, .hero-enter').forEach(el => el.classList.add('is-in'));
  }
})();
