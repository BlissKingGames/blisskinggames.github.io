// 2026-12-24: 첫 방문의 언어 감지는 홈페이지 기본 주소에서만 실행합니다.
// 앱·검색·공유 링크가 지정한 언어와 문서 주소는 그대로 유지합니다.
(() => {
  const key = 'blissking.language';
  if (location.pathname === '/') {
    let preference;
    try {
      preference = localStorage.getItem(key);
    } catch {
      // 저장소가 차단된 환경에서는 브라우저 언어만 사용합니다.
    }
    const browser = navigator.languages?.[0] || navigator.language || '';
    const language = preference === 'ko' || preference === 'en'
      ? preference
      : (/^ko(?:-|$)/i.test(browser) ? 'ko' : 'en');
    if (language === 'en') {
      location.replace('en.html' + location.search + location.hash);
      return;
    }
  }

  // 명시적인 언어 선택만 저장합니다. 기본 링크는 스크립트 없이도 동작합니다.
  document.addEventListener('click', event => {
    const link = event.target.closest('nav a[hreflang]');
    if (!link || event.defaultPrevented) return;
    const language = link.getAttribute('hreflang');
    if (language !== 'ko' && language !== 'en') return;
    try {
      localStorage.setItem(key, language);
    } catch {
      // 저장하지 못해도 선택한 언어로 이동합니다.
    }
    // 같은 섹션이 있는 두 페이지 사이에서 현재 앵커를 유지합니다.
    link.hash = location.hash;
  });
})();
