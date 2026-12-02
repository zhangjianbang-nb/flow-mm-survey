(function () {
  var input = document.getElementById('q');
  var box = document.getElementById('results');
  var stat = document.getElementById('stat');
  if (!input || !box) return;
  var idx = null;

  function esc(s) {
    return (s || '').replace(/[&<>"]/g, function (c) {
      return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c];
    });
  }
  function load() {
    fetch('data/index.json').then(function (r) { return r.json(); }).then(function (d) {
      idx = d; render(input.value);
    });
  }
  function score(p, terms) {
    var t = (p.title || '').toLowerCase();
    var n = (p.note || '').toLowerCase();
    var a = (p.abstract || '').toLowerCase();
    var d = (p.domains || []).join(' ').toLowerCase();
    var s = 0;
    for (var i = 0; i < terms.length; i++) {
      var w = terms[i];
      if (t.indexOf(w) >= 0) s += 10;
      if (n.indexOf(w) >= 0) s += 5;
      if (d.indexOf(w) >= 0) s += 4;
      if (a.indexOf(w) >= 0) s += 1;
    }
    if (p.cites) s += Math.min(6, Math.log10(p.cites + 1) * 2);
    return s;
  }
  function render(q) {
    if (!idx) return;
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var list = idx.slice();
    var hits = [];
    if (!terms.length) {
      hits = list.sort(function (a, b) { return ((b.year || 0) - (a.year || 0)) || ((b.cites || 0) - (a.cites || 0)); }).slice(0, 24);
    } else {
      for (var i = 0; i < list.length; i++) {
        var s = score(list[i], terms);
        if (s > 0) { list[i]._s = s; hits.push(list[i]); }
      }
      hits.sort(function (a, b) { return b._s - a._s; });
      hits = hits.slice(0, 60);
    }
    if (stat) stat.textContent = terms.length ? ('命中 ' + hits.length + ' 条（最多显示 60）') : ('共 ' + idx.length + ' 篇精选条目，按年份倒序');
    var html = '';
    for (var j = 0; j < hits.length; j++) {
      var p = hits[j];
      html += '<div class="result"><div class="rt"><a href="paper/' + p.id + '.html">' + esc(p.title) + '</a></div>' +
        '<div class="rm">' + p.year + (p.venue ? ' · ' + esc(p.venue) : '') + (p.cites ? ' · 引用 ' + p.cites : '') +
        ' · ' + (p.domains || []).join(' / ') + '</div>' +
        '<div class="rn">' + esc(p.note || '') + '</div></div>';
    }
    box.innerHTML = html || '<p style="color:#8b98a5">没有命中。试试英文关键词，如 flow matching / OCR / GUI grounding / distillation。</p>';
  }
  input.addEventListener('input', function () { render(input.value); });
  load();
})();
