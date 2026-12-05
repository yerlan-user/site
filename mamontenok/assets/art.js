/* Иллюстрации сайта: мамонтёнок-талисман и одежда. Всё рисуется SVG-кодом, без картинок-файлов. */
(function () {
  var PAL = {
    milk:  ['#fff4e2', '#ecd9bd', '#fdf0dc'],
    peach: ['#f6b99f', '#e08e6d', '#fde6da'],
    sage:  ['#a9cdb8', '#74a58b', '#e3f0e8'],
    sky:   ['#a9d3e6', '#6fa9c4', '#e2f1f8'],
    rose:  ['#f5bcc8', '#de8c9f', '#fde8ec'],
    sun:   ['#f6d595', '#dba94f', '#fdf1d6'],
    lilac: ['#cdbfe6', '#9d89c6', '#efe9f8'],
    cocoa: ['#cfa587', '#a37655', '#f3e5da']
  };
  var INK = '#5b4035';

  function motif(kind, x, y, s, fill) {
    var t = 'transform="translate(' + x + ' ' + y + ') scale(' + s + ')"';
    if (kind === 'heart') return '<path ' + t + ' fill="' + fill + '" d="M0 6C-10-2-7-12 0-6C7-12 10-2 0 6Z"/>';
    if (kind === 'star') return '<path ' + t + ' fill="' + fill + '" d="M0-9L2.6-3 9-2.6 4.2 1.6 5.6 8 0 4.6-5.6 8-4.2 1.6-9-2.6-2.6-3Z"/>';
    if (kind === 'cloud') return '<path ' + t + ' fill="' + fill + '" d="M-9 5a5 5 0 0 1 1-10 7 7 0 0 1 13-1 5.5 5.5 0 0 1 3 11Z"/>';
    if (kind === 'moon') return '<path ' + t + ' fill="' + fill + '" d="M3-9A9 9 0 1 0 8 6 7 7 0 0 1 3-9Z"/>';
    if (kind === 'dot') return '<circle ' + t + ' r="5" fill="' + fill + '"/>';
    return '';
  }
  function dots(list, fill) {
    return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] || 3) + '" fill="' + fill + '"/>'; }).join('');
  }

  /* Каждая фигура: c — основной цвет, d — тёмный оттенок, m — мотив на груди */
  var SHAPES = {
    body: function (c, d, m) {
      return '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M72 42Q100 64 128 42L170 64 156 98 138 90V140Q138 152 128 158L116 176Q100 184 84 176L72 158Q62 152 62 140V90L44 98 30 64Z"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="5" stroke-linecap="round" d="M72 42Q100 64 128 42"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round" d="M38 82L52 90M162 82L148 90"/>' +
        dots([[90, 172], [100, 174], [110, 172]], '#fff') + motif(m, 100, 110, 1.9, d);
    },
    slip: function (c, d, m) {
      return '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M80 28Q100 46 120 28L168 56 178 102 158 108 146 80V120L152 174Q153 184 144 184H120L105 138H95L80 184H56Q47 184 48 174L54 120V80L42 108 22 102 32 56Z"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="5" stroke-linecap="round" d="M80 28Q100 46 120 28"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="2.5" stroke-dasharray="1 7" stroke-linecap="round" d="M100 44V134"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round" d="M27 86L47 92M173 86L153 92M52 168H82M118 168H148"/>' +
        motif(m, 76, 78, 1.5, d);
    },
    pants: function (c, d, m) {
      return '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M60 36H140L144 60 152 150Q154 174 134 174H120Q110 174 109 163L104 100H96L91 163Q90 174 80 174H66Q46 174 48 150L56 60Z"/>' +
        '<path fill="' + d + '" opacity=".55" d="M60 36H140L143 54H57Z"/>' +
        '<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M92 46Q100 56 108 46"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round" d="M50 150H90M110 150H150"/>' +
        motif(m, 76, 100, 1.5, d);
    },
    hat: function (c, d, m) {
      return '<circle cx="100" cy="46" r="15" fill="' + d + '"/>' +
        '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M46 132Q44 56 100 56Q156 56 154 132Z"/>' +
        '<rect x="38" y="120" width="124" height="34" rx="14" fill="#fff" stroke="' + d + '" stroke-width="3"/>' +
        '<path stroke="' + d + '" stroke-width="2.5" stroke-linecap="round" opacity=".6" d="M58 128V146M76 128V146M94 128V146M112 128V146M130 128V146M148 128V146"/>' +
        motif(m, 100, 92, 1.8, d);
    },
    bonnet: function (c, d, m) {
      return '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M52 136Q40 50 104 46Q160 46 158 112Q158 132 146 138Q100 120 52 136Z"/>' +
        '<path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" d="M56 132Q46 60 102 52"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="3.5" stroke-linecap="round" d="M56 136Q62 160 50 176M146 138Q142 160 154 176"/>' +
        motif(m, 112, 92, 1.8, d);
    },
    booties: function (c, d, m) {
      function one(x, y) {
        return '<g transform="translate(' + x + ' ' + y + ')"><path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M6 0H40V38Q72 40 76 62Q78 78 62 78H10Q0 78 0 68V8Q0 0 6 0Z"/>' +
          '<rect x="-3" y="-4" width="49" height="18" rx="8" fill="#fff" stroke="' + d + '" stroke-width="3"/>' +
          '<circle cx="52" cy="54" r="7" fill="' + d + '"/></g>';
      }
      return one(26, 84) + one(98, 50) + motif(m, 0, 0, 0, d);
    },
    mittens: function (c, d, m) {
      function one(x, y, r) {
        return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path fill="' + c + '" stroke="' + d + '" stroke-width="3" d="M-24 10Q-28-44 0-44Q28-44 24 10Z"/>' +
          '<rect x="-27" y="4" width="54" height="22" rx="9" fill="#fff" stroke="' + d + '" stroke-width="3"/>' + motif(m, 0, -16, 1.3, d) + '</g>';
      }
      return one(68, 112, -12) + one(134, 104, 12);
    },
    swaddle: function (c, d, m) {
      return '<rect x="40" y="52" width="120" height="112" rx="12" fill="' + d + '" opacity=".5" transform="rotate(-6 100 108)"/>' +
        '<rect x="40" y="46" width="120" height="112" rx="12" fill="' + c + '" stroke="' + d + '" stroke-width="3"/>' +
        '<path fill="#fff" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M160 112V146Q160 158 148 158H114Z"/>' +
        [[64, 70], [96, 66], [130, 74], [58, 104], [90, 100], [124, 106], [66, 136], [98, 132]].map(function (p, i) {
          return motif(m === 'none' ? 'dot' : m, p[0], p[1], i % 2 ? .9 : 1.2, d);
        }).join('');
    },
    envelope: function (c, d, m) {
      return '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M100 20Q150 20 150 78L156 158Q158 184 100 184Q42 184 44 158L50 78Q50 20 100 20Z"/>' +
        '<circle cx="100" cy="64" r="27" fill="#fff6ea" stroke="' + d + '" stroke-width="3"/>' +
        '<path fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round" d="M88 62Q91 66 94 62M106 62Q109 66 112 62M96 73Q100 77 104 73"/>' +
        '<circle cx="84" cy="70" r="4" fill="#f5bcc8" opacity=".8"/><circle cx="116" cy="70" r="4" fill="#f5bcc8" opacity=".8"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round" d="M50 100Q104 108 154 142"/>' +
        '<path fill="#fff" stroke="' + d + '" stroke-width="2.5" stroke-linejoin="round" d="M100 124L80 112V136ZM100 124L120 112V136Z"/><circle cx="100" cy="124" r="6" fill="' + d + '"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round" d="M96 130L88 152M104 130L112 152"/>' + motif(m, 0, 0, 0, d);
    },
    blanket: function (c, d, m) {
      return '<rect x="36" y="118" width="128" height="40" rx="18" fill="' + c + '" stroke="' + d + '" stroke-width="3"/>' +
        '<rect x="44" y="82" width="112" height="40" rx="18" fill="#fff" stroke="' + d + '" stroke-width="3"/>' +
        '<rect x="52" y="46" width="96" height="40" rx="18" fill="' + c + '" stroke="' + d + '" stroke-width="3"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round" opacity=".7" d="M70 66H130M62 102H138M56 138H144"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round" d="M100 30V172M82 30Q100 46 118 30"/>' + motif(m, 100, 26, 0, d);
    },
    jumper: function (c, d, m) {
      return '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M76 42Q100 58 124 42L172 68 180 132 158 134 148 96V162H52V96L42 134 20 132 28 68Z"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="6" stroke-linecap="round" d="M76 42Q100 58 124 42"/>' +
        '<path fill="none" stroke="' + d + '" stroke-width="5" opacity=".6" d="M54 152H146M24 122L44 124M176 122L156 124"/>' +
        '<path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M56 84L70 96 85 84 100 96 115 84 130 96 144 84"/>' +
        motif(m, 100, 122, 1.7, d);
    },
    dress: function (c, d, m) {
      return '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M78 30H90Q100 50 110 30H122L126 78 164 162Q100 182 36 162L74 78Z"/>' +
        '<path fill="' + d + '" opacity=".6" d="M75 72H125L127 86H73Z"/>' +
        '<path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9" d="M46 154Q100 170 154 154"/>' +
        '<circle cx="100" cy="79" r="6" fill="#fff" stroke="' + d + '" stroke-width="2"/>' +
        motif(m, 82, 120, 1.3, d) + motif(m, 118, 128, 1.3, d) + motif(m, 100, 108, 1, d);
    },
    bib: function (c, d, m) {
      return '<path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M72 34Q64 34 64 46 64 82 100 82 136 82 136 46 136 34 128 34L122 40Q124 66 100 66 76 66 78 40ZM58 70Q40 96 44 124 50 168 100 168 150 168 156 124 160 96 142 70 128 92 100 92 72 92 58 70Z"/>' +
        '<circle cx="128" cy="38" r="5" fill="#fff" stroke="' + d + '" stroke-width="2"/>' +
        '<path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9" d="M56 132Q66 158 100 158 134 158 144 132"/>' +
        motif(m, 100, 124, 2.2, d);
    },
    socks: function (c, d, m) {
      function one(x, y) {
        return '<g transform="translate(' + x + ' ' + y + ')"><path fill="' + c + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round" d="M0 0H34V44L58 62Q70 72 60 84 50 94 36 86L6 66Q0 62 0 54Z"/>' +
          '<path fill="#fff" stroke="' + d + '" stroke-width="3" d="M-3-6H37V12H-3Z"/><path fill="' + d + '" opacity=".6" d="M46 70Q58 70 62 80 56 92 44 88Z"/></g>';
      }
      return one(36, 70) + one(102, 44) + motif(m, 0, 0, 0, d);
    }
  };

  function item(shape, color, m, opts) {
    var p = PAL[color] || PAL.milk, o = opts || {};
    var bg = o.plain ? '' :
      '<rect width="200" height="200" fill="' + p[2] + '"/>' +
      '<circle cx="158" cy="38" r="54" fill="#fff" opacity=".55"/><circle cx="30" cy="176" r="42" fill="#fff" opacity=".45"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">' + bg +
      (SHAPES[shape] || SHAPES.body)(p[0], p[1], m || 'none') + '</svg>';
  }

  /* Талисман. Используется в логотипе и на обложках. */
  function mammoth(size) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110" width="' + (size || 48) + '" aria-hidden="true">' +
      '<path fill="none" stroke="#a9714d" stroke-width="5" stroke-linecap="round" d="M103 58Q114 60 110 72"/>' +
      '<rect x="46" y="76" width="15" height="28" rx="7.5" fill="#a9714d"/><rect x="84" y="76" width="15" height="28" rx="7.5" fill="#a9714d"/>' +
      '<ellipse cx="72" cy="62" rx="36" ry="30" fill="#c58d63"/>' +
      '<rect x="60" y="80" width="15" height="26" rx="7.5" fill="#c58d63"/><rect x="92" y="80" width="14" height="24" rx="7" fill="#c58d63"/>' +
      '<path fill="#fff" opacity=".9" d="M57 104.5a3 3 0 0 1 6 0zM64 104.5a3 3 0 0 1 6 0zM93 102.5a3 3 0 0 1 5 0zM99 102.5a3 3 0 0 1 5 0z"/>' +
      '<path fill="none" stroke="#c58d63" stroke-width="13" stroke-linecap="round" d="M28 58Q16 70 17 84Q18 97 30 95"/>' +
      '<circle cx="44" cy="46" r="27" fill="#d39a6f"/>' +
      '<path fill="#b47a52" d="M30 24Q28 8 42 14 46 2 56 12 68 6 66 22 60 32 44 30Z"/>' +
      '<ellipse cx="63" cy="50" rx="11" ry="15" fill="#b47a52"/><ellipse cx="62" cy="51" rx="6" ry="9" fill="#e9b7a0"/>' +
      '<path fill="none" stroke="#fff6e6" stroke-width="6" stroke-linecap="round" d="M36 64Q34 80 48 78"/>' +
      '<circle cx="36" cy="44" r="3.6" fill="#4a3227"/><circle cx="37.2" cy="42.8" r="1.2" fill="#fff"/>' +
      '<circle cx="47" cy="54" r="5" fill="#f3a9a0" opacity=".75"/>' +
      '<path fill="none" stroke="#4a3227" stroke-width="2" stroke-linecap="round" d="M30 36Q35 32 40 35"/>' +
      '</svg>';
  }

  /* Обложка статьи: фон, «бельевая верёвка» с вещами и мамонтёнок. */
  function cover(spec) {
    var p = PAL[spec.color] || PAL.peach, out = '';
    out += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + (spec.alt || '') + '">';
    out += '<rect width="640" height="360" fill="' + p[2] + '"/>';
    out += '<circle cx="560" cy="60" r="130" fill="#fff" opacity=".6"/><circle cx="60" cy="330" r="120" fill="' + p[0] + '" opacity=".35"/>';
    out += '<path d="M0 300Q160 262 320 296T640 286V360H0Z" fill="' + p[0] + '" opacity=".55"/>';
    out += '<path d="M-10 78Q320 132 650 70" fill="none" stroke="' + INK + '" stroke-width="3" opacity=".55"/>';
    var xs = [50, 200, 350], ys = [84, 106, 100];
    spec.items.forEach(function (it, i) {
      var pp = PAL[it[1]] || p;
      out += '<g transform="translate(' + xs[i] + ' ' + ys[i] + ') rotate(' + [-5, 2, 6][i] + ' 85 0) scale(.85)">' +
        '<rect x="62" y="-8" width="9" height="26" rx="3" fill="#d9a05b"/><rect x="129" y="-8" width="9" height="26" rx="3" fill="#d9a05b"/>' +
        '<g transform="translate(0 -14)">' + SHAPES[it[0]](pp[0], pp[1], it[2] || 'none') + '</g></g>';
    });
    out += '<g transform="translate(452 192) scale(1.25)">' + mammoth(120).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>';
    out += '</svg>';
    return out;
  }

  window.Art = { item: item, mammoth: mammoth, cover: cover, PAL: PAL };

  document.addEventListener('DOMContentLoaded', function () {
    [].forEach.call(document.querySelectorAll('[data-mammoth]'), function (el) { el.innerHTML = mammoth(+el.getAttribute('data-mammoth') || 48); });
    [].forEach.call(document.querySelectorAll('[data-item]'), function (el) {
      var a = el.getAttribute('data-item').split(',');
      el.innerHTML = item(a[0], a[1], a[2], { plain: a[3] === 'plain' });
    });
  });
})();
