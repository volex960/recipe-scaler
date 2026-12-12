// مقياس المقادير — تحويل الكميات بنسبة
var AR_DIGITS = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9' };
function normDigits(s) { return String(s).replace(/[٠-٩]/g, function (c) { return AR_DIGITS[c]; }); }
function parseQty(token) {
  var t = normDigits(token).replace(/[،,٫]/g, '.').trim();
  var mixed = t.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
  var frac = t.match(/^(\d+)\s*\/\s*(\d+)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  var dec = t.match(/^\d+(\.\d+)?$/);
  if (dec) return Number(t);
  return null;
}
function formatQty(n) {
  if (!isFinite(n)) return '—';
  var rounded = Math.round(n * 100) / 100;
  if (Math.abs(rounded - Math.round(rounded)) < 0.001) return String(Math.round(rounded));
  var whole = Math.floor(rounded), rem = rounded - whole;
  var table = [[0.5, '1/2'], [0.25, '1/4'], [0.75, '3/4'], [0.33, '1/3'], [0.67, '2/3'], [0.2, '1/5']];
  for (var i = 0; i < table.length; i++) {
    if (Math.abs(rem - table[i][0]) < 0.02) return (whole ? whole + ' ' : '') + table[i][1];
  }
  return String(rounded);
}
function scaleLine(line, factor) {
  var m = line.match(/(\d+\s+\d+\s*\/\s*\d+|\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?|[٠-٩]+(?:[.,][٠-٩]+)?)/);
  if (!m) return line;
  var q = parseQty(m[1]);
  if (q === null) return line;
  return line.slice(0, m.index) + formatQty(q * factor) + line.slice(m.index + m[1].length);
}
function scaleAll(text, factor) {
  return String(text).split(/\r?\n/).map(function (l) { return l.trim() ? scaleLine(l, factor) : l; });
}
if (typeof module !== 'undefined') module.exports = { parseQty: parseQty, formatQty: formatQty, scaleLine: scaleLine, scaleAll: scaleAll };
