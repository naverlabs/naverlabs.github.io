(function () {
  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 다크 · 라이트: 지금 보던 위치 그대로 */
  $('.mode').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('dust3r-theme', next); } catch (e) {}
  });

  /* 휴대폰 메뉴 */
  var hd = $('.hd'), mb = $('.mbtn'), mn = $('#mnav');
  function setMenu(o) { hd.classList.toggle('open', o); mn.hidden = !o; mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? '메뉴 닫기' : '메뉴 열기'); }
  mb.addEventListener('click', function () { setMenu(!hd.classList.contains('open')); });
  $$('a', mn).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  window.addEventListener('resize', function () { if (innerWidth > 760) setMenu(false); });

  /* 숫자 굴림 */
  $$('.roll').forEach(function (el) {
    var v = el.getAttribute('data-v'); var html = ''; var n = 0;
    for (var i = 0; i < v.length; i++) {
      var c = v[i];
      if (/[0-9]/.test(c)) {
        var s = ''; for (var k = 0; k < 20; k++) s += '<span>' + (k % 10) + '</span>';
        html += '<span class="dg"><span class="sp" data-to="' + (10 + +c) + '" style="--d:' + (n * 0.08) + 's">' + s + '</span></span>'; n++;
      } else html += '<span class="' + (c === '.' ? 'pt' : c === '%' ? 'pc' : '') + '">' + c + '</span>';
    }
    el.innerHTML = html; el.setAttribute('aria-label', v);
  });
  function rollIn(scope) {
    $$('.sp', scope).forEach(function (sp) { sp.style.transform = 'translateY(calc(var(--rh, 1.15em) * -' + sp.getAttribute('data-to') + '))'; });
  }

  /* F2 입력 사진 · 칸 (피그마 이미지 자르기 값 그대로) */
  var T2 = [[0,1,0,.93897,0],[1,.74074,.09593,.69553,.18573],[2,.58824,.30471,.55233,.09849],[3,.83333,.01833,.78247,.18055],[4,.66667,.16,.62598,.16457],[5,1,0,.93897,.00305],[6,.74074,.05704,.69553,.20095],[7,.58824,.24294,.55233,.12087],[8,.83333,.16,.78247,.19142],[9,.66667,.11,.62598,.18327],[10,1,0,.93897,.0061],[11,.74074,.01815,.69553,.21617],[12,.58824,.18118,.55233,.14325],
    [13,.58824,.21824,.55233,.12982],[14,.83333,.15,.78247,.19577],[15,.66667,.09,.62598,.19075],[16,1,0,.93897,.00732],[17,.74074,.00259,.69553,.22226],[18,.58824,.15647,.55233,.15221],[19,.83333,.125,.78247,.20665],[20,.66667,.04,.62598,.20945],[21,1,0,.93897,.01038],[22,.74074,.22296,.69553,.23749],[23,.58824,.09471,.55233,.17459],[24,.83333,.1,.78247,0],[25,.66667,.32333,.62598,.22815]];
  var T2img = ['a','b','a','b','c','d','c','d','b','a','b','a','d','d','c','d','c','a','b','a','b','c','d','c','d','b'];
  function cropImg(src, sx, tx, sy, ty) { return '<img src="' + src + '" alt="" loading="lazy" style="width:' + (100 / sx).toFixed(3) + '%;height:' + (100 / sy).toFixed(3) + '%;left:' + (-tx / sx * 100).toFixed(3) + '%;top:' + (-ty / sy * 100).toFixed(3) + '%">'; }
  $$('[data-trow]').forEach(function (row) {
    var r = +row.getAttribute('data-trow'), h = '';
    for (var i = 0; i < 13; i++) { var t = T2[r * 13 + i]; h += '<span class="th">' + cropImg('assets/img/f2t_' + T2img[r * 13 + i] + '.jpg', t[1], t[2], t[3], t[4]) + '</span>'; }
    row.innerHTML = h;
  });
  var ce = $('[data-cells]');
  if (ce) {
    var cg = $('.cg', ce), h2 = '';
    for (var rr = 0; rr < 5; rr++) for (var cc = 0; cc < 12; cc++) {
      h2 += '<span class="cl" style="left:' + (cc * 43 / 512 * 100).toFixed(3) + '%;top:' + (rr * 30 / 146 * 100).toFixed(3) + '%">' + cropImg('assets/img/f2mosaic.webp', .0543, .00117 + .0638 * cc, .10869, .15195 + .13916 * rr) + '</span>';
    }
    cg.innerHTML = h2;
  }
  /* F2 도식 크기 맞춤 (피그마 600 / 342 기준, 좁으면 같은 비율로 줄임) */
  var dg = $('.dg2');
  if (dg) { var fitD = function () { var dw = innerWidth <= 760 ? 342 : 600; dg.style.setProperty('--s', Math.min(1, dg.parentNode.clientWidth / dw).toFixed(4)); }; fitD(); window.addEventListener('resize', fitD); }

  /* DUSt3R란? 도식 크기 맞춤 */
  var wb = $('[data-wbox]');
  if (wb) { var fitW = function () { var w = wb.parentNode.clientWidth; wb.style.setProperty('--s', innerWidth > 860 ? Math.min(1, w / 1064).toFixed(4) : 1); }; fitW(); window.addEventListener('resize', fitW); }


  /* DUSt3R란? 모바일: 가로 줄 끝 옅어짐 해제 + 마우스 드래그 */
  (function () {
    var wbx = $('[data-wbox]'); if (!wbx) return;
    var chk = function () { wbx.classList.toggle('end', wbx.scrollLeft + wbx.clientWidth >= wbx.scrollWidth - 2); };
    wbx.addEventListener('scroll', chk, { passive: true }); window.addEventListener('resize', chk);
    var down = false, sx = 0, sl = 0, moved = false;
    wbx.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || innerWidth > 760) return; down = true; moved = false; sx = e.clientX; sl = wbx.scrollLeft; });
    window.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 3) { moved = true; wbx.classList.add('drag'); } wbx.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', function () { down = false; wbx.classList.remove('drag'); });
  })();
  /* 스크롤로 나타남 (한 번만) */
  var targets = $$('.rv');
  var shot = /[?&]shot\b/.test(location.search); /* 비교용 전체 화면 캡처: 모두 바로 보이게 */
  if (shot) document.documentElement.classList.add('shot');
  if (shot) window.addEventListener('load', function () { setTimeout(function () { var o = $$('header, section, footer').map(function (el) { var r = el.getBoundingClientRect(); return [el.id || el.className.split(' ')[0], Math.round(r.top + scrollY), Math.round(r.height)]; }); document.body.setAttribute('data-secs', JSON.stringify(o)); }, 2500); });
  if ('IntersectionObserver' in window && !reduce && !shot) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in'); rollIn(e.target); io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -14% 0px', threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  } else { targets.forEach(function (t) { t.classList.add('in'); rollIn(t); }); }

  /* 머리글: 진행 막대 · 지금 구간 */
  var prog = $('.prog');
  var secs = ['what', 'features', 'results', 'research'].map(function (id) { return document.getElementById(id); });
  var navs = $$('[data-nav]');
  var fts = $$('[data-ft]'); var feats = ['f1', 'f2', 'f3'].map(function (id) { return document.getElementById(id); });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, H = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (H > 0 ? y / H * 100 : 0) + '%';
    var mid = y + innerHeight * 0.4, cur = null;
    secs.forEach(function (s) { if (s.offsetTop <= mid) cur = s.id; });
    var more = document.getElementById('numbers');
    if (cur === 'results' && more.offsetTop <= mid) cur = 'results';
    navs.forEach(function (n) { n.classList.toggle('on', n.getAttribute('data-nav') === cur); });
    var fc = null; feats.forEach(function (f) { if (f.getBoundingClientRect().top < innerHeight * 0.5) fc = f.id; });
    var fcur = fc || 'f1';
    fts.forEach(function (n) { n.classList.toggle('on', n.getAttribute('data-ft') === fcur); });
    var ftb = document.getElementById('ftabs'), fsec = document.getElementById('features');
    if (ftb && fsec) {
      var hdH = innerWidth <= 760 ? 58 : 66, tr0 = ftb.getBoundingClientRect(), sr0 = fsec.getBoundingClientRect();
      ftb.classList.toggle('on', innerWidth > 760 && tr0.top <= hdH + 1 && sr0.bottom > hdH + 140);
      if (innerWidth <= 760 && ftb.getAttribute('data-cur') !== fcur) {
        ftb.setAttribute('data-cur', fcur);
        var sc0 = $('.ftabs-sc', ftb), a0 = $('[data-ft="' + fcur + '"]', ftb);
        if (sc0 && a0) sc0.scrollTo({ left: Math.max(0, a0.offsetLeft - 32), behavior: reduce ? 'auto' : 'smooth' });
      }
    }
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* 메뉴 · 특장점 탭 이동 */
  function go(id, extra) {
    var el = document.getElementById(id); if (!el) return;
    var head = innerWidth <= 760 ? 58 : 66;
    var top = el.getBoundingClientRect().top + scrollY - head - (extra || 0);
    window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
  }
  navs.forEach(function (n) { n.addEventListener('click', function (e) { e.preventDefault(); go(n.getAttribute('data-nav'), 0); }); });
  fts.forEach(function (n) { n.addEventListener('click', function (e) { e.preventDefault(); var el = document.getElementById(n.getAttribute('data-ft')); if (!el) return; window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (innerWidth <= 760 ? 130 : 180), behavior: reduce ? 'auto' : 'smooth' }); }); });
  $('.logo').addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* 비교 슬라이더 */
  var sl = $('.slider');
  if (sl) {
    var drag = false;
    /* 알약은 제 쪽 그림과 함께 가려진다: 기존 방식은 경계선 오른쪽으로, DUSt3R는 경계선 왼쪽으로 잘림 */
    var labL = sl.querySelector('.lab.l'), labR = sl.querySelector('.lab.r'), cur = 50;
    var clipLabs = function () {
      var x = sl.clientWidth * cur / 100;
      if (labL) { var lw = labL.offsetWidth, vis = Math.max(0, Math.min(lw, x - labL.offsetLeft)); labL.style.clipPath = 'inset(0 ' + (lw - vis) + 'px 0 0)'; }
      if (labR) { var rw = labR.offsetWidth, hid = Math.max(0, Math.min(rw, x - labR.offsetLeft)); labR.style.clipPath = 'inset(0 0 0 ' + hid + 'px)'; }
    };
    var setP = function (p) { p = Math.max(0, Math.min(100, p)); cur = p; sl.style.setProperty('--p', p + '%'); sl.setAttribute('aria-valuenow', Math.round(p)); clipLabs(); };
    clipLabs(); window.addEventListener('resize', clipLabs); window.addEventListener('load', clipLabs);
    var fromX = function (x) { var r = sl.getBoundingClientRect(); setP((x - r.left) / r.width * 100); };
    sl.addEventListener('pointerdown', function (e) { drag = true; sl.setPointerCapture(e.pointerId); fromX(e.clientX); });
    sl.addEventListener('pointermove', function (e) { if (drag) fromX(e.clientX); });
    sl.addEventListener('pointerup', function () { drag = false; });
    sl.addEventListener('pointercancel', function () { drag = false; });
    sl.addEventListener('keydown', function (e) {
      var p = parseFloat(getComputedStyle(sl).getPropertyValue('--p')) || 50;
      if (e.key === 'ArrowLeft') { setP(p - 5); e.preventDefault(); }
      if (e.key === 'ArrowRight') { setP(p + 5); e.preventDefault(); }
    });
  }

  /* 결과물 챕터 영상 */
  var film = $('[data-film]');
  if (film) {
    var imgs = $$('img', film), btns = $$('.chs button', film), ci = 0;
    var show = function (i) {
      ci = i;
      imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
      btns.forEach(function (b, k) { b.classList.remove('on'); void b.offsetWidth; if (k === i) b.classList.add('on'); });
    };
    btns.forEach(function (b, k) {
      b.addEventListener('click', function () { show(k); });
      b.querySelector('i').addEventListener('animationend', function () { if (k === ci) show((ci + 1) % btns.length); });
    });
    var fp = $('.fpause', film); if (fp) fp.addEventListener('click', function () { film.classList.toggle('hold'); fp.setAttribute('aria-label', film.classList.contains('hold') ? '영상 재생' : '영상 정지'); });
    film.classList.add('paused');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { film.classList.toggle('paused', !e.isIntersecting); }); }, { threshold: 0.35 }).observe(film);
    }
  }

  /* 넘김(트랙) 화살표: 카드 한 장씩 (스냅 위치로 정확히 이동) */
  function wire(track, prev, next, item) {
    if (!track || !prev || !next) return;
    var stops = function () {
      var cs = track.querySelectorAll(item), tl = track.getBoundingClientRect().left, sl = track.scrollLeft, max = track.scrollWidth - track.clientWidth, out = [], base = null;
      for (var i = 0; i < cs.length; i++) { var x = cs[i].getBoundingClientRect().left - tl + sl; if (base === null) base = x; out.push(Math.min(max, Math.max(0, Math.round(x - base)))); }
      return { s: out, max: max };
    };
    var upd = function () { var t = stops(), sl = track.scrollLeft; prev.disabled = sl < 4; next.disabled = sl >= t.max - 4; };
    var seq = 0, busy = false, lastTo = 0;
    var go = function (dir) {
      var t = stops(), sl = busy ? lastTo : track.scrollLeft, to = dir > 0 ? t.max : 0;
      if (dir > 0) { for (var i = 0; i < t.s.length; i++) if (t.s[i] > sl + 4) { to = t.s[i]; break; } }
      else { for (var k = t.s.length - 1; k >= 0; k--) if (t.s[k] < sl - 4) { to = t.s[k]; break; } }
      var tok = ++seq, t0 = performance.now(); busy = true; lastTo = to;
      track.style.scrollSnapType = 'none';
      track.scrollTo({ left: to, behavior: 'smooth' });
      (function chk() {
        if (tok !== seq) return;
        if (Math.abs(track.scrollLeft - to) < 1.5 || performance.now() - t0 > 2000) { busy = false; track.style.scrollSnapType = ''; upd(); return; }
        setTimeout(chk, 40);
      })();
    };
    prev.onclick = function () { go(-1); };
    next.onclick = function () { go(1); };
    if (track._nvUpd) { track.removeEventListener('scroll', track._nvUpd); window.removeEventListener('resize', track._nvUpd); }
    track._nvUpd = upd;
    track.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
    return upd;
  }

  /* 결과물 카드 분류 + 가로 넘김 (끌기 · 트랙패드, 화살표 없음) */
  var res = $('[data-res]');
  if (res) {
    var tabs = $$('.rtin button', res), grps = $$('.rgrp', res);
    var barUpd = function (g) {
      var tr = $('[data-track]', g), bar = $('.rbar', g), thumb = bar && $('i', bar);
      if (!tr || !thumb || !bar.offsetWidth) return;
      var bw = bar.clientWidth, max = tr.scrollWidth - tr.clientWidth, tw = Math.max(24, Math.min(bw, bw * tr.clientWidth / tr.scrollWidth));
      thumb.style.setProperty('--w', tw.toFixed(1) + 'px');
      thumb.style.setProperty('--x', (max > 0 ? (tr.scrollLeft / max) * (bw - tw) : 0).toFixed(1) + 'px');
    };
    grps.forEach(function (g) {
      var tr = $('[data-track]', g); if (!tr) return;
      var down = false, sx = 0, sl = 0, moved = false;
      tr.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        down = true; moved = false; sx = e.clientX; sl = tr.scrollLeft;
      });
      window.addEventListener('pointermove', function (e) {
        if (!down) return;
        var dx = e.clientX - sx;
        if (!moved && Math.abs(dx) > 4) { moved = true; tr.classList.add('drag'); }
        if (moved) tr.scrollLeft = sl - dx;
      });
      var end = function () {
        if (!down) return; down = false;
        if (!moved) return;
        var cards = $$('.rcard', tr), cur = tr.scrollLeft, best = 0, bd = 1e9;
        var pad = parseFloat(getComputedStyle(tr).scrollPaddingLeft) || 0;
        cards.forEach(function (c) { var d = Math.abs(c.offsetLeft - pad - cur); if (d < bd) { bd = d; best = c.offsetLeft - pad; } });
        tr.classList.remove('drag');
        tr.scrollTo({ left: best, behavior: 'smooth' });
      };
      window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
      tr.addEventListener('dragstart', function (e) { e.preventDefault(); });
      tr.addEventListener('scroll', function () { barUpd(g); }, { passive: true });
    });
    var rnv = $('.rnav', res), rprev = rnv && $('[data-prev]', rnv), rnext = rnv && $('[data-next]', rnv);
    var pick = function (i) {
      tabs.forEach(function (t, k) { t.classList.toggle('on', k === i); });
      grps.forEach(function (g, k) { g.classList.toggle('on', k === i); });
      var tr = $('[data-track]', grps[i]); if (tr) tr.scrollLeft = 0; barUpd(grps[i]);
      if (rprev && tr) { var u = wire(tr, rprev, rnext, '.rcard'); if (u) u(); }
    };
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { pick(k); }); });
    window.addEventListener('resize', function () { grps.forEach(function (g) { if (g.classList.contains('on')) barUpd(g); }); });
    pick(0);
  }
  /* 주요 연구 가로 넘김 (끌기 · 트랙패드, 화살표 없음) */
  var rsc = $('#research [data-rs]');
  if (rsc) {
    var rdown = false, rsx = 0, rsl = 0, rmoved = false;
    rsc.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      rdown = true; rmoved = false; rsx = e.clientX; rsl = rsc.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!rdown) return;
      var dx = e.clientX - rsx;
      if (!rmoved && Math.abs(dx) > 4) { rmoved = true; rsc.classList.add('drag'); }
      if (rmoved) rsc.scrollLeft = rsl - dx;
    });
    var rend = function () {
      if (!rdown) return; rdown = false;
      if (!rmoved) return;
      var pad = parseFloat(getComputedStyle(rsc).scrollPaddingLeft) || 0, cur = rsc.scrollLeft, best = 0, bd = 1e9;
      $$('.rs-i', rsc).forEach(function (c) { var d = Math.abs(c.offsetLeft - pad - cur); if (d < bd) { bd = d; best = c.offsetLeft - pad; } });
      rsc.classList.remove('drag');
      rsc.scrollTo({ left: best, behavior: 'smooth' });
      setTimeout(function () { rmoved = false; }, 0);
    };
    window.addEventListener('pointerup', rend); window.addEventListener('pointercancel', rend);
    rsc.addEventListener('dragstart', function (e) { e.preventDefault(); });
    rsc.addEventListener('click', function (e) { if (rmoved) { e.preventDefault(); e.stopPropagation(); } }, true);
    var snv = $('#research .s-nv');
    if (snv) wire(rsc, $('[data-prev]', snv), $('[data-next]', snv), '.rs-i');
  }
})();
