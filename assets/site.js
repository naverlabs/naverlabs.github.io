// 06 QR 아티클 페이지 · 배포 HTML 움직임 (tools/build_html.py가 assets/site.js로 복사)
// 1) 나타남: 블록(.rv)이 화면 아래쪽에 조금(8%) 들어오면 바로 .in → 20px 아래에서 제자리로 1.2초 (마우스가 아니라 스크롤로)
// 2) 좌측 메뉴 · 휴대폰 ☰: 보고 있는 구간 흰 글자, 누르면 그 구간 제목이 머리글 아래로 (그 구간은 바로 보임)
(function () {
  window.QRS = 1;  // 머리 스크립트의 4초 안전장치: 이 파일이 안 불러와지면 블록을 그냥 다 보이게
  var rv = [].slice.call(document.querySelectorAll('.rv'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(el, now) { if (now) el.classList.add('now'); el.classList.add('in'); }
  if (!('IntersectionObserver' in window) || reduce) rv.forEach(function (el) { show(el, true); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    rv.forEach(function (el) { io.observe(el); });
    // 새로 고침해서 페이지 중간에서 열리면, 이미 지나간 위쪽 블록은 바로 보임
    requestAnimationFrame(function () {
      rv.forEach(function (el) { if (el.getBoundingClientRect().bottom < 0) { show(el, true); io.unobserve(el); } });
    });
  }

  var secs = [].slice.call(document.querySelectorAll('.sec'));
  var links = [].slice.call(document.querySelectorAll('.side a, .mpanel a'));
  if (!secs.length) return;
  var cur = null;
  function active() {
    var line = window.innerHeight * 0.35, id = secs[0].id;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= line) id = s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = secs[secs.length - 1].id;
    if (id === cur) return; cur = id;
    links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-sec') === id); });
  }
  var tick = false;
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; active(); }); } }, { passive: true });
  window.addEventListener('resize', active);
  active();

  var btn = document.querySelector('.mbtn'), panel = document.getElementById('mpanel');
  function setPanel(open) {
    if (!btn || !panel) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    panel.hidden = !open;
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }
  if (btn) btn.addEventListener('click', function () { setPanel(btn.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn && btn.getAttribute('aria-expanded') === 'true') { setPanel(false); btn.focus(); }
  });
  window.addEventListener('resize', function () { if (btn && getComputedStyle(btn).display === 'none') setPanel(false); });

  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var s = document.getElementById(a.getAttribute('data-sec'));
      if (!s) return;
      e.preventDefault();
      setPanel(false);
      // 메뉴로 간 구간은 바로 보임 (피그마 '바로 보임'과 같음)
      [].slice.call(s.querySelectorAll('.rv')).forEach(function (el) { show(el, true); });
      s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#' + s.id);
    });
  });
  // 더 알아보기 주소 글자 = 실제로 열린 주소 기준 다른 편(Pages 주소가 빌드 때 BASE와 달라도 맞게)
  var lc = document.querySelector('.lcard'), lu = lc && lc.querySelector('.u');
  if (lu && /^https?:$/.test(location.protocol)) {
    var u = new URL(lc.href);
    var lab = (u.host + u.pathname).replace(/\/(index\.html)?$/, '');
    if (lu.textContent !== lab) { var ps = lab.split('/'), last = ps.pop(); lu.textContent = '';
      ps.forEach(function (d) { lu.appendChild(document.createTextNode(d + '/')); lu.appendChild(document.createElement('wbr')); });
      var sp = document.createElement('span'); sp.className = 'nw'; sp.textContent = last; lu.appendChild(sp); }
  }
})();
