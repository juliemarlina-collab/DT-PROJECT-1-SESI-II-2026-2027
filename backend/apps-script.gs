/**
 * DT Studio · pangkalan data + pemantauan kumpulan (Google Apps Script)  ·  V3
 *
 * CARA PASANG (5 minit)
 *  1. Buat Google Sheet baharu > Extensions > Apps Script > padam kod lama > tampal fail ini > Save.
 *  2. Pilih fungsi  setup  > Run (benarkan akses sekali). Semua tab dicipta.
 *  3. Deploy > New deployment > Web app:  Execute as = Me,  Who has access = Anyone > Deploy.
 *  4. Salin URL berakhir /exec  >  tampal pada js/core/config.js (SCRIPT_URL) dalam repo > push.
 *  5. Buka  <URL>/exec?action=ping  dalam pelayar: mesti keluar  {"ok":true,...}.
 *  Selepas ubah kod: Deploy > Manage deployments > pensil > Version: New version > Deploy (URL kekal sama).
 *
 * TAB YANG DICIPTA
 *  Kumpulan (pendaftaran), IceBreaking, Pre, Post,
 *  Fasa-1-Empati ... Fasa-5-Uji, Fasa-6-Bentang (satu baris setiap kumpulan, dikemas kini bila hantar semula),
 *  Penyelia (72 penyelia + kelas), Pelajar (import CSV: agihan pelajar, persendirian) dan Semak Pelajar (siapa belum didaftar), Pantau (kemajuan setiap kumpulan: 18 medan wajib), Laporan (pilih kumpulan > cetak), Ringkasan (purata Pre vs Post, formula).
 *
 * KESELAMATAN
 *  - Sesiapa yang ada URL /exec boleh HANTAR data. Bacaan (live.html) tidak lagi mengandungi nama pelajar, kumpulan atau penyelia.
 *  - Untuk mengunci bacaan sepenuhnya:  Project Settings > Script properties > tambah  VIEW_KEY = satu-kata-laluan-anda ,
 *    kemudian buka live.html dan masukkan kata laluan itu sekali.
 *  - Nilai bermula = + - @ diberi ' di hadapan (elak formula berniat jahat); gambar base64 tidak disimpan.
 */
var KEY = {C1:'B', C2:'C', C3:'D', C4:'A', C5:'C'};      // kunci jawapan Seksyen C
var NUMERIC = /^(B[1-6]|D1|E[1-6])$/;                      // medan skala 1-5
var TZ = 'Asia/Kuala_Lumpur';
var SAMPLE = /^\s*Kumpulan Contoh \(MakCik Aminah\)/i;     // projek contoh tidak disimpan
var MAX_KEYS = 250, MAX_LEN = 4000, MAX_GET_ROWS = 2000;
var PHASES = ['1-Empati', '2-Definisi', '3-Idea', '4-Prototaip', '5-Uji', '6-Bentang'];
// 18 medan wajib (sama dengan REQ dalam js/core/wajib.js)
var REQ = {'1-Empati': ['user', 'context', 'quotes', 'insight'],
           '2-Definisi': ['ps_user', 'ps_need', 'ps_why', 'hmw_pick'],
           '3-Idea': ['chosen', 'chosen_why'],
           '4-Prototaip': ['assume', 'proto_type', 'proto_materials'],
           '5-Uji': ['learn', 'change', 'pi_prob', 'pi_sol', 'pi_imp']};
var PITCH = ['pitch_quote', 'pitch_need', 'pitch_idea', 'pitch_demo', 'pitch_learn'];

