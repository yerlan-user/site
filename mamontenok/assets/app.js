/* Каталог, «Мой список» и отправка списка в WhatsApp. Работает на всех страницах сайта. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var SHOP = window.SHOP, PRODUCTS = window.PRODUCTS, CATS = window.CATEGORIES, ARTICLES = window.ARTICLES || [];
  var TIPS = window.TIPS || [], SETS = window.SETS || [];
  var ROOT = window.ROOT || '';
  var KEY = 'mamontenok-list';
  var state = { cat: 'all', q: '', size: '' };
  var list = load();           // { id: выбранный размер или '' }
  var lastFocus = null;

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === +id; })[0]; }
  function pic(p) {
    return p.photo ? '<img src="' + ROOT + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy">' : Art.item(p.art[0], p.art[1], p.art[2]);
  }
  function price(p) {
    return p.price ? '<div class="price">' + p.price.toLocaleString('ru-RU') + ' ₸</div>' : '<div class="price ask">Цена по запросу</div>';
  }
  function sizes(p) { return (p.sizeLabel || 'Размеры') + ': ' + p.sizes.join(', '); }
  function wa(text) { return 'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(text); }
  var HEART = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.500-4.700-9.600-9.300C.900 8.300 2.800 4.500 6.500 4.500c2.200 0 4 1.200 5.500 3.200 1.500-2 3.300-3.200 5.500-3.200 3.700 0 5.600 3.800 4.100 7.200C19.500 16.300 12 21 12 21z"/></svg>';

  /* ---------- Обложки статей и мамонтёнок ---------- */
  function covers() {
    [].forEach.call(document.querySelectorAll('[data-cover]'), function (el) {
      var a = ARTICLES.filter(function (x) { return x.slug === el.getAttribute('data-cover'); })[0];
      if (a) el.innerHTML = Art.cover({ color: a.cover.color, items: a.cover.items, alt: a.title });
    });
    var hero = $('heroPic');
    if (hero) hero.innerHTML = Art.cover({ color: 'peach', items: [['slip', 'sage', 'star'], ['body', 'sun', 'heart'], ['hat', 'sky', 'star']], alt: 'Мамонтёнок и детские вещи на верёвочке' });
  }

  /* ---------- Каталог ---------- */
  function filtered() {
    var q = state.q.trim().toLowerCase();
    return PRODUCTS.filter(function (p) {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (state.size && p.sizes.indexOf(+state.size) < 0) return false;
      if (q && (p.name + ' ' + p.desc + ' ' + p.fabric).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  function renderChips() {
    var all = [{ id: 'all', name: 'Все' }].concat(CATS);
    $('chips').innerHTML = all.map(function (c) {
      var n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
      return '<button class="chip" role="tab" type="button" data-cat="' + c.id + '" aria-selected="' + (state.cat === c.id) + '">' + esc(c.name) + '<small>' + n + '</small></button>';
    }).join('');
  }
  function renderGrid() {
    var items = filtered();
    var plain = !state.q.trim() && !state.size, seen = {};
    $('grid').innerHTML = items.map(function (p, i) {
      var on = p.id in list, tip = '';
      // Плитка-совет ставится после третьего товара категории
      seen[p.cat] = (seen[p.cat] || 0) + 1;
      if (plain && seen[p.cat] === 3) tip = tipTile(p.cat);
      return '<article class="card">' +
        '<button class="card-open" type="button" data-open="' + p.id + '" aria-label="' + esc(p.name) + ' — подробнее">' +
        '<div class="pic">' + pic(p) + '</div>' +
        '<div class="card-body"><h3>' + esc(p.name) + '</h3><div class="sz">' + esc(sizes(p)) + '</div>' + price(p) + '</div></button>' +
        (p.tag ? '<span class="tag">' + esc(p.tag) + '</span>' : '') +
        '<button class="like" type="button" data-like="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Убрать из списка' : 'Добавить в список') + '">' + HEART + '</button>' +
        '</article>' + tip;
    }).join('');
    $('empty').hidden = items.length > 0;
  }
  function tipTile(cat) {
    var t = TIPS.filter(function (x) { return x.cat === cat; })[0];
    if (!t) return '';
    var c = Art.PAL[t.color] || Art.PAL.peach;
    return '<a class="tip" href="' + ROOT + 'stati/' + t.slug + '.html" style="background:' + c[2] + ';--tip:' + c[1] + '">' +
      '<span class="tip-art">' + Art.item(t.art[0], t.art[1], t.art[2], { plain: true }) + '</span>' +
      '<span class="tip-text"><small>Совет</small><b>' + esc(t.title) + '</b><span>' + esc(t.text) + '</span><em>Читать статью →</em></span></a>';
  }
  function renderSets() {
    $('setsGrid').innerHTML = SETS.map(function (s, i) {
      var items = s.ids.map(byId).filter(Boolean), c = Art.PAL[s.color] || Art.PAL.peach;
      var all = items.every(function (p) { return p.id in list; });
      return '<article class="set"><div class="set-pics" style="background:' + c[2] + '">' + items.slice(0, 3).map(function (p) {
        return '<span>' + (p.photo ? '<img src="' + ROOT + esc(p.photo) + '" alt="">' : Art.item(p.art[0], p.art[1], p.art[2], { plain: true })) + '</span>';
      }).join('') + '</div><div class="set-body"><h3>' + esc(s.name) + '</h3><p>' + esc(s.text) + '</p><ul>' + items.map(function (p) {
        return '<li><button type="button" data-open="' + p.id + '">' + esc(p.name) + '</button></li>';
      }).join('') + '</ul><button class="btn ' + (all ? 'ghost' : 'primary') + ' block" type="button" data-set="' + i + '">' +
        (all ? '✓ Комплект в списке' : 'Добавить комплект в список · ' + items.length) + '</button></div></article>';
    }).join('');
  }
  function related(p) {
    var ids = [];
    SETS.forEach(function (s) { if (s.ids.indexOf(p.id) >= 0) ids = ids.concat(s.ids); });
    PRODUCTS.forEach(function (x) { if (x.cat === p.cat) ids.push(x.id); });
    return ids.filter(function (id, i) { return id !== p.id && ids.indexOf(id) === i; }).slice(0, 3).map(byId);
  }
  function renderCats() {
    $('cats').innerHTML = CATS.map(function (c) {
      return '<button class="cat" type="button" data-cat="' + c.id + '"><span>' + Art.item(c.art[0], c.art[1], c.art[2], { plain: true }) + '</span>' + esc(c.name) + '</button>';
    }).join('');
  }
  function renderPosts() {
    $('posts').innerHTML = ARTICLES.map(function (a) {
      return '<a class="post" href="stati/' + a.slug + '.html"><div class="post-cover" data-cover="' + a.slug + '"></div>' +
        '<div class="post-body"><small>' + a.time + ' мин чтения</small><h3>' + esc(a.title) + '</h3><p>' + esc(a.lead) + '</p></div></a>';
    }).join('');
  }
  function setCat(id, scroll) {
    state.cat = id; renderChips(); renderGrid();
    if (scroll) $('catalog').scrollIntoView();
  }

  /* ---------- Мой список ---------- */
  function count() {
    var n = Object.keys(list).length, b = $('listCount');
    b.textContent = n; b.hidden = !n;
  }
  function toggle(id, size) {
    if (id in list && size === undefined) delete list[id]; else list[id] = size || list[id] || '';
    save(); count();
    if ($('grid')) { renderGrid(); renderSets(); }
  }
  function message() {
    var lines = Object.keys(list).map(function (id, i) {
      var p = byId(id); if (!p) return '';
      return (i + 1) + '. ' + p.name + (list[id] ? ' — размер ' + list[id] : '');
    }).filter(Boolean);
    return 'Здравствуйте! Меня интересуют вещи с сайта «Мамонтёнок»:\n' + lines.join('\n') + '\n\nПодскажите, пожалуйста, наличие и цены.';
  }
  function renderDrawer() {
    var ids = Object.keys(list).filter(byId);
    if (!ids.length) {
      $('drawerBody').innerHTML = '<div class="drawer-empty"><span>' + Art.mammoth(120) + '</span><p><b>Список пока пуст</b></p><p>Нажимайте на сердечко у понравившихся вещей — они появятся здесь, и вы сможете отправить список нам одним сообщением.</p></div>';
      $('drawerFoot').innerHTML = '<a class="btn ghost block" href="' + ROOT + '#catalog" data-close>Перейти в каталог</a>';
      return;
    }
    $('drawerBody').innerHTML = ids.map(function (id) {
      var p = byId(id);
      return '<div class="row"><div class="pic">' + pic(p) + '</div><div><b>' + esc(p.name) + '</b><small>' +
        (list[id] ? 'Размер: ' + esc(list[id]) : esc(sizes(p))) + '</small></div>' +
        '<button class="x" type="button" data-remove="' + id + '" aria-label="Убрать ' + esc(p.name) + '">×</button></div>';
    }).join('');
    $('drawerFoot').innerHTML = '<p>Отправьте список в WhatsApp — мы подтвердим наличие, размеры и цену и отложим вещи для вас.</p>' +
      '<a class="btn wa block" target="_blank" rel="noopener" href="' + wa(message()) + '">Отправить список в WhatsApp</a>';
  }

  /* ---------- Окна ---------- */
  function show(el) {
    lastFocus = document.activeElement;
    $('scrim').hidden = false; el.hidden = false;
    document.body.style.overflow = 'hidden';
    var f = el.querySelector('button, a'); if (f) f.focus();
  }
  function closeAll() {
    $('scrim').hidden = true; $('drawer').hidden = true; $('modal').hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  }
  function openDrawer() { renderDrawer(); show($('drawer')); }
  function openProduct(id) {
    var p = byId(id), chosen = list[id] || '';
    var tip = TIPS.filter(function (x) { return x.cat === p.cat; })[0];
    function draw() {
      var on = id in list;
      $('modalCard').innerHTML = '<div class="pic">' + pic(p) + '</div><div class="modal-info">' +
        '<h2 id="mTitle">' + esc(p.name) + '</h2>' + price(p) + '<p>' + esc(p.desc) + '</p>' +
        '<div class="kv">Ткань: <b>' + esc(p.fabric) + '</b></div>' +
        '<div class="kv">' + esc(p.sizeLabel || 'Размер') + ':</div><div class="pick">' + p.sizes.map(function (s) {
          return '<button type="button" data-size="' + esc(s) + '" aria-pressed="' + (String(s) === String(chosen)) + '">' + esc(s) + '</button>';
        }).join('') + '</div>' +
        '<div class="cta"><button class="btn primary" type="button" data-add>' + (on ? '✓ В списке' : 'В мой список') + '</button>' +
        '<a class="btn ghost" target="_blank" rel="noopener" href="' + wa('Здравствуйте! Интересует «' + p.name + '»' + (chosen ? ', размер ' + chosen : '') + '. Подскажите наличие и цену.') + '">Спросить</a></div>' +
        '<div class="with"><small>С этим берут</small><div>' + related(p).map(function (r) {
          return '<button type="button" data-open="' + r.id + '" title="' + esc(r.name) + '"><span class="pic">' + pic(r) + '</span><i>' + esc(r.name) + '</i></button>';
        }).join('') + '</div></div>' +
        (tip ? '<a class="read" href="' + ROOT + 'stati/' + tip.slug + '.html">📖 ' + esc(tip.title) + '</a>' : '') +
        '</div><button class="x" type="button" data-close aria-label="Закрыть">×</button>';
    }
    draw(); show($('modal'));
    $('modalCard').onclick = function (e) {
      if (e.target.closest('[data-open]')) return;
      var s = e.target.closest('[data-size]');
      if (s) { chosen = s.getAttribute('data-size'); if (id in list) { list[id] = chosen; save(); } draw(); return; }
      if (e.target.closest('[data-add]')) {
        if (id in list) { delete list[id]; save(); count(); if ($('grid')) { renderGrid(); renderSets(); } } else toggle(id, chosen);
        draw();
      }
    };
  }

  /* ---------- События ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target, el;
    if ((el = t.closest('[data-like]'))) { toggle(+el.getAttribute('data-like')); return; }
    if ((el = t.closest('[data-set]'))) {
      var set = SETS[+el.getAttribute('data-set')];
      var has = set.ids.every(function (id) { return id in list; });
      set.ids.forEach(function (id) { if (has) delete list[id]; else if (!(id in list)) list[id] = ''; });
      save(); count(); renderGrid(); renderSets();
      if (!has) openDrawer();
      return;
    }
    if (t.closest('#copyCoords')) {
      var btn = $('copyCoords');
      if (navigator.clipboard) navigator.clipboard.writeText($('coords').textContent).then(function () {
        btn.textContent = 'Скопировано ✓'; setTimeout(function () { btn.textContent = 'Скопировать'; }, 1800);
      });
      return;
    }
    if ((el = t.closest('[data-open]'))) { openProduct(+el.getAttribute('data-open')); return; }
    if ((el = t.closest('.chip'))) { setCat(el.getAttribute('data-cat')); return; }
    if ((el = t.closest('.cat'))) { setCat(el.getAttribute('data-cat'), true); return; }
    if ((el = t.closest('[data-remove]'))) { delete list[el.getAttribute('data-remove')]; save(); count(); renderDrawer(); if ($('grid')) { renderGrid(); renderSets(); } return; }
    if (t.closest('[data-close]') || t === $('scrim') || t === $('modal')) { closeAll(); return; }
    if (t.closest('#listBtn')) { openDrawer(); return; }
    if (t.closest('#burger')) { var o = $('nav').classList.toggle('open'); $('burger').setAttribute('aria-expanded', o); return; }
    if (t.closest('.nav a')) { $('nav').classList.remove('open'); $('burger').setAttribute('aria-expanded', false); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  function fromHash() {
    var m = /^#cat-(\w+)$/.exec(location.hash);
    if (m && $('grid')) setCat(m[1], true);
  }
  function openNow() {
    var el = $('openNow'); if (!el) return;
    var h = (new Date().getUTCHours() + 5) % 24;      // Астана, UTC+5
    var on = h >= 10 && h < 20;
    el.className = 'open ' + (on ? 'yes' : 'no');
    el.textContent = on ? 'Сейчас открыто · до 20:00' : 'Сейчас закрыто · откроемся в 10:00';
    el.hidden = false;
  }
  window.addEventListener('hashchange', fromHash);

  function init() {
    count();
    if ($('grid')) {
      renderCats(); renderChips(); renderGrid(); renderPosts(); renderSets();
      $('q').addEventListener('input', function () { state.q = this.value; renderGrid(); });
      $('size').addEventListener('change', function () { state.size = this.value; renderGrid(); });
    }
    covers(); openNow(); fromHash();
    if (Art.fill) Art.fill();
  }
  window.MamInit = init;
  document.addEventListener('DOMContentLoaded', init);
})();
