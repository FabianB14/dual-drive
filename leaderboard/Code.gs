/**
 * Dual Drive class board backend.
 * Paste this into Extensions > Apps Script on a Google Sheet, then deploy it as a web app
 * (Execute as: Me, Who has access: Anyone). See leaderboard/SETUP.md.
 *
 * GET  -> { ok: true, players: [...] }
 * POST -> body is JSON { id, name, round, cost, rt1, rt2, lane }; adds or updates that player's row.
 *
 * To reset the board, delete the score rows in the "Scores" tab (keep the header row).
 */

const SHEET_NAME = 'Scores';
const HEADERS = ['id', 'name', 'round', 'cost', 'rt1', 'rt2', 'lane', 'updated'];
const MAX_ROUND = 5;

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clampInt_(v, lo, hi) {
  const n = Math.round(Number(v));
  if (!isFinite(n)) return null;
  return Math.min(hi, Math.max(lo, n));
}

// Keeps names plain text so the sheet never treats them as formulas.
function cleanName_(v) {
  let name = String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 20);
  if (!name) name = 'Player';
  if (/^[=+\-@]/.test(name)) name = "'" + name;
  return name;
}

function doGet() {
  const sh = getSheet_();
  const values = sh.getDataRange().getValues();
  const players = values.slice(1)
    .filter(function (r) { return r[0]; })
    .map(function (r) {
      return {
        id: String(r[0]),
        name: String(r[1]).replace(/^'/, ''),
        round: Number(r[2]),
        cost: Number(r[3]),
        rt1: Number(r[4]),
        rt2: Number(r[5]),
        lane: Number(r[6])
      };
    });
  return json_({ ok: true, players: players });
}

function doPost(e) {
  let d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'Body must be JSON.' });
  }

  const id = String(d.id || '');
  if (!/^[A-Za-z0-9-]{8,40}$/.test(id)) return json_({ ok: false, error: 'Bad id.' });

  const row = [
    id,
    cleanName_(d.name),
    clampInt_(d.round, 2, MAX_ROUND),
    clampInt_(d.cost, -100, 1000),
    clampInt_(d.rt1, 0, 5000),
    clampInt_(d.rt2, 0, 5000),
    clampInt_(d.lane, 0, 100),
    new Date()
  ];
  if (row.slice(2, 7).some(function (v) { return v === null; })) {
    return json_({ ok: false, error: 'Bad score values.' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = getSheet_();
    const last = sh.getLastRow();
    let target = 0;
    if (last > 1) {
      const ids = sh.getRange(2, 1, last - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === id) { target = i + 2; break; }
      }
    }
    if (target) {
      sh.getRange(target, 1, 1, row.length).setValues([row]);
    } else {
      sh.getRange(last + 1, 1, 1, row.length).setValues([row]);
    }
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}