/* ---------------- penyelia = penanda utama kumpulan ---------------- */
var TITLES = /^(EN|ENCIK|PUAN|PN|CIK|DR|TS|IR|PROF|PROFESOR|PM|MADAM|MDM|HJ|HJH|HAJI|HAJAH|DATO|DATUK|DATIN|SR|GS|BIN|BINTI|B|BT|BTE|AP|ASSOC|MR|MRS|MS)$/;
function toks_(s) {
  return String(s || '').toUpperCase().replace(/[.,'’()\/]/g, ' ').split(/\s+/).filter(function (w) { return w && !TITLES.test(w); });
}
function squash_(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
var DEFAULT_SUP_ROWS = [   // 72 penyelia Projek 1 + kelas (Memo agihan 02 Dis 2026). Dua penyelia ada dua kelas.
  ["Abdul Razak bin Ismail", "DEP 4A"],
  ["Ahmad Fariz bin Fauzi", "DEQ 4A"],
  ["Aida Normardiana binti Ayob", "DEQ 4C"],
  ["Aidil Azhiim bin Shamsuddin", "DEG 4A"],
  ["Aman Zaki bin Mamat", "DET 4F"],
  ["Amiza binti Yaman", "DEG 4A"],
  ["Anisah binti Mohd Noor", "DET 4F"],
  ["Azilah binti Asri", "DEP 4A"],
  ["Azlina binti Khairi", "DET 4B"],
  ["Azrinawati binti Samaon", "DEG 4B"],
  ["Azrul Muhairi bin Mohd Badri", "DEG 4B"],
  ["Ts. Fadilah binti Mat Assain @ Hashim", "DTK 4A"],
  ["Fadzlida binti Shamsudin", "DET 4A"],
  ["Farah Zurin binti Salleh", "DEQ 4C"],
  ["Hasyimah binti Ahmad", "DTK 4A"],
  ["Huzaimah binti Hashim", "DTK 4B"],
  ["Izwan Kamal bin Abdul Wahab", "DET 4D"],
  ["Jumaliah binti Jahuri", "DET 4F"],
  ["Kamaliah Hanim binti Samhudi Kamil", "DEQ 4D"],
  ["Karthega a/p Shanmugam", "DEQ 4D"],
  ["Khairunnisa binti Salleh", "DTK 4A"],
  ["Dr. Maifuza binti Mohd Amin", "DEQ 4D"],
  ["Ts. Manimekalai a/p Balasubramaniam", "DEP 4A; DTK 4B"],
  ["Masnora binti Hj Sepikun", "DET 4B"],
  ["Mazita binti Ayub", "DEG 4A"],
  ["Mimi Suhana binti Abd Aziz", "DET 4E"],
  ["Mohamad Izwan bin Ayob", "DEG 4B"],
  ["Mohamad Zamri bin Muhamad", "DET 4D"],
  ["Ts. Mohd Azirudin bin Sahhudin", "DEG 4B"],
  ["Mohd Farizul Irni bin Ismail", "DET 4C"],
  ["Mohd Izhar bin Ahmad", "DET 4A"],
  ["Hj Mohd Jahidi bin Rosdi", "DET 4D"],
  ["Mohd Johari @ Esa bin Ibrahim", "DET 4A"],
  ["Mohd Khairul Nizam bin Abdul Talib", "DET 4C"],
  ["Mohd Nizam bin Samad", "DET 4F"],
  ["Mohd Noralimi bin Mohd Ali", "DET 4E"],
  ["Ts. Mohd Norhazree bin Easa", "DEG 4B"],
  ["Mohd Shah Rizan Nizam bin Abd Manap", "DET 4E"],
  ["Hj Mohd Zaini bin Kemon", "DET 4C"],
  ["Noor Asilah binti Yaacob", "DEG 4A"],
  ["Noor Hashima binti Harun", "DET 4D"],
  ["Nor Salasiah binti Mat Rashid", "DEQ 4B"],
  ["Noraminahanim binti Abd Maulud", "DET 4F"],
  ["Noraziah binti Abu Bakar", "DEQ 4B"],
  ["Ts. Noremy binti Che Azemi", "DTK 4A"],
  ["Norlie Yuzzana binti Ibrahim", "DET 4C"],
  ["Norulazmawati binti Ismail", "DEQ 4C"],
  ["Dr. Nur Aqilah binti Mohamad Amin", "DET 4B"],
  ["Nur Farahdiba binti Zulkefle", "DEP 4A; DET 4A"],
  ["Nur Hidayah binti Moktar", "DEQ 4B"],
  ["Nur Suhana binti Suhadi", "DEP 4A"],
  ["Nur Syamimi binti Rusli", "DEQ 4A"],
  ["Nurfarhanah binti Omar", "DEQ 4D"],
  ["Nurizan binti Tahir", "DEQ 4B"],
  ["Nursheda binti Zainudin", "DET 4E"],
  ["Nurul Huda binti Jamil", "DEG 4A"],
  ["Nurul Nisa binti Mohd Nasir", "DTK 4B"],
  ["Nurulazila binti Abu Talip @ Yusof", "DEQ 4C"],
  ["Ts. Ong Seng Keong", "DET 4A"],
  ["Razimah binti Abdul Rahim", "DEQ 4A"],
  ["Rohaila binti Mohd Radi", "DET 4B"],
  ["Rozaini binti Rahi", "DEQ 4A"],
  ["Rus Nani binti Habibi", "DEQ 4D"],
  ["Safira binti Din", "DEG 4A"],
  ["Ts. Siti Zalina binti Mokhtar", "DTK 4A"],
  ["Hjh Suhaida binti Abdul Halim", "DTK 4B"],
  ["Suziyana binti Yaacob", "DET 4D"],
  ["Thiruchelve a/p Ramasamy", "DET 4C"],
  ["Yuzrina binti Md Yunus", "DET 4E"],
  ["Ts. Dr. Zamri bin Zakaria", "DEQ 4C"],
  ["Ts. Zulkurnain bin Hassan", "DEQ 4B"],
  ["Zuraidi bin Md Tahir", "DET 4B"]
];
var DEFAULT_SUP = DEFAULT_SUP_ROWS.map(function (r) { return r[0]; });
function supRows_() {                                    // [[nama, kelas], ...] daripada tab Penyelia (jika kosong guna DEFAULT_SUP_ROWS)
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Penyelia');
  if (!sh || sh.getLastRow() < 2) return DEFAULT_SUP_ROWS.slice();
  var lc = Math.max(1, Math.min(2, sh.getLastColumn()));
  return sh.getRange(2, 1, sh.getLastRow() - 1, lc).getValues().map(function (r) { return [squash_(r[0]), squash_(r[1])]; }).filter(function (r) { return r[0]; });
}
function supList_() { return supRows_().map(function (r) { return r[0]; }); }
function kelasOf_(name) {                                // kelas penyelia; kosong jika tiada atau lebih daripada satu kelas
  var k = toks_(name).join(' '); if (!k) return '';
  var hit = supRows_().filter(function (r) { return toks_(r[0]).join(' ') === k; });
  if (hit.length !== 1) return '';
  return hit[0][1].indexOf(';') >= 0 ? '' : hit[0][1];
}
function canonSup_(name) {                               // padankan nama taip pelajar kepada nama rasmi
  var raw = squash_(name); if (!raw) return '';
  var t = toks_(raw), list = supList_();
  if (!t.length || !list.length) return raw.toUpperCase();
  var key = t.join(' '), hit = [];
  list.forEach(function (m) { if (toks_(m).join(' ') === key) hit.push(m); });
  if (!hit.length) list.forEach(function (m) {            // semua perkataan terkandung (cth "Aminah" dalam "Aminah Ali")
    var mt = toks_(m);
    var sub = t.every(function (w) { return mt.indexOf(w) >= 0; }) || mt.every(function (w) { return t.indexOf(w) >= 0; });
    if (sub) hit.push(m);
  });
  return hit.length === 1 ? hit[0].toUpperCase() : raw.toUpperCase();
}

/* ---------------- terima data ---------------- */
function sheetName_(d) {
  if (d.type === 'post') return 'Post';
  if (d.type === 'group') return 'Kumpulan';
  if (d.type === 'ice') return 'IceBreaking';
  if (d.type === 'phase') return 'Fasa-' + String(d.phase || 'x').replace(/[^\w-]/g, '').slice(0, 20);
  return 'Pre';
}

function clean_(d) {                                   // buang kunci pelik, panjang berlebihan, formula, gambar base64
  var o = {}, n = 0;
  Object.keys(d).forEach(function (k) {
    if (n >= MAX_KEYS || !/^[A-Za-z0-9_\-]{1,40}$/.test(k)) return;
    var v = d[k];
    if (v === null || typeof v === 'object') return;
    if (typeof v === 'string') {
      if (/^data:/i.test(v)) v = '[gambar tidak disimpan]';
      if (v.length > MAX_LEN) v = v.slice(0, MAX_LEN) + '…';
      if (/^[=+\-@]/.test(v) && isNaN(v)) v = "'" + v;
    }
    o[k] = v; n++;
  });
  return o;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var d = clean_(JSON.parse(e.postData.contents));
    if (!d.sid) return out({ok: false, error: 'sid kosong'});
    d.sid = String(d.sid);
    if (d.type === 'pre' || d.type === 'post') { d.sup_key = canonSup_(d.A2); d.kelas = kelasOf_(d.sup_key); }
    if (d.group_name !== undefined || d.supervisor !== undefined) {
      d.supervisor = canonSup_(d.supervisor);
      d.group_name = squash_(d.group_name);
      d.gkey = (d.supervisor + ' · ' + d.group_name).replace(/ · $/, '');
      d.kelas = kelasOf_(d.supervisor);
      if (d.type === 'phase') d.sid = d.gkey.toUpperCase() + '|' + d.phase;   // satu baris setiap penyelia + kumpulan + fasa
    }
    if ((d.type === 'group' || d.type === 'phase' || d.type === 'ice') && SAMPLE.test(d.group_name || '')) return out({ok: false, error: 'projek contoh'});
    var changed = d.changed_keys === undefined ? null : String(d.changed_keys).split(',').filter(String);   // medan yang diubah pada peranti ini
    var fillBlank = !!d.fill_blank;                      // butang Hantar: isi juga sel yang kosong
    delete d.changed_keys; delete d.fill_blank;
    var name = sheetName_(d);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);

    Object.keys(d).forEach(function (k) { if (NUMERIC.test(k) && d[k] !== '' && !isNaN(d[k])) d[k] = Number(d[k]); });
    if (d.type === 'pre' || d.type === 'post') {
      var score = 0;
      for (var k in KEY) if (String(d[k]).toUpperCase() === KEY[k]) score++;
      d.C_score = score;
    }
    d.server_ts = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss');

    var lastCol = sh.getLastColumn();
    var headers = lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0] : [];
    Object.keys(d).forEach(function (key) { if (headers.indexOf(key) < 0) headers.push(key); });
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    if (sh.getFrozenRows() < 1) sh.setFrozenRows(1);
    var rowVals = headers.map(function (h) { return d[h] === undefined ? '' : d[h]; });

    var sidCol = headers.indexOf('sid') + 1, found = null;
    if (sidCol > 0 && sh.getLastRow() > 1) {
      found = sh.getRange(2, sidCol, sh.getLastRow() - 1, 1).createTextFinder(d.sid).matchEntireCell(true).findNext();
    }
    var res;
    if (found) {
      if (d.type === 'phase') {                          // gabung: jangan padam jawapan ahli lain dalam kumpulan yang sama
        mergePhase_(sh, found.getRow(), headers, d, changed, fillBlank);
        res = {ok: true, updated: true};
      } else if (d.type === 'group' || d.type === 'ice') {   // hantar semula: kemas kini baris yang sama
        sh.getRange(found.getRow(), 1, 1, headers.length).setValues([rowVals]);
        res = {ok: true, updated: true};
      } else {
        return out({ok: true, duplicate: true});                            // pre/post: elak data berganda
      }
    } else {
      sh.appendRow(rowVals);
      res = {ok: true, score: d.C_score};
    }
    try { if (!ss.getSheetByName('Ringkasan')) buildRingkasan(); } catch (x) {}
    return out(res);
  } catch (err) {
    return out({ok: false, error: String(err)});
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* Kemas kini sel yang berubah sahaja. Sel lain dalam baris kumpulan itu kekal. */
var META = {sid: 1, type: 1, phase: 1, gkey: 1, supervisor: 1, group_name: 1, group_code: 1, kelas: 1, lang: 1, client_ts: 1, server_ts: 1};
function mergePhase_(sh, row, headers, d, changed, fillBlank) {
  var old = sh.getRange(row, 1, 1, headers.length).getValues()[0];
  headers.forEach(function (h, i) {
    if (!h) return;
    var v = d[h] === undefined ? '' : d[h], write;
    if (META[h] || !changed) write = v !== '';            // laman versi lama: tulis yang berisi sahaja
    else write = changed.indexOf(h) >= 0 || (fillBlank && v !== '' && String(old[i]) === '');
    if (write && v !== old[i]) sh.getRange(row, i + 1, 1, 1).setValues([[v]]);
  });
}

/* ---------------- baca data (live.html, JSONP) ---------------- */
var PUBLIC = /^(A[4-9]|B[1-6]|C[1-5]|C_score|D1|D6|E[1-8])$/;   // medan tanpa nama yang digunakan oleh live.html
function anon_(rows) {
  return rows.map(function (r) { var o = {}; Object.keys(r).forEach(function (k) { if (PUBLIC.test(k)) o[k] = r[k]; }); return o; });
}
function rows_(name) {                                 // baris tab sebagai senarai objek (maks MAX_GET_ROWS terkini)
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  var lc = sh.getLastColumn(), lr = sh.getLastRow();
  var start = Math.max(2, lr - MAX_GET_ROWS + 1);
  var head = sh.getRange(1, 1, 1, lc).getValues()[0];
  var vals = sh.getRange(start, 1, lr - start + 1, lc).getValues();
  return vals.map(function (r) {
    var o = {};
    head.forEach(function (h, i) { if (h !== '') o[h] = (r[i] instanceof Date) ? Utilities.formatDate(r[i], TZ, 'yyyy-MM-dd HH:mm:ss') : r[i]; });
    return o;
  });
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'sup') {                              // senarai penyelia untuk autolengkap (awam, nama sahaja)
    var sl = {ok: true, list: supList_(), rows: supRows_()};
    if (p.callback && /^[\w.$]+$/.test(p.callback)) return ContentService.createTextOutput(p.callback + '(' + JSON.stringify(sl) + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
    return out(sl);
  }
  var vk = PropertiesService.getScriptProperties().getProperty('VIEW_KEY');
  if (p.action === 'ping' || (!p.callback && !p.action)) return out({ok: true, app: 'DT Studio', version: 3});
  var data = (vk && p.key !== vk) ? {ok: false, error: 'kunci salah'} : {ok: true, pre: anon_(rows_('Pre')), post: anon_(rows_('Post'))};
  if (p.callback && /^[\w.$]+$/.test(p.callback)) {
    return ContentService.createTextOutput(p.callback + '(' + JSON.stringify(data) + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return out(data);
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------------- sediakan + menu ---------------- */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ['Kumpulan', 'IceBreaking', 'Pre', 'Post'].concat(PHASES.map(function (p) { return 'Fasa-' + p; })).forEach(function (n) {
    if (!ss.getSheetByName(n)) ss.insertSheet(n);
  });
  var ps = ss.getSheetByName('Penyelia');
  if (!ps || ps.getRange(1, 2).getValue() !== 'Kelas') resetPenyelia();   // tab baharu atau format lama: isi 72 penyelia + kelas
  if (!ss.getSheetByName('Pelajar')) {
    var pj = ss.insertSheet('Pelajar');
    pj.getRange(1, 1, 1, 4).setValues([['Kelas', 'Penyelia', 'Nama pelajar', 'Catatan']]).setFontWeight('bold').setBackground('#d4f53c');
    pj.setFrozenRows(1);
  }
  ScriptApp.getProjectTriggers().forEach(function (tr) { if (tr.getHandlerFunction() === 'buildPantau') ScriptApp.deleteTrigger(tr); });
  ScriptApp.newTrigger('buildPantau').timeBased().everyMinutes(1).create();   // Pantau dikemas kini setiap minit
  buildPantau();
  buildLaporan();
  buildRingkasan();
  SpreadsheetApp.getUi().alert('Siap. Seterusnya: Deploy > New deployment > Web app (Execute as: Me, Access: Anyone), salin URL /exec ke config.js.');
}

function resetPenyelia() {                              // tulis semula tab Penyelia daripada memo (nama + kelas)
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ps = ss.getSheetByName('Penyelia') || ss.insertSheet('Penyelia', 0);
  ps.clear();
  ps.getRange(1, 1, 1, 2).setValues([['Nama penyelia', 'Kelas']]).setFontWeight('bold').setBackground('#d4f53c');
  ps.getRange(2, 1, DEFAULT_SUP_ROWS.length, 2).setValues(DEFAULT_SUP_ROWS);
  ps.setColumnWidth(1, 380); ps.setColumnWidth(2, 160); ps.setFrozenRows(1);
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('DT Studio')
    .addItem('Sediakan semua tab', 'setup')
    .addItem('Kemas kini tab Pantau', 'buildPantau')
    .addItem('Semak pelajar (siapa belum didaftar)', 'buildSemak')
    .addItem('Tulis semula senarai penyelia (ikut memo)', 'resetPenyelia')
    .addItem('Bina tab Laporan (cetak satu kumpulan)', 'buildLaporan')
    .addItem('Bina / bina semula tab Ringkasan', 'buildRingkasan')
    .addToUi();
}

/* ---------------- Pantau: kemajuan setiap kumpulan ---------------- */
function norm1_(s) { return String(s || '').trim().replace(/\s+/g, ' ').toUpperCase(); }

function buildPantau() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var G = {};                                                    // kunci = penyelia + kumpulan (huruf besar)
  function grp(r) {
    var key = norm1_(r.gkey || ((r.supervisor || '') + ' · ' + (r.group_name || '')));
    if (!norm1_(r.group_name)) return null;
    return G[key] || (G[key] = {key: r.gkey || key, sup: r.supervisor || '', kelas: r.kelas || '', name: r.group_name, project: '', phases: {}, last: ''});
  }
  rows_('Kumpulan').forEach(function (r) {
    var g = grp(r); if (!g) return;
    g.project = r.project || g.project; g.kelas = r.kelas || g.kelas;
  });
  PHASES.forEach(function (ph) {
    rows_('Fasa-' + ph).forEach(function (r) {
      var g = grp(r); if (!g) return;
      g.project = g.project || r.project || ''; g.kelas = g.kelas || r.kelas || '';
      var keys = ph === '6-Bentang' ? PITCH : REQ[ph], n = 0;
      keys.forEach(function (k) { if (String(r[k] === undefined ? '' : r[k]).trim() !== '') n++; });
      g.phases[ph] = n;
      if (String(r.server_ts || '') > g.last) g.last = String(r.server_ts);
    });
  });
  var list = Object.keys(G).map(function (k) { return G[k]; }).sort(function (a, b) {
    return (a.sup + '|' + a.name).localeCompare(b.sup + '|' + b.name);
  });
  var head = ['Kunci', 'Penyelia', 'Kelas', 'Kumpulan', 'Projek', 'F1 Empati /4', 'F2 Definisi /4', 'F3 Idea /2', 'F4 Prototaip /3', 'F5 Uji /5', 'Wajib /18', 'Bentang /5', 'Kemas kini terakhir'];
  var data = list.map(function (g) {
    var f = PHASES.map(function (ph) { return g.phases[ph] || 0; });
    return [g.key, g.sup, g.kelas, g.name, g.project, f[0], f[1], f[2], f[3], f[4], f[0] + f[1] + f[2] + f[3] + f[4], f[5], g.last];
  });
  var sh = ss.getSheetByName('Pantau') || ss.insertSheet('Pantau', 1);
  sh.clear();
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#d4f53c');
  if (data.length) sh.getRange(2, 1, data.length, head.length).setValues(data);
  sh.setFrozenRows(1);
  var maxes = [4, 4, 2, 3, 5, 18, 5];                             // lajur 6..12
  var rules = [];
  if (data.length) maxes.forEach(function (m, i) {
    var rg = sh.getRange(2, 6 + i, data.length, 1);
    rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(m).setBackground('#b7f0c0').setRanges([rg]).build());
    rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(1, m - 1).setBackground('#fff2b3').setRanges([rg]).build());
    rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberEqualTo(0).setBackground('#f6c9c9').setRanges([rg]).build());
  });
  sh.setConditionalFormatRules(rules);
  sh.setColumnWidth(1, 260); sh.setColumnWidth(2, 200); sh.setColumnWidth(3, 80); sh.setColumnWidth(4, 200); sh.setColumnWidth(5, 240); sh.setColumnWidth(13, 150);
  try { buildSemak(); } catch (x) {}
}


