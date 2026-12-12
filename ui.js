(function () {
  var KEY = 'vz_recipe_scaler_v1';
  function $(id) { return document.getElementById(id); }
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) { $('ings').value = saved.ings; $('from').value = saved.from; $('to').value = saved.to; }
  } catch (e) {}
  function run() {
    var from = Number($('from').value), to = Number($('to').value);
    if (!(from > 0) || !(to > 0)) { $('msg').hidden = false; $('msg').textContent = 'اكتب عدد الأفراد الأصلي والمطلوب.'; return; }
    var factor = to / from;
    var lines = scaleAll($('ings').value, factor);
    $('out').textContent = lines.join('\n');
    $('fac').textContent = '(×' + (Math.round(factor * 100) / 100) + ')';
    $('msg').hidden = true;
    try { localStorage.setItem(KEY, JSON.stringify({ ings: $('ings').value, from: from, to: to })); } catch (e) {}
  }
  $('go').onclick = run;
  $('copy').onclick = function () {
    var t = $('out').textContent;
    function done() { $('msg').hidden = false; $('msg').textContent = 'اتنسخ ✓'; setTimeout(function () { $('msg').hidden = true; }, 1500); }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, done); else done();
  };
  ['from', 'to'].forEach(function (id) { $(id).addEventListener('change', run); });
  run();
})();
