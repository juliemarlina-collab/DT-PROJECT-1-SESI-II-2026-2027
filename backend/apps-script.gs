/**
 * DT Studio · pengumpul data + ringkasan automatik (Google Apps Script)
 * Tampal dalam Extensions > Apps Script pada Google Sheet baharu, kemudian Deploy sebagai Web app.
 * Tab dicipta automatik:  Kumpulan (pendaftaran),  IceBreaking (benda + idea inovasi),  Pre,  Post,  Ringkasan (purata Pre vs Post).
 * Ringkasan menggunakan formula, jadi ia dikemas kini sendiri setiap kali jawapan masuk.
 */
var KEY = {C1:'B', C2:'C', C3:'D', C4:'A', C5:'C'};   // kunci jawapan Seksyen C
var NUMERIC = /^(B[1-6]|D1|E[1-6])$/;                   // medan skala 1-5

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var d = JSON.parse(e.postData.contents);
    var name = d.type === 'post' ? 'Post' : (d.type === 'group' ? 'Kumpulan' : (d.type === 'ice' ? 'IceBreaking' : (d.type === 'phase' ? 'Fasa-' + String(d.phase || 'x').replace(/[^\w-]/g, '').slice(0, 20) : 'Pre')));
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);

    Object.keys(d).forEach(function (k) { if (NUMERIC.test(k) && d[k] !== '' && !isNaN(d[k])) d[k] = Number(d[k]); });
    if (d.type === 'pre' || d.type === 'post') {
      var score = 0;
      for (var k in KEY) if (d[k] === KEY[k]) score++;
      d.C_score = score;
    }
    d.server_ts = new Date();

    var lastCol = sh.getLastColumn();
    var headers = lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0] : [];
    Object.keys(d).forEach(function (key) { if (headers.indexOf(key) < 0) headers.push(key); });
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    var rowVals = headers.map(function (h) { return d[h] === undefined ? '' : d[h]; });

    var sidCol = headers.indexOf('sid') + 1, found = null;
    if (sidCol > 0 && sh.getLastRow() > 1) {
      found = sh.getRange(2, sidCol, sh.getLastRow() - 1, 1).createTextFinder(String(d.sid)).matchEntireCell(true).findNext();
    }
    if (found) {
      if (d.type === 'group' || d.type === 'ice' || d.type === 'phase') {   // pendaftaran / idea / hasil fasa dihantar semula: kemas kini baris yang sama
        sh.getRange(found.getRow(), 1, 1, headers.length).setValues([rowVals]);
        return out({ok: true, updated: true});
      }
      return out({ok: true, duplicate: true});   // pre/post: elak data berganda
    }
    sh.appendRow(rowVals);

    try { if (!ss.getSheetByName('Ringkasan')) buildRingkasan(); } catch (x) {}   // bina sekali sahaja
    return out({ok: true, score: d.C_score});
  } catch (err) {
    return out({ok: false, error: String(err)});
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() { return ContentService.createTextOutput('DT Studio endpoint OK'); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function onOpen() {
  SpreadsheetApp.getUi().createMenu('DT Studio').addItem('Bina / bina semula tab Ringkasan', 'buildRingkasan').addToUi();
}

/* ---------------- Ringkasan ---------------- */
function col_(sheet, header) {   // rujukan satu lajur (baris 2-2000) mengikut nama pengepala
  return "INDEX('" + sheet + "'!$A$2:$ZZ$2000,0,MATCH(\"" + header + "\",'" + sheet + "'!$1:$1,0))";
}
function norm_(sheet, header) { return 'ARRAYFORMULA(UPPER(TRIM(' + col_(sheet, header) + ')))'; }

function buildRingkasan() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ['Kumpulan', 'Pre', 'Post'].forEach(function (n) { if (!ss.getSheetByName(n)) ss.insertSheet(n); });
  var sh = ss.getSheetByName('Ringkasan');
  if (sh) { sh.clear(); } else { sh = ss.insertSheet('Ringkasan', 0); }

  var rows = [];                     // [kolum A, B, C, D]
  var fmt = [];                      // [baris, format]
  function add(a, b, c, d) { rows.push([a || '', b || '', c || '', d || '']); return rows.length; }
  function diff(r) { return '=IFERROR(C' + r + '-B' + r + ',"-")'; }

  add('DT Studio · Ringkasan Pre-test dan Post-test');
  add('Dikemas kini secara automatik apabila jawapan masuk. Skor pengetahuan ialah Seksyen C (0–5).');
  add();
  add('Ukuran', 'Pre', 'Post', 'Perubahan');
  var rN = add('Bilangan responden', '=IFERROR(COUNT(' + col_('Pre', 'C_score') + '),0)', '=IFERROR(COUNT(' + col_('Post', 'C_score') + '),0)');
  var rS = add('Purata skor pengetahuan (0–5)', '=IFERROR(AVERAGE(' + col_('Pre', 'C_score') + '),"-")', '=IFERROR(AVERAGE(' + col_('Post', 'C_score') + '),"-")');
  var rP = add('Purata skor pengetahuan (%)', '=IFERROR(B' + rS + '/5,"-")', '=IFERROR(C' + rS + '/5,"-")');
  rows[rN - 1][3] = diff(rN); rows[rS - 1][3] = diff(rS); rows[rP - 1][3] = diff(rP);
  fmt.push([rS, '0.00'], [rP, '0.0%'], [rP, '0.0%']);
  add();
  var hC = add('% menjawab betul bagi setiap soalan (Seksyen C)', 'Pre', 'Post', 'Perubahan');
  var cLabels = {C1: 'C1 Fokus fasa Empati', C2: 'C2 Soalan temu bual terbaik', C3: 'C3 Pernyataan keperluan', C4: 'C4 SCAMPER', C5: 'C5 Mengapa prototaip awal'};
  Object.keys(KEY).forEach(function (q) {
    var pre = '=IFERROR(COUNTIF(' + col_('Pre', q) + ',"' + KEY[q] + '")/COUNTA(' + col_('Pre', q) + '),"-")';
    var post = '=IFERROR(COUNTIF(' + col_('Post', q) + ',"' + KEY[q] + '")/COUNTA(' + col_('Post', q) + '),"-")';
    var r = add(cLabels[q], pre, post); rows[r - 1][3] = diff(r); fmt.push([r, '0.0%']);
  });
  add();
  add('Keyakinan dan kemahiran (purata 1–5)', 'Pre', 'Post', 'Perubahan');
  var bLabels = {B1: 'B1 Tahu cari topik projek', B2: 'B2 Faham 5 peringkat DT', B3: 'B3 Yakin menemu bual', B4: 'B4 Yakin guna AI', B5: 'B5 Yakin membentang idea', B6: 'B6 Bezakan masalah dan andaian'};
  Object.keys(bLabels).forEach(function (q) {
    var r = add(bLabels[q], '=IFERROR(AVERAGE(' + col_('Pre', q) + '),"-")', '=IFERROR(AVERAGE(' + col_('Post', q) + '),"-")');
    rows[r - 1][3] = diff(r); fmt.push([r, '0.00']);
  });
  add();
  add('Laman web dan AI (Post sahaja, purata 1–5)', '', 'Post');
  var eLabels = {E1: 'E1 Membantu ikut langkah', E2: 'E2 Arahan jelas', E3: 'E3 Prompt AI membantu berfikir', E4: 'E4 Templat berguna', E5: 'E5 Mudah digunakan', E6: 'E6 Akan guna lagi', D1: 'D1 Kegunaan AI hari ini'};
  Object.keys(eLabels).forEach(function (q) {
    var r = add(eLabels[q], '', '=IFERROR(AVERAGE(' + col_('Post', q) + '),"-")'); fmt.push([r, '0.00']);
  });
  var e = ['E1', 'E2', 'E3', 'E4', 'E5', 'E6'].map(function (q) { return col_('Post', q); });
  var rH = add('% pelajar dengan purata E1–E6 ≥ 4 (laman web membantu)', '',
    '=IFERROR(SUMPRODUCT(--(((' + e.join('+') + ')/6)>=4),--(' + e[0] + '<>""))/COUNT(' + e[0] + '),"-")');
  fmt.push([rH, '0.0%']);
  add();

  // mengikut penyelia
  var rT = add('Mengikut penyelia (nama yang ditaip pelajar, huruf besar)');
  var rHd = add('Penyelia', 'n Pre', 'Purata Pre', 'n Post');
  rows[rHd - 1].push('Purata Post', 'Perubahan');
  var first = rows.length + 1, N = 40;
  var preA = norm_('Pre', 'A2'), postA = norm_('Post', 'A2');
  for (var i = 0; i < N; i++) {
    var r = first + i, A = '$A' + r;
    var nPre = '=IF(' + A + '="","",SUMPRODUCT(--(' + preA + '=' + A + ')))';
    var aPre = '=IF(' + A + '="","",IFERROR(SUMPRODUCT((' + preA + '=' + A + ')*(' + col_('Pre', 'C_score') + '))/SUMPRODUCT(--(' + preA + '=' + A + ')),"-"))';
    var nPost = '=IF(' + A + '="","",SUMPRODUCT(--(' + postA + '=' + A + ')))';
    var aPost = '=IF(' + A + '="","",IFERROR(SUMPRODUCT((' + postA + '=' + A + ')*(' + col_('Post', 'C_score') + '))/SUMPRODUCT(--(' + postA + '=' + A + ')),"-"))';
    var dl = '=IF(' + A + '="","",IFERROR(E' + r + '-C' + r + ',"-"))';
    rows.push(['', nPre, aPre, nPost, aPost, dl]);
  }

  var width = 6;
  var data = rows.map(function (r) { while (r.length < width) r.push(''); return r; });
  sh.getRange(1, 1, data.length, width).setFormulas(data);
  // senarai penyelia (spill) dalam A{first}
  var list = "=IFERROR(SORT(UNIQUE(FILTER({" + preA + ";" + postA + "},{" + preA + ";" + postA + "}<>\"\"))),\"\")";
  sh.getRange(first, 1).setFormula(list);

  sh.getRange('A1').setFontSize(16).setFontWeight('bold');
  sh.getRange('A2').setFontColor('#5b5b66');
  [4, hC, rHd].concat([rT]).forEach(function (r) { sh.getRange(r, 1, 1, width).setFontWeight('bold').setBackground('#d4f53c'); });
  sh.getRange(rT, 1).setFontSize(11);
  fmt.forEach(function (f) { sh.getRange(f[0], 2, 1, 3).setNumberFormat(f[1]); });
  sh.getRange(first, 3, N, 1).setNumberFormat('0.00'); sh.getRange(first, 5, N, 2).setNumberFormat('0.00');
  sh.setColumnWidth(1, 380); sh.setColumnWidths(2, 5, 110);
  sh.setFrozenRows(0);
}
