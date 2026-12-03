// Rudraksh Stamp Register - Google Drive sync (Google Apps Script)
// Keeps ONE file (Rudraksh_Backup.json) in your Drive and shares the data between all phones.
const SECRET = 'Rudraksh@2026';            // must be same as DRIVE_KEY in the app (www/index.html)
const FILE_NAME = 'Rudraksh_Backup.json';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const req = JSON.parse(e.postData.contents);
    if (req.key !== SECRET) return out({ ok: false, error: 'Wrong key' });
    const since = Number(req.since) || 0;
    const file = getFile();
    const db = readDb(file);
    const map = db.map, sent = {};
    let changed = false;

    // deletions coming from the phone
    const del = req.deleted || {};
    Object.keys(del).forEach(function (id) {
      const ts = Number(del[id]) || 0, cur = db.deleted[id];
      if (!cur || ts > cur.ts) { db.deleted[id] = { ts: ts, v: ++db.ver }; changed = true; }
      if (map[id] && (map[id].updatedAt || 0) <= ts) { delete map[id]; changed = true; }
      sent[id] = 1;
    });
    // new / changed records coming from the phone (newest updatedAt wins)
    (req.records || []).forEach(function (r) {
      const d = db.deleted[r.id];
      if (d && (r.updatedAt || 0) <= d.ts) return;
      const cur = map[r.id];
      if (!cur || (r.updatedAt || 0) > (cur.updatedAt || 0)) {
        r._v = ++db.ver; map[r.id] = r; sent[r.id] = 1; changed = true;
      }
    });
    if (changed) writeDb(file, db);

    // what this phone does not have yet
    const outRecs = [], outDel = {};
    Object.keys(map).forEach(function (id) { if (!sent[id] && (map[id]._v || 0) > since) outRecs.push(map[id]); });
    Object.keys(db.deleted).forEach(function (id) { if (!sent[id] && db.deleted[id].v > since) outDel[id] = db.deleted[id].ts; });
    return out({ ok: true, ver: db.ver, records: outRecs, deleted: outDel });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// ?key=..&action=ver  -> cheap check: has anything changed?
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'ver') {
    if (p.key !== SECRET) return out({ ok: false, error: 'Wrong key' });
    return out({ ok: true, ver: Number(PropertiesService.getScriptProperties().getProperty('VER')) || 0 });
  }
  return out({ ok: true, info: 'Rudraksh sync is running' });
}

function getFile() {
  const props = PropertiesService.getScriptProperties();
  let file = null;
  const id = props.getProperty('FILE_ID');
  if (id) { try { file = DriveApp.getFileById(id); if (file.isTrashed()) file = null; } catch (err) { file = null; } }
  if (!file) { const it = DriveApp.getFilesByName(FILE_NAME); if (it.hasNext()) file = it.next(); }
  if (!file) file = DriveApp.createFile(FILE_NAME, JSON.stringify({ app: 'RudrakshStampRegister', version: 2, ver: 0, records: [], deleted: {} }), 'application/json');
  props.setProperty('FILE_ID', file.getId());
  return file;
}
function readDb(file) {
  let j = {};
  try { j = JSON.parse(file.getBlob().getDataAsString()) || {}; } catch (err) { j = {}; }
  const map = {};
  (j.records || []).forEach(function (r) { map[r.id] = r; });
  return { ver: Number(j.ver) || 0, map: map, deleted: j.deleted || {} };
}
function writeDb(file, db) {
  const recs = Object.keys(db.map).map(function (id) { return db.map[id]; });
  file.setContent(JSON.stringify({ app: 'RudrakshStampRegister', version: 2, exportedAt: new Date().toISOString(), count: recs.length, ver: db.ver, records: recs, deleted: db.deleted }));
  PropertiesService.getScriptProperties().setProperty('VER', String(db.ver));
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// Run this once from the editor (Run button) to give Drive permission
function authorize() { DriveApp.getRootFolder(); }
