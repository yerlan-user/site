/* Магазин eSIM: страна → пакет → совместимость → оплата → eSIM и инструкция. */
(function () {
  'use strict';
  var Site = window.Site, E = Site.S.esim || {}, esc = Site.esc, money = Site.money, plural = Site.plural;
  var $ = function (s) { return document.querySelector(s); };
  var D = E.defaults || {};
  var online = E.mode === 'online' && !!E.checkoutUrl;   // без адреса оплаты остаёмся в ручном режиме
  var st = { country: null, pkg: null, qty: 1 };

  var q = $('#esim-q'), list = $('#esim-countries');

  function days(n) { return n + ' ' + plural(n, 'день', 'дня', 'дней'); }
  function yn(v, yes, no) { return v ? yes : no; }

  function renderCountries() {
    var f = q.value.trim().toLowerCase();
    var found = (E.countries || []).filter(function (c) { return !f || c.name.toLowerCase().indexOf(f) > -1; });
    list.innerHTML = found.map(function (c) {
      return '<button class="cbtn" type="button" data-c="' + esc(c.name) + '" aria-pressed="' + (st.country === c) + '">' +
        (c.flag ? '<span aria-hidden="true">' + c.flag + '</span>' : '') + esc(c.name) + '</button>';
    }).join('');
    var empty = $('#esim-empty');
    empty.hidden = found.length > 0;
    if (!found.length) {
      var a = $('#esim-empty-wa');
      a.setAttribute('data-wa', Site.HELLO + ' Нужна eSIM для поездки: ' + q.value.trim() + '. Подскажите, пожалуйста, варианты.');
      Site.bindWa(empty);
    }
  }

  function pkgCard(p) {
    var c = st.country, rows = [];
    rows.push(['Где работает', p.coverage || c.name]);
    rows.push(['Срок начинается', p.start || D.start]);
    if (p.calls !== undefined || p.sms !== undefined) {
      var both = p.calls && p.sms;
      rows.push(['Звонки и SMS', both ? 'Включены' : p.calls ? 'Звонки включены, SMS нет' : p.sms ? 'SMS включены, звонков нет' : 'Нет, только интернет']);
    }
    if (p.hotspot !== undefined) rows.push(['Раздача интернета', yn(p.hotspot, 'Можно раздавать на другие устройства', 'Раздавать нельзя')]);
    return '<article class="pkg' + (st.pkg === p ? ' sel' : '') + '">' +
      '<div class="pkg-top"><b>' + esc(p.data) + '</b><span>на ' + days(p.days) + '</span></div>' +
      '<div class="pkg-price">' + money(p.price) + '</div>' +
      '<dl>' + rows.filter(function (r) { return r[1]; }).map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<button class="btn ' + (st.pkg === p ? 'btn-primary' : 'btn-ghost') + ' btn-block" type="button" data-p="' + esc(p.id) + '">' +
        (st.pkg === p ? 'Выбрано ✓' : 'Выбрать пакет') + '</button></article>';
  }

  function renderPackages() {
    var c = st.country;
    $('#esim-packages-sec').hidden = !c;
    if (!c) return;
    $('#esim-packages-title').textContent = 'Пакеты: ' + c.name;
    $('#esim-demo').hidden = !E.demo;
    $('#esim-packages').innerHTML = c.packages.map(pkgCard).join('');
  }

  function renderOrder() {
    var p = st.pkg, c = st.country;
    $('#esim-order-sec').hidden = !p;
    if (!p) return;
    $('#esim-sum').innerHTML = [
      ['Страна', c.name],
      ['Пакет', p.data + ' на ' + days(p.days)],
      ['Где работает', p.coverage || c.name],
      ['Срок начинается', p.start || D.start],
      ['Цена за одну eSIM', money(p.price)]
    ].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    $('#esim-install').textContent = p.install || D.install || '';
    $('#qty').textContent = st.qty;
    $('#qty-minus').disabled = st.qty <= 1;
    $('#qty-plus').disabled = st.qty >= 9;
    $('#esim-total').textContent = money(p.price * st.qty);

    $('#pay-manual').hidden = online;
    $('#pay-online').hidden = !online;
    var btn = $('#esim-buy');
    if (online) {
      btn.className = 'btn btn-primary btn-block';
      btn.textContent = 'Купить eSIM — ' + money(p.price * st.qty);
      $('#esim-buy-note').textContent = 'Вы перейдёте на страницу оплаты.';
    } else {
      btn.className = 'btn btn-wa btn-block';
      btn.innerHTML = Site.WA_ICON + 'Заказать у Айнуры';
      $('#esim-buy-note').textContent = 'Откроется WhatsApp с вашим заказом. Сообщение отправляете вы сами. Оплата — после подтверждения Айнуры.';
      $('#manual-steps').innerHTML = (E.manualSteps || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    }
    var ask = $('#esim-ask');
    ask.setAttribute('data-wa', Site.HELLO + ' Хочу купить eSIM (' + c.name + '). Подскажите, подойдёт ли мой телефон? Модель: ');
    Site.bindWa($('#esim-compat'));
  }

  function renderFlow() {
    var ok = $('#esim-ok').checked;
    var step = !st.country ? 0 : !st.pkg ? 1 : !ok ? 2 : 3;
    [].forEach.call($('#esim-flow').children, function (li, i) {
      li.className = i < step ? 'done' : i === step ? 'now' : '';
      if (i === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
  }

  function render() { renderCountries(); renderPackages(); renderOrder(); renderFlow(); }
  function go(sel) { var el = $(sel); if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); }

  function orderText() {
    var p = st.pkg, c = st.country;
    var t = Site.HELLO + ' Хочу заказать eSIM: ' + c.name + ', ' + p.data + ' на ' + days(p.days) + ' — ' + money(p.price) + '.';
    if (st.qty > 1) t += ' Количество: ' + st.qty + ', итого ' + money(p.price * st.qty) + '.';
    t += ' Телефон поддерживает eSIM.';
    return t;
  }

  q.addEventListener('input', renderCountries);
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]'); if (!b) return;
    var c = (E.countries || []).filter(function (x) { return x.name === b.getAttribute('data-c'); })[0];
    if (st.country !== c) { st.country = c; st.pkg = null; st.qty = 1; $('#esim-ok').checked = false; }
    q.value = '';
    render(); go('#esim-packages-sec');
  });
  $('#esim-packages').addEventListener('click', function (e) {
    var b = e.target.closest('[data-p]'); if (!b) return;
    st.pkg = st.country.packages.filter(function (x) { return x.id === b.getAttribute('data-p'); })[0];
    $('#esim-err').hidden = true;
    render(); go('#esim-order-sec');
  });
  $('#esim-ok').addEventListener('change', function () { $('#esim-err').hidden = true; renderFlow(); });
  $('#qty-minus').addEventListener('click', function () { st.qty = Math.max(1, st.qty - 1); renderOrder(); });
  $('#qty-plus').addEventListener('click', function () { st.qty = Math.min(9, st.qty + 1); renderOrder(); });

  $('#esim-buy').addEventListener('click', function () {
    var err = $('#esim-err'), msg = '';
    if (!$('#esim-ok').checked) msg = 'Сначала проверьте телефон и отметьте, что он поддерживает eSIM (шаг 3).';
    var email = $('#esim-email').value.trim();
    if (!msg && online && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg = 'Укажите e-mail — на него придёт eSIM.';
    err.hidden = !msg; err.textContent = msg;
    if (msg) { if (!$('#esim-ok').checked) $('#esim-compat').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (online) {
      var u = new URL(E.checkoutUrl, location.href);
      u.searchParams.set('country', st.country.name);
      u.searchParams.set('package', st.pkg.id);
      u.searchParams.set('qty', st.qty);
      u.searchParams.set('amount', st.pkg.price * st.qty);
      u.searchParams.set('email', email);
      u.searchParams.set('device', document.querySelector('input[name=device]:checked').value);
      location.href = u.toString();
    } else {
      Site.openWa(orderText());
    }
  });

  // Страну можно передать в адресе: esim/?country=Турция
  var pre = new URLSearchParams(location.search).get('country');
  if (pre) st.country = (E.countries || []).filter(function (x) { return x.name.toLowerCase() === pre.toLowerCase(); })[0] || null;
  render();
})();
