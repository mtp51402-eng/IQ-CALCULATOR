/* Admin console, storage, Firebase RTDB (REST), admin number */
const LOCAL_KEY = 'iq_sq_fallback_records';
const PIN_KEY = 'iq_sq_admin_hash';
const DEFAULT_PIN = 'admin@1234';
const PIN_SALT = 'iq-sq-v1:';
let allRecords = [];
let selected = new Set();
let cloudToken = null, cloudExp = 0;

function escapeText(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
const $ = id => document.getElementById(id);
const cfg = window.IQCFG;
const cloudOn = () => !!cfg.DB_URL && navigator.onLine !== false;
const lsGet = () => { try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]'); } catch (e) { return []; } };
const lsSet = a => { try { localStorage.setItem(LOCAL_KEY, JSON.stringify(a)); } catch (e) {} };

/* ---------- admin number (SHA-256, stored only as a hash) ---------- */
async function hashPin(p) {
  const s = PIN_SALT + p;
  if (window.crypto && crypto.subtle) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
  }
  let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return 'x' + h.toString(16);
}
async function currentPinHash() {
  let h = null; try { h = localStorage.getItem(PIN_KEY); } catch (e) {}
  return h || hashPin(DEFAULT_PIN);
}
async function pinMatches(p) { return (await hashPin(p)) === (await currentPinHash()); }

let trigBusy = false;
async function checkStealthTrigger() {
  const el = $('personName'); const v = el.value;
  if (v.length < 4 || v.length > 64 || trigBusy) return;
  trigBusy = true;
  try {
    if (await pinMatches(v)) {
      el.value = '';
      $('userWorkspace').style.display = 'none';
      $('adminWorkspace').style.display = 'block';
      window.scrollTo(0, 0);
      fetchAdminRecords();
    }
  } finally { trigBusy = false; }
}
function closeAdminWorkspace() {
  $('adminWorkspace').style.display = 'none';
  $('userWorkspace').style.display = 'block';
  selected.clear();
}
function openPinDialog() {
  ['pinOld', 'pinNew', 'pinNew2'].forEach(i => $(i).value = '');
  $('pinMsg').textContent = ''; $('pinMsg').className = 'modal-msg';
  $('pinModal').style.display = 'flex'; $('pinOld').focus();
}
function closePinDialog() { $('pinModal').style.display = 'none'; }
async function savePin() {
  const m = $('pinMsg'); m.className = 'modal-msg';
  const o = $('pinOld').value, n = $('pinNew').value, n2 = $('pinNew2').value;
  if (!(await pinMatches(o))) { m.textContent = 'ഇപ്പോഴത്തെ അഡ്മിൻ നമ്പർ തെറ്റാണ്.'; return; }
  if (n.length < 6) { m.textContent = 'പുതിയ നമ്പറിന് കുറഞ്ഞത് 6 അക്ഷരം വേണം.'; return; }
  if (n !== n2) { m.textContent = 'രണ്ട് നമ്പറുകളും ഒരുപോലെയല്ല.'; return; }
  if (n === o) { m.textContent = 'പുതിയ നമ്പർ പഴയതിൽ നിന്ന് വ്യത്യസ്തമായിരിക്കണം.'; return; }
  try { localStorage.setItem(PIN_KEY, await hashPin(n)); } catch (e) { m.textContent = 'സേവ് ചെയ്യാൻ കഴിഞ്ഞില്ല.'; return; }
  m.className = 'modal-msg ok'; m.textContent = 'അഡ്മിൻ നമ്പർ മാറ്റി. ഇനി പുതിയ നമ്പർ ഉപയോഗിക്കുക.';
  setTimeout(closePinDialog, 1400);
}

