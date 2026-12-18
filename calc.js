/* Paska Mold Calculator — vanilla JS, MIT. Made by DIVELUX (paskamolds.com). */
(function () {
  var MOLDS = [
    { oz: 8, size: '3.5″ × 3.4″', dough: 250, bake: '25–30 min' },
    { oz: 12, size: '4.3″ × 3.4″', dough: 370, bake: '35–40 min' },
    { oz: 15, size: '5.1″ × 3.4″', dough: 470, bake: '40–50 min' }
  ];
  var TO_G = { g: 1, oz: 28.3495, lb: 453.592 };
  function $(id) { return document.getElementById(id); }
  function grams(v, u) { v = parseFloat(v); return isFinite(v) && v > 0 ? v * TO_G[u] : 0; }
  function fmt(g, u) { return u === 'g' ? Math.round(g) + ' g' : (g / TO_G.oz).toFixed(1) + ' oz'; }
  function render() {
    var u = $('pmc-u').value, ru = u === 'g' ? 'g' : (u === 'lb' ? 'lb' : 'oz');
    $('pmc-ru').textContent = ru;
    var total = grams($('pmc-w').value, u) - grams($('pmc-r').value, ru);
    var mode = document.querySelector('input[name="pmc-s"]:checked').value, out = $('pmc-out');
    if (total < MOLDS[0].dough) { out.innerHTML = '<p>Enter at least ' + fmt(MOLDS[0].dough, u) + ' of dough (one 8 oz mold).</p>'; return; }
    var h = '<h2>Your dough: ' + fmt(total, u) + '</h2>';
    if (mode === 'all') {
      h += '<table><thead><tr><th>Mold</th><th>Molds filled</th><th>Left over</th><th>Bake</th></tr></thead><tbody>';
      MOLDS.forEach(function (m) {
        var n = Math.floor(total / m.dough), left = total - n * m.dough;
        h += '<tr><td>' + m.oz + ' oz (' + m.size + ')</td><td class="pmc-big">' + n + '</td><td>' + fmt(left, u) + '</td><td>' + m.bake + '</td></tr>';
      });
      h += '</tbody></table>';
    } else {
      var big = Math.floor(total / 470), rest = total - big * 470, small = Math.floor(rest / 250);
      if (rest - small * 250 >= 125) small++;
      h += '<p><span class="pmc-big">' + big + '</span> × 15 oz (40–50 min) + <span class="pmc-big">' + small + '</span> × 8 oz (25–30 min)</p>' +
        '<p>Bake the 8 oz minis on their own tray and take them out first.</p>';
    }
    out.innerHTML = h;
  }
  ['pmc-w', 'pmc-u', 'pmc-r'].forEach(function (id) { $(id).addEventListener('input', render); });
  document.querySelectorAll('input[name="pmc-s"]').forEach(function (r) { r.addEventListener('change', render); });
  render();
})();