/* ---------------- Semak pelajar: siapa yang namanya belum ada dalam mana-mana kumpulan ---------------- */
var DROP = /^(BIN|BINTI|BTE|BT|B|A\/L|A\/P|AL|AP|@)$/;
function ntoks_(s) {
  return String(s || '').toUpperCase().replace(/[.,'’()\/@]/g, ' ').split(/\s+/).filter(function (w) { return w && !DROP.test(w); });
}
function buildSemak() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pj = ss.getSheetByName('Pelajar');
  if (!pj || pj.getLastRow() < 2) return;
  var stu = pj.getRange(2, 1, pj.getLastRow() - 1, 4).getValues().filter(function (r) { return squash_(r[2]); });
  var mem = [];                                          // ahli yang didaftar: {t: perkataan, g: kumpulan, s: penyelia}
  rows_('Kumpulan').forEach(function (r) {
    for (var i = 1; i <= 6; i++) {
      var tk = ntoks_(r['member' + i]);
      if (tk.length) mem.push({t: tk, g: r.group_name, s: toks_(r.supervisor).join(' ')});
    }
  });
  function same(a, b) { return a.length === b.length && a.every(function (w) { return b.indexOf(w) >= 0; }); }
  function sub(a, b) { return a.every(function (w) { return b.indexOf(w) >= 0; }); }
  var info = stu.map(function (r) { return {t: ntoks_(r[2]), s: toks_(r[1]).join(' ')}; });
  var data = stu.map(function (r, i) {
    var st = info[i], hit = null;
    mem.forEach(function (m) {
      if (hit) return;
      if (same(m.t, st.t)) { hit = m; return; }
      if (m.t.length >= 3 && sub(m.t, st.t)) {            // ditaip tidak penuh: padan jika hanya seorang pelajar penyelia sama sepadan
        var n = info.filter(function (x) { return x.s === st.s && sub(m.t, x.t); }).length;
        if (n === 1) hit = m;
      }
    });
    return [r[0], r[1], r[2], hit ? 'Sudah' : 'Belum', hit ? hit.g : '', r[3] || ''];
  });
  var sh = ss.getSheetByName('Semak Pelajar') || ss.insertSheet('Semak Pelajar');
  sh.clear();
  sh.getRange(1, 1, 1, 6).setValues([['Kelas', 'Penyelia', 'Nama pelajar', 'Status', 'Kumpulan', 'Catatan']]).setFontWeight('bold').setBackground('#d4f53c');
  if (data.length) sh.getRange(2, 1, data.length, 6).setValues(data);
  sh.getRange(1, 8, 3, 2).setValues([['Jumlah pelajar', data.length], ['Sudah didaftar', data.filter(function (r) { return r[3] === 'Sudah'; }).length], ['Belum', data.filter(function (r) { return r[3] === 'Belum'; }).length]]).setFontWeight('bold');
  sh.setFrozenRows(1);
  if (data.length) {
    var rg = sh.getRange(2, 4, data.length, 1);
    sh.setConditionalFormatRules([
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Sudah').setBackground('#b7f0c0').setRanges([rg]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Belum').setBackground('#f6c9c9').setRanges([rg]).build()]);
  }
  sh.setColumnWidth(1, 70); sh.setColumnWidth(2, 260); sh.setColumnWidth(3, 330); sh.setColumnWidth(4, 80); sh.setColumnWidth(5, 180); sh.setColumnWidth(6, 260); sh.setColumnWidth(8, 120);
}

/* ---------------- Laporan: lembaran cetak satu kumpulan ---------------- */
function lk_(sheet, header) {                          // satu lajur mengikut nama pengepala (baris 2-1000)
  return "INDEX('" + sheet + "'!$A$2:$ZZ$1000,0,MATCH(\"" + header + "\",'" + sheet + "'!$1:$1,0))";
}
function pick_(sheet, header) {                        // nilai bagi kumpulan yang dipilih (B3)
  return '=IFERROR(INDEX(' + lk_(sheet, header) + ',MATCH($B$3,' + lk_(sheet, 'gkey') + ',0))&"","")';
}

function buildLaporan() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ['Kumpulan', 'Pantau'].concat(PHASES.map(function (p) { return 'Fasa-' + p; })).forEach(function (n) { if (!ss.getSheetByName(n)) ss.insertSheet(n); });
  var sh = ss.getSheetByName('Laporan');
  var keep = sh ? sh.getRange('B3').getValue() : '';
  if (sh) { sh.clear(); } else { sh = ss.insertSheet('Laporan', 0); }
  var L = {user: 'Pengguna (siapa)', context: 'Konteks', quotes: 'Petikan sebenar pengguna', insight: 'Insight',
           ps_user: 'Pengguna', ps_need: 'Keperluan', ps_why: 'Kerana (insight)', hmw_pick: 'HMW dipilih',
           chosen: 'Idea terpilih', chosen_why: 'Sebab dipilih',
           assume: 'Andaian paling berisiko', proto_type: 'Jenis prototaip', proto_materials: 'Bahan',
           learn: 'Kami belajar', change: 'Satu pembaikan utama', pi_prob: 'Pitch: masalah', pi_sol: 'Pitch: penyelesaian', pi_imp: 'Pitch: impak',
           pitch_quote: '1. Petikan sebenar pengguna', pitch_need: '2. Keperluan: pengguna dan kenapa', pitch_idea: '3. Idea dan nama inovasi',
           pitch_demo: '4. Demo 30 saat', pitch_learn: '5. Apa dipelajari daripada ujian'};
  var rows = [], head = [];
  function add(a, b) { rows.push([a || '', b || '']); return rows.length; }
  add('DT Studio · Laporan Projek Kumpulan');
  add('Pilih penyelia · kumpulan pada sel B3. Cetak: Fail > Cetak > Muat ikut lebar, Potret.');
  add('Penyelia · Kumpulan (pilih)', '');
  add('Kelas', pick_('Kumpulan', 'kelas'));
  add('Projek', pick_('Kumpulan', 'project'));
  var members = '=TRIM(' + ['member1', 'member2', 'member3', 'member4', 'member5', 'member6'].map(function (h, i) {
    return 'IFERROR(INDEX(' + lk_('Kumpulan', h) + ',MATCH($B$3,' + lk_('Kumpulan', 'gkey') + ',0))&"","")&IF(IFERROR(INDEX(' + lk_('Kumpulan', h) + ',MATCH($B$3,' + lk_('Kumpulan', 'gkey') + ',0))&"","")="","",CHAR(10))';
  }).join('&') + ')';
  add('Ahli', members);
  add();
  var n = 0;
  PHASES.slice(0, 5).forEach(function (ph, i) {
    head.push(add('Fasa ' + ph.replace('-', ' ')));
    REQ[ph].forEach(function (k) { n++; add('W' + n + ' ' + L[k], pick_('Fasa-' + ph, k)); });
    add();
  });
  head.push(add('Fasa 6 Bentang (slaid pembentangan)'));
  PITCH.forEach(function (k) { add(L[k], pick_('Fasa-6-Bentang', k)); });
  sh.getRange(1, 1, rows.length, 2).setValues(rows);
  sh.getRange('B3').setValue(keep || '');
  var rule = SpreadsheetApp.newDataValidation().requireValueInRange(ss.getSheetByName('Pantau').getRange('A2:A300'), true).setAllowInvalid(true).build();
  sh.getRange('B3').setDataValidation(rule).setBackground('#fff2b3').setFontWeight('bold');
  sh.getRange('A1').setFontSize(16).setFontWeight('bold');
  sh.getRange('A2').setFontColor('#5b5b66');
  head.forEach(function (r) { sh.getRange(r, 1, 1, 2).setFontWeight('bold').setBackground('#d4f53c'); });
  sh.getRange(1, 1, rows.length, 2).setVerticalAlignment('top');
  sh.getRange(1, 2, rows.length, 1).setWrap(true);
  sh.getRange(1, 1, rows.length, 1).setWrap(true);
  sh.setColumnWidth(1, 230); sh.setColumnWidth(2, 520);
  try { sh.setHiddenGridlines(true); } catch (x) {}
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
  var preA = norm_('Pre', 'sup_key'), postA = norm_('Post', 'sup_key');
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
  sh.getRange(1, 1, data.length, width).setValues(data);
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