/* ---------- Firebase Realtime Database (REST) ---------- */
function dbUrl(path, auth) {
  return `${cfg.DB_URL}/${cfg.ROOT}/${path}.json` + (auth && cloudToken ? `?auth=${encodeURIComponent(cloudToken)}` : '');
}
async function fetchT(url, opt, ms) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms || 8000);
  try { return await fetch(url, { ...(opt || {}), signal: c.signal }); } finally { clearTimeout(t); }
}
async function cloudPut(rec) {
  // keepalive: true -> ടാബ് അടച്ചാലും / ആപ്പ് മാറിയാലും ഉടൻ തുടങ്ങിയ അപ്‌ലോഡ് ബ്രൗസർ പശ്ചാത്തലത്തിൽ പൂർത്തിയാക്കും.
  const opts = {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...rec, synced: undefined }), keepalive: true
  };
  // ചെറിയ നെറ്റ്‌വർക്ക് തടസ്സങ്ങളെ അതിജീവിക്കാൻ മൂന്ന് തവണ വരെ ശ്രമിക്കും.
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetchT(dbUrl('records/' + encodeURIComponent(rec.id)), opts, 8000);
      if (r.ok) return true;
    } catch (e) { /* ശ്രമിച്ചുകൊണ്ടിരിക്കും */ }
    if (attempt < 3) await new Promise(res => setTimeout(res, 700 * attempt));
  }
  return false;
}
async function syncPending() {
  if (!cloudOn()) return;
  const list = lsGet(); let changed = false;
  for (const r of list) {
    if (r.synced) continue;
    try { if (await cloudPut(r)) { r.synced = true; changed = true; } } catch (e) { break; }
  }
  if (changed) lsSet(list);
}
async function persistSubmission(payload) {
  payload.id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  payload.createdAt = Date.now();
  payload.synced = false;
  const list = lsGet(); list.unshift(payload); lsSet(list);
  if (!cloudOn()) return;
  try {
    if (await cloudPut(payload)) {
      payload.synced = true; lsSet(lsGet().map(r => r.id === payload.id ? { ...r, synced: true } : r));
      syncPending();
    }
  } catch (e) { /* ഓഫ്‌ലൈൻ — പിന്നീട് syncPending() വഴി വീണ്ടും ശ്രമിക്കും */ }
}
window.addEventListener('online', syncPending);
// ആപ്പ് മിനിമൈസ് ചെയ്യുമ്പോഴും ടാബ് മാറുമ്പോഴും കൂടി ഒരു അവസാന ശ്രമം നടത്തും (keepalive ഉള്ളതിനാൽ ഇത് വിശ്വസനീയമാണ്)
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') syncPending(); });
window.addEventListener('pagehide', syncPending);
setTimeout(syncPending, 1500);
setTimeout(syncPending, 8000);

/* ---------- admin cloud sign-in (Firebase Auth REST) ---------- */
async function cloudSignIn() {
  const st = $('cloudState');
  if (!cfg.API_KEY || !cfg.ADMIN_EMAIL) { st.textContent = 'config.js ൽ API_KEY, ADMIN_EMAIL ചേർക്കണം.'; return; }
  try {
    st.textContent = 'സൈൻ ഇൻ ചെയ്യുന്നു...';
    const r = await fetchT(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(cfg.API_KEY)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: cfg.ADMIN_EMAIL, password: $('cloudPass').value, returnSecureToken: true })
    });
    const j = await r.json();
    if (!r.ok) { st.textContent = 'സൈൻ ഇൻ പരാജയപ്പെട്ടു: ' + ((j.error && j.error.message) || r.status); return; }
    cloudToken = j.idToken; cloudExp = Date.now() + (parseInt(j.expiresIn, 10) - 60) * 1000;
    $('cloudPass').value = '';
    fetchAdminRecords();
  } catch (e) { st.textContent = 'ക്ലൗഡിലേക്ക് എത്താൻ കഴിഞ്ഞില്ല.'; }
}
const cloudAuthed = () => cloudToken && Date.now() < cloudExp;

