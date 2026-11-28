const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const sections = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || motionPreference.matches) continue;
      target.setAttribute('data-revealed', '');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px 12px', threshold: 0 });

  const syncMotionPreference = () => {
    observer.disconnect();
    if (motionPreference.matches) return;
    for (const section of sections) {
      if (!section.hasAttribute('data-revealed')) observer.observe(section);
    }
  };
  syncMotionPreference();
  if (motionPreference.addEventListener) motionPreference.addEventListener('change', syncMotionPreference);
  else motionPreference.addListener(syncMotionPreference);
}
