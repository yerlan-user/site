/* Общая логика сайта: шапка, подвал, ссылки WhatsApp, форма подбора тура, блоки главной страницы. */
(function () {
  'use strict';
  var S = window.SITE || {};
  var C = S.contacts || {};
  var root = document.documentElement.getAttribute('data-root') || '';
  var page = document.documentElement.getAttribute('data-page') || '';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function money(n) { return num(n) + ' ₸'; }
  function plural(n, one, few, many) {
    var a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b === 1) return one;
    if (b >= 2 && b <= 4) return few;
    return many;
  }
  function waUrl(text) {
    var phone = String(C.whatsapp || '').replace(/\D/g, '');
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
  }
  function openWa(text) {
    var url = waUrl(text);
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (e) {} } else { window.location.href = url; }
    return url;
  }
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.97L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 14.97l-.3-.19-3.02.88.9-2.94-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.5 3.9c-.2 0-.5.07-.76.36-.26.29-1 .98-1 2.38s1.03 2.76 1.17 2.95c.14.19 2 3.2 4.93 4.36 2.44.96 2.93.77 3.46.72.53-.05 1.7-.7 1.95-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.33-.29-.15-1.7-.84-1.97-.94-.26-.1-.45-.14-.64.15-.2.29-.74.93-.9 1.12-.17.2-.34.22-.63.08-.29-.15-1.22-.45-2.32-1.44a8.7 8.7 0 0 1-1.6-2c-.17-.29-.02-.44.12-.59.13-.13.29-.34.43-.5.15-.18.2-.3.29-.49.1-.2.05-.36-.02-.5-.08-.15-.63-1.58-.89-2.16-.22-.5-.45-.5-.64-.51l-.6-.02Z"/></svg>';

  window.Site = { S: S, root: root, esc: esc, num: num, money: money, plural: plural, waUrl: waUrl, openWa: openWa, WA_ICON: WA_ICON };

  var HELLO = (S.agent && S.agent.name ? S.agent.name : 'Айнура') + ', здравствуйте!';
  window.Site.HELLO = HELLO;

  /* ───── Шапка и подвал ───── */
  var links = [
    { t: 'Туры', h: root + 'index.html#tury', k: 'tours' },
    { t: 'Страховка', h: root + 'strahovka/', k: 'insurance' },
    { t: 'eSIM', h: root + 'esim/', k: 'esim' },
    { t: 'Обо мне', h: root + 'index.html#obo-mne', k: 'about' }
  ];
  function navHtml() {
    return links.map(function (l) {
      return '<a href="' + l.h + '"' + (l.k === page ? ' aria-current="page"' : '') + '>' + l.t + '</a>';
    }).join('');
  }
  var hdr = $('#hdr');
  if (hdr) {
    hdr.innerHTML =
      '<div class="wrap hdr-in">' +
        '<a class="brand" href="' + root + 'index.html"><b>' + esc(S.agent.name) + '</b><span>' + esc(S.agent.tagline) + '</span></a>' +
        '<nav class="nav" aria-label="Основное меню">' + navHtml() + '</nav>' +
        '<a class="btn btn-wa btn-sm" data-wa="' + esc(HELLO + ' Пишу с вашего сайта.') + '">' + WA_ICON + 'WhatsApp</a>' +
        '<button class="burger" type="button" aria-label="Меню" aria-expanded="false" aria-controls="mnav">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
      '</div>' +
      '<nav class="mnav" id="mnav" hidden aria-label="Меню">' + navHtml() + '</nav>';
    var burger = $('.burger', hdr), mnav = $('#mnav', hdr);
    burger.addEventListener('click', function () {
      var open = mnav.hidden;
      mnav.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  function contactsHtml() {
    var out = [];
    if (C.hours) out.push('<li>Время работы: ' + esc(C.hours) + '</li>');
    if (C.instagram) out.push('<li>Instagram: <a href="https://instagram.com/' + encodeURIComponent(C.instagram.replace(/^@/, '')) + '" target="_blank" rel="noopener">@' + esc(C.instagram.replace(/^@/, '')) + '</a></li>');
    if (C.email) out.push('<li>E-mail: <a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a></li>');
    return out.join('');
  }
  var ftr = $('#ftr');
  if (ftr) {
    ftr.innerHTML =
      '<div class="wrap ftr-in">' +
        '<div><a class="brand" href="' + root + 'index.html"><b>' + esc(S.agent.name) + '</b><span>' + esc(S.agent.tagline) + '</span></a>' +
          '<ul class="contacts">' + contactsHtml() + '</ul></div>' +
        '<div><nav aria-label="Разделы сайта">' + navHtml() + '</nav>' +
          '<p style="margin-top:14px"><a data-wa="' + esc(HELLO + ' Пишу с вашего сайта.') + '">Написать в WhatsApp</a></p></div>' +
      '</div>';
  }

  /* ───── Ссылки WhatsApp: <a data-wa="текст"> ───── */
  function bindWa(scope) {
    $$('a[data-wa]', scope).forEach(function (a) {
      a.href = waUrl(a.getAttribute('data-wa'));
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  window.Site.bindWa = bindWa;

  /* ───── Форма подбора тура ───── */
  var MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  var MONTHS_IN = ['январе', 'феврале', 'марте', 'апреле', 'мае', 'июне', 'июле', 'августе', 'сентябре', 'октябре', 'ноябре', 'декабре'];
  var COLLECT = { 2: 'двое', 3: 'трое', 4: 'четверо' };

  var st = { adults: 2, kids: 0, nights: 7, ages: [] };
  var LIM = { adults: [1, 12], kids: [0, 6], nights: [1, 30] };
  var dlg;

  function monthOptions() {
    var d = new Date(), y0 = d.getFullYear(), out = '';
    for (var i = 0; i < 12; i++) {
      var m = (d.getMonth() + i) % 12, y = y0 + Math.floor((d.getMonth() + i) / 12);
      var phrase = 'в ' + MONTHS_IN[m] + (y !== y0 ? ' ' + y + ' года' : '');
      out += '<option value="' + phrase + '">' + MONTHS[m] + ' ' + y + '</option>';
    }
    return out + '<option value="flex">Даты гибкие</option>';
  }

  function buildDialog() {
    dlg = document.createElement('dialog');
    dlg.className = 'sheet';
    dlg.id = 'tour-dialog';
    dlg.setAttribute('aria-labelledby', 'tour-title');
    dlg.innerHTML =
      '<div class="sheet-h"><h2 id="tour-title">Подобрать тур</h2><button class="x" type="button" data-close aria-label="Закрыть">×</button></div>' +
      '<form class="sheet-b" id="tour-form" novalidate>' +
        '<div class="fld"><label for="tf-city">Из какого города вылет?</label>' +
          '<select id="tf-city"><option value="">Выберите город</option>' +
            (S.cities || []).map(function (c, i) { return '<option value="' + i + '">' + esc(c.name) + '</option>'; }).join('') +
            '<option value="other">Другой город</option></select>' +
          '<input type="text" id="tf-city-other" placeholder="Напишите город" hidden aria-label="Город вылета" autocomplete="off"></div>' +

        '<div class="fld"><label for="tf-dest">Куда хочется поехать?</label>' +
          '<select id="tf-dest"><option value="none">Пока выбираю</option>' +
            (S.directions || []).map(function (c, i) { return '<option value="' + i + '">' + esc(c.name) + '</option>'; }).join('') +
            '<option value="other">Другая страна</option></select>' +
          '<input type="text" id="tf-dest-other" placeholder="Напишите страну" hidden aria-label="Страна" autocomplete="off"></div>' +

        '<div class="row2">' +
          '<div class="fld"><label for="tf-month">Когда примерно?</label><select id="tf-month">' + monthOptions() + '</select></div>' +
          '<div class="fld"><span class="lbl" id="l-nights">Ночей</span>' + stepper('nights') + '</div>' +
        '</div>' +
        '<div class="fld"><label for="tf-dates">Точные даты или пожелания <span class="hint">— необязательно</span></label>' +
          '<input type="text" id="tf-dates" placeholder="Например: с 10 по 20 июня, отель у моря" autocomplete="off"></div>' +

        '<div class="row2">' +
          '<div class="fld"><span class="lbl" id="l-adults">Взрослых</span>' + stepper('adults') + '</div>' +
          '<div class="fld"><span class="lbl" id="l-kids">Детей</span>' + stepper('kids') + '</div>' +
        '</div>' +
        '<div class="fld" id="tf-ages-wrap" hidden><span class="lbl">Возраст детей на момент поездки</span><div class="ages" id="tf-ages"></div></div>' +

        '<div class="fld"><label for="tf-budget">Общий бюджет на всех</label>' +
          '<div class="sfx"><input type="text" id="tf-budget" inputmode="numeric" placeholder="Например: 1 200 000" autocomplete="off"><span>₸</span></div>' +
          '<label class="check"><input type="checkbox" id="tf-consult"><span>Нужна консультация — пока не знаю, сколько это стоит</span></label></div>' +

        '<p class="preview-l">Так будет выглядеть ваше сообщение:</p>' +
        '<div class="preview" id="tf-preview" aria-live="polite"></div>' +
        '<p class="err" id="tf-err" role="alert" hidden></p>' +
      '</form>' +
      '<div class="sheet-f"><button class="btn btn-wa btn-block" type="submit" form="tour-form">' + WA_ICON + 'Отправить запрос в WhatsApp</button>' +
        '<p class="note">Откроется чат с Айнурой. Сообщение отправляете вы сами.</p></div>';
    document.body.appendChild(dlg);

    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
      var b = e.target.closest('.stepper button');
      if (b) {
        var k = b.parentNode.getAttribute('data-k');
        st[k] = Math.max(LIM[k][0], Math.min(LIM[k][1], st[k] + Number(b.getAttribute('data-d'))));
        syncSteppers(); update();
      }
    });
    $('#tf-city').addEventListener('change', function () { toggleOther('tf-city'); });
    $('#tf-dest').addEventListener('change', function () { toggleOther('tf-dest'); });
    $('#tf-budget').addEventListener('input', function () {
      var d = this.value.replace(/\D/g, '').slice(0, 10);
      this.value = d ? num(Number(d)) : '';
    });
    $('#tf-consult').addEventListener('change', function () {
      $('#tf-budget').disabled = this.checked;
      if (this.checked) $('#tf-budget').value = '';
    });
    $('#tour-form').addEventListener('input', update);
    $('#tour-form').addEventListener('change', update);
    $('#tour-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var err = validate();
      $('#tf-err').hidden = !err;
      $('#tf-err').textContent = err || '';
      if (err) { $('#tf-err').scrollIntoView({ block: 'center' }); return; }
      openWa(message());
    });
    syncSteppers(); update();
  }

  function stepper(k) {
    return '<div class="stepper" data-k="' + k + '" role="group" aria-labelledby="l-' + k + '">' +
      '<button type="button" data-d="-1" aria-label="Меньше">−</button><output></output>' +
      '<button type="button" data-d="1" aria-label="Больше">+</button></div>';
  }
  function syncSteppers() {
    $$('.stepper', dlg).forEach(function (el) {
      var k = el.getAttribute('data-k');
      $('output', el).textContent = st[k];
      el.children[0].disabled = st[k] <= LIM[k][0];
      el.children[2].disabled = st[k] >= LIM[k][1];
    });
    // Возраст спрашиваем только когда дети добавлены
    var box = $('#tf-ages'), have = box.children.length;
    for (var i = have; i < st.kids; i++) {
      var s = document.createElement('select');
      s.setAttribute('aria-label', 'Возраст ребёнка ' + (i + 1));
      var o = '<option value="">Ребёнок ' + (i + 1) + ' — возраст</option><option value="0">До 1 года</option>';
      for (var a = 1; a <= 17; a++) o += '<option value="' + a + '">' + a + ' ' + plural(a, 'год', 'года', 'лет') + '</option>';
      s.innerHTML = o;
      box.appendChild(s);
    }
    while (box.children.length > st.kids) box.removeChild(box.lastChild);
    $('#tf-ages-wrap').hidden = st.kids === 0;
  }
  function toggleOther(id) {
    var o = $('#' + id + '-other');
    o.hidden = $('#' + id).value !== 'other';
    if (!o.hidden) o.focus();
  }
  function ages() { return $$('#tf-ages select', dlg).map(function (s) { return s.value; }); }

  function validate() {
    var city = $('#tf-city').value;
    if (!city || (city === 'other' && !$('#tf-city-other').value.trim())) return 'Укажите город вылета.';
    if ($('#tf-dest').value === 'other' && !$('#tf-dest-other').value.trim()) return 'Напишите страну или выберите «Пока выбираю».';
    if (ages().some(function (a) { return a === ''; })) return 'Укажите возраст каждого ребёнка — от него зависит цена тура.';
    if (!$('#tf-consult').checked && !$('#tf-budget').value) return 'Укажите бюджет или отметьте «Нужна консультация».';
    return '';
  }

  function peopleText() {
    var a = st.adults, k = st.kids, total = a + k;
    var adults = a === 1 ? 'один взрослый' : (COLLECT[a] || a) + ' взрослых';
    var out = (total === 1 ? 'Едет ' : 'Едут ') + adults;
    if (k) {
      var list = ages();
      var known = list.every(function (x) { return x !== ''; });
      var one = function (x) { return x === '0' ? 'до года' : x + ' ' + plural(Number(x), 'год', 'года', 'лет'); };
      if (k === 1) {
        out += ' и ребёнок' + (known ? ' ' + one(list[0]) : '');
      } else {
        out += ' и ' + (COLLECT[k] || k) + ' детей';
        if (known) {
          var parts;
          if (list.indexOf('0') === -1) {
            parts = list.slice();
            parts[parts.length - 1] = one(parts[parts.length - 1]);
          } else { parts = list.map(one); }
          out += ' (' + parts.slice(0, -1).join(', ') + ' и ' + parts[parts.length - 1] + ')';
        }
      }
    }
    return out + '.';
  }

  function message() {
    var solo = st.adults + st.kids === 1;
    var city = $('#tf-city').value, dest = $('#tf-dest').value, month = $('#tf-month').value;
    var from = '';
    if (city === 'other') { var c = $('#tf-city-other').value.trim(); from = c ? ' (вылет: ' + c + ')' : ''; }
    else if (city !== '') from = ' ' + S.cities[Number(city)].from;
    var to = '';
    if (dest === 'other') { var d = $('#tf-dest-other').value.trim(); to = d ? ' (' + d + ')' : ''; }
    else if (dest !== 'none') to = ' ' + S.directions[Number(dest)].to;

    var nights = ' на ' + st.nights + ' ' + plural(st.nights, 'ночь', 'ночи', 'ночей');
    var when = month === 'flex' ? ', даты гибкие' : ' ' + month;
    var text = HELLO + ' ' + (solo ? 'Ищу' : 'Ищем') + ' тур' + from + to + nights + when + '.';
    if (dest === 'none') text += ' Направление пока ' + (solo ? 'выбираю' : 'выбираем') + '.';
    text += ' ' + peopleText();
    if ($('#tf-consult').checked) text += ' По бюджету нужна консультация.';
    else if ($('#tf-budget').value) text += ' Бюджет до ' + $('#tf-budget').value + ' ₸' + (solo ? '' : ' на всех') + '.';
    var extra = $('#tf-dates').value.trim();
    if (extra) text += ' Уточнение: ' + extra + (/[.!?]$/.test(extra) ? '' : '.');
    return text;
  }
  function update() { $('#tf-preview').textContent = message(); }

  function openTour(destName) {
    if (!dlg) buildDialog();
    if (destName != null) {
      var idx = -1;
      (S.directions || []).forEach(function (d, i) { if (d.name === destName) idx = i; });
      if (idx > -1) { $('#tf-dest').value = String(idx); toggleOtherQuiet('tf-dest'); }
    }
    $('#tf-err').hidden = true;
    update();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function toggleOtherQuiet(id) { $('#' + id + '-other').hidden = $('#' + id).value !== 'other'; }
  window.Site.openTour = openTour;

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open-tour]');
    if (!t) return;
    e.preventDefault();
    openTour(t.getAttribute('data-open-tour') || null);
  });

  /* ───── Главная страница ───── */
  var dirs = $('#directions');
  if (dirs) {
    dirs.innerHTML = (S.directions || []).map(function (d) {
      return '<article class="dir">' +
        '<div class="dir-ph">' + (d.photo ? '<img src="' + root + esc(d.photo) + '" alt="' + esc(d.name) + '" loading="lazy" width="900" height="680">' : '') +
          (d.priceFrom ? '<span class="tag">' + esc(d.priceFrom) + '</span>' : '') +
          '<h3>' + esc(d.name) + '</h3></div>' +
        '<div class="dir-b">' +
          '<p class="res">' + esc(d.resorts) + '</p>' +
          '<p class="fit">' + esc(d.fit) + '</p>' +
          '<button class="btn btn-primary btn-block" type="button" data-open-tour="' + esc(d.name) + '">Подобрать тур</button>' +
        '</div></article>';
    }).join('');
  }

  var offers = $('#offers');
  if (offers && S.offers && S.offers.length) {
    $('#offers-sec').hidden = false;
    offers.innerHTML = S.offers.map(function (o) {
      var meta = [];
      if (o.dates) meta.push(o.dates);
      if (o.nights) meta.push(o.nights + ' ' + plural(o.nights, 'ночь', 'ночи', 'ночей'));
      return '<article class="dir">' +
        (o.photo ? '<div class="dir-ph"><img src="' + root + esc(o.photo) + '" alt="" loading="lazy"></div>' : '') +
        '<div class="dir-b">' + (o.country ? '<small>' + esc(o.country) + '</small>' : '') +
          '<h3>' + esc(o.title) + '</h3>' +
          (meta.length ? '<div class="offer-meta">' + meta.map(function (m) { return '<span class="chip">' + esc(m) + '</span>'; }).join('') + '</div>' : '') +
          (o.note ? '<p class="fit">' + esc(o.note) + '</p>' : '') +
          (o.price ? '<p class="offer-price">' + esc(o.price) + '</p>' : '') +
          '<a class="btn btn-ghost btn-block" data-wa="' + esc(HELLO + ' Интересует предложение: ' + o.title + (o.dates ? ', ' + o.dates : '') + '.') + '">Узнать подробнее</a>' +
        '</div></article>';
    }).join('');
  }

  var reviews = $('#reviews');
  if (reviews && S.reviews && S.reviews.length) {
    $('#reviews-sec').hidden = false;
    reviews.innerHTML = S.reviews.map(function (r) {
      return '<blockquote class="rev" style="margin:0"><p>' + esc(r.text) + '</p><footer><b>' + esc(r.name) + '</b>' + (r.trip ? ' · ' + esc(r.trip) : '') + '</footer></blockquote>';
    }).join('');
  }

  var about = $('#about-text');
  if (about) {
    about.innerHTML = (S.agent.about || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    $('#about-photo').innerHTML = S.agent.photo
      ? '<img src="' + root + esc(S.agent.photo) + '" alt="' + esc(S.agent.name) + ', турагент" loading="lazy">'
      : '<span class="ph" aria-hidden="true">' + esc(S.agent.name.charAt(0)) + '</span><span class="ph-note">Здесь будет фотография Айнуры</span>';
    $('#about-contacts').innerHTML = contactsHtml();
  }

  bindWa(document);
})();
