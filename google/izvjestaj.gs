// Google Apps Script за табелу „Knjigovodstvo – izvještaj“.
// Први лист: извјештај ученика. Лист „Analitika“: анонимна статистика осталих корисника.
var ZAGLAVLJE = ['Datum i vrijeme','Vrsta','Razred','Zadatak','Režim','Rezultat %','Napomena','Minuta danas','Uređaj'];
function list(ss, ime) {
  var sh = ime ? (ss.getSheetByName(ime) || ss.insertSheet(ime)) : ss.getSheets()[0];
  if (sh.getLastRow() === 0) { sh.appendRow(ZAGLAVLJE); sh.setFrozenRows(1); }
  return sh;
}
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var d = JSON.parse(e.postData.contents);
    (d.rows || []).forEach(function (r) {
      var sh = list(ss, r.kanal === 'analitika' ? 'Analitika' : null);
      sh.appendRow([new Date(r.ts), r.vrsta || '', r.razred || '', r.zadatak || '', r.rezim || '',
        r.pct === undefined ? '' : r.pct, r.napomena || '', r.min === undefined ? '' : r.min, r.uredjaj || '']);
    });
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}
function doGet() { return ContentService.createTextOutput('Knjigovodstvo izvještaj radi.'); }