async function fetchAdminRecords() {
  const st = $('adminStatusLine');
  const box = $('cloudBox'), cs = $('cloudState');
  let recs = lsGet(); let note = 'ഈ ഉപകരണത്തിലെ റെക്കോർഡുകൾ';
  box.style.display = (cfg.API_KEY && cfg.ADMIN_EMAIL) ? 'flex' : 'none';
  if (cloudAuthed() && cloudOn()) {
    st.textContent = 'Firebase-ൽ നിന്ന് ഡാറ്റ ശേഖരിക്കുന്നു...';
    try {
      const r = await fetchT(dbUrl('records', true), undefined, 12000);
      if (!r.ok) throw new Error(r.status);
      const j = (await r.json()) || {};
      const map = new Map(recs.map(x => [x.id, x]));
      Object.keys(j).forEach(k => map.set(k, { ...(map.get(k) || {}), ...j[k], id: k, synced: true }));
      recs = Array.from(map.values()); note = 'ക്ലൗഡ് + ഈ ഉപകരണം';
      cs.textContent = '☁ ക്ലൗഡ് ബന്ധിപ്പിച്ചു';
    } catch (e) { note = 'ക്ലൗഡ് വായിക്കാൻ കഴിഞ്ഞില്ല (Rules/Sign-in പരിശോധിക്കുക) — ഈ ഉപകരണത്തിലെ റെക്കോർഡുകൾ'; }
  } else if (cfg.API_KEY) cs.textContent = 'എല്ലാ ഉപകരണങ്ങളിലെയും റെക്കോർഡ് കാണാൻ Cloud Sign-in ചെയ്യുക.';
  allRecords = recs.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  st.textContent = `ആകെ റെക്കോർഡുകൾ: ${allRecords.length} • ${note}`;
  renderRecordsTable();
}
function filteredRecords() {
  const term = ($('searchInput').value || '').toLowerCase().trim();
  return allRecords.filter(r => (r.name || '').toLowerCase().includes(term));
}
function renderRecordsTable() {
  const tb = $('recordsTableBody'); const f = filteredRecords();
  if (!f.length) { tb.innerHTML = '<tr><td colspan="9">റെക്കോർഡുകൾ ഒന്നും ലഭ്യമല്ല.</td></tr>'; updatePdfBtn(); return; }
  tb.innerHTML = f.map((r, i) => `<tr>
    <td><input type="checkbox" ${selected.has(r.id) ? 'checked' : ''} onchange="toggleSel('${escapeText(r.id)}',this.checked)"></td>
    <td>${i + 1}</td>
    <td><strong>${escapeText(r.name)}</strong>${r.synced === false ? '<span class="pend">⏳ sync</span>' : ''}</td>
    <td>${escapeText(r.ageLabel)}</td>
    <td><strong>${escapeText(r.score)}</strong></td>
    <td>${escapeText(r.tier)}</td>
    <td>${escapeText(r.methodName)}</td>
    <td>${escapeText(r.submittedAt || '')}</td>
    <td><button type="button" class="btn-sm btn-red" onclick="removeRecord('${escapeText(r.id)}')">Delete</button></td>
  </tr>`).join('');
  $('selAll').checked = f.every(r => selected.has(r.id));
  updatePdfBtn();
}
function toggleSel(id, on) { on ? selected.add(id) : selected.delete(id); $('selAll').checked = filteredRecords().every(r => selected.has(r.id)); updatePdfBtn(); }
function toggleSelectAll(on) { filteredRecords().forEach(r => on ? selected.add(r.id) : selected.delete(r.id)); renderRecordsTable(); }
function updatePdfBtn() {
  const n = filteredRecords().filter(r => selected.has(r.id)).length;
  $('pdfBtn').textContent = n ? `⬇ PDF (തിരഞ്ഞെടുത്ത ${n})` : `⬇ PDF (എല്ലാം ${filteredRecords().length})`;
}
async function removeRecord(id) {
  if (!confirm('ഈ റെക്കോർഡ് സ്ഥിരമായി ഡിലീറ്റ് ചെയ്യണോ?')) return;
  lsSet(lsGet().filter(r => r.id !== id));
  if (cloudAuthed() && cloudOn()) {
    try { await fetchT(dbUrl('records/' + encodeURIComponent(id), true), { method: 'DELETE' }); }
    catch (e) { alert('ക്ലൗഡിൽ നിന്ന് ഡിലീറ്റ് ചെയ്യാൻ കഴിഞ്ഞില്ല.'); }
  }
  selected.delete(id);
  allRecords = allRecords.filter(r => r.id !== id);
  renderRecordsTable();
}
