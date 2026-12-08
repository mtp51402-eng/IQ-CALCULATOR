/* One-file PDF of all selected (or all listed) records.
   Pages are drawn on canvas (so Malayalam is shaped correctly by the browser)
   and packed into a PDF as JPEG images - no external library, works offline. */
const PW = 1240, PH = 1754, PER_PAGE = 7;
const FONT = '"Noto Sans Malayalam","Plus Jakarta Sans","Segoe UI",Roboto,sans-serif';

function tierColor(score) {
  return score >= 130 ? '#047857' : score >= 120 ? '#0d9488' : score >= 110 ? '#0891b2' : score >= 90 ? '#4f46e5' : score >= 80 ? '#d97706' : score >= 70 ? '#ea580c' : '#e11d48';
}
function fit(ctx, text, maxW) {
  text = String(text == null ? '' : text);
  if (ctx.measureText(text).width <= maxW) return text;
  while (text.length > 1 && ctx.measureText(text + '…').width > maxW) text = text.slice(0, -1);
  return text + '…';
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }

function drawPage(recs, pageNo, pages, total, firstIndex) {
  const c = document.createElement('canvas'); c.width = PW; c.height = PH;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, PW, PH);
  // header
  const grad = g.createLinearGradient(0, 0, PW, 0); grad.addColorStop(0, '#3730a3'); grad.addColorStop(1, '#7c3aed');
  g.fillStyle = grad; g.fillRect(0, 0, PW, 190);
  g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
  g.font = `800 46px ${FONT}`; g.fillText('IQ & Social Quotient Assessment', 70, 86);
  g.font = `500 26px ${FONT}`; g.fillStyle = '#e0e7ff';
  g.fillText('Assessment Records Report • അസസ്മെന്റ് റെക്കോർഡുകൾ', 70, 132);
  g.font = `500 22px ${FONT}`; g.fillText(`Generated: ${new Date().toLocaleString('en-IN')}  •  Records: ${total}`, 70, 168);

  const top = 230, cardH = 200, gap = 14;
  recs.forEach((r, i) => {
    const y = top + i * (cardH + gap), x = 60, w = PW - 120;
    const col = tierColor(+r.score);
    g.fillStyle = '#f8fafc'; rr(g, x, y, w, cardH, 18); g.fill();
    g.strokeStyle = '#e2e8f0'; g.lineWidth = 2; rr(g, x, y, w, cardH, 18); g.stroke();
    g.fillStyle = col; rr(g, x, y, 14, cardH, 7); g.fill();
    // index
    g.fillStyle = '#94a3b8'; g.font = `700 22px ${FONT}`; g.fillText('#' + (firstIndex + i + 1), x + 38, y + 44);
    // name
    g.fillStyle = '#0f172a'; g.font = `700 32px ${FONT}`; g.fillText(fit(g, r.name, 560), x + 110, y + 48);
    g.fillStyle = '#475569'; g.font = `500 22px ${FONT}`;
    g.fillText(fit(g, 'പ്രായം: ' + (r.ageLabel || '-') + (r.dob ? '   •   DOB: ' + r.dob : ''), 540), x + 38, y + 88);
    g.fillText(fit(g, 'തീയതി: ' + (r.submittedAt || '-'), 640), x + 38, y + 122);
    g.fillStyle = '#64748b'; g.font = `500 19px ${FONT}`;
    g.fillText(fit(g, r.methodName || '', 640), x + 38, y + 160);
    // score
    g.textAlign = 'right'; g.fillStyle = col; g.font = `800 78px ${FONT}`; g.fillText(String(r.score), x + w - 40, y + 88);
    g.font = `600 19px ${FONT}`; g.fillText(fit(g, r.tier || '', 500), x + w - 40, y + 124); g.textAlign = 'left';
    // scale
    const sx = x + w - 420, sy = y + 160, sw = 380;
    const sg = g.createLinearGradient(sx, 0, sx + sw, 0);
    sg.addColorStop(0, '#e11d48'); sg.addColorStop(.35, '#f59e0b'); sg.addColorStop(.6, '#4f46e5'); sg.addColorStop(1, '#047857');
    g.fillStyle = sg; rr(g, sx, sy, sw, 10, 5); g.fill();
    const p = Math.max(0, Math.min(1, ((+r.score) - 55) / 90));
    g.fillStyle = '#0f172a'; g.beginPath(); g.arc(sx + p * sw, sy + 5, 11, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
  });
  // footer
  g.fillStyle = '#94a3b8'; g.font = `500 20px ${FONT}`; g.textAlign = 'center';
  g.fillText(`Page ${pageNo} of ${pages}  •  Confidential — for professional use only`, PW / 2, PH - 40);
  g.textAlign = 'left';
  return c;
}

function canvasToJpeg(c) {
  return new Promise(res => c.toBlob(b => b.arrayBuffer().then(a => res(new Uint8Array(a))), 'image/jpeg', 0.92));
}
function buildPdf(jpegs) {
  const enc = new TextEncoder(); const parts = []; const offs = []; let len = 0;
  const push = d => { const u = typeof d === 'string' ? enc.encode(d) : d; parts.push(u); len += u.length; };
  const obj = (n, d) => { offs[n] = len; push(`${n} 0 obj\n`); push(d); push('\nendobj\n'); };
  const n = jpegs.length;
  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  const kids = jpegs.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  obj(2, `<< /Type /Pages /Kids [${kids}] /Count ${n} >>`);
  jpegs.forEach((j, i) => {
    const pg = 3 + i * 3, im = pg + 1, ct = pg + 2;
    obj(pg, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${ct} 0 R >>`);
    offs[im] = len; push(`${im} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${PW} /Height ${PH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.length} >>\nstream\n`);
    push(j); push('\nendstream\nendobj\n');
    const s = 'q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
    obj(ct, `<< /Length ${s.length} >>\nstream\n${s}\nendstream`);
  });
  const xref = len; const total = 3 + n * 3;
  let x = `xref\n0 ${total}\n0000000000 65535 f \n`;
  for (let i = 1; i < total; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
  push(x); push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  const out = new Uint8Array(len); let p = 0; parts.forEach(u => { out.set(u, p); p += u.length; });
  return new Blob([out], { type: 'application/pdf' });
}

async function downloadRecordsPdf() {
  const f = filteredRecords();
  const sel = f.filter(r => selected.has(r.id));
  const list = sel.length ? sel : f;
  if (!list.length) { alert('PDF ആക്കാൻ റെക്കോർഡുകൾ ഒന്നുമില്ല.'); return; }
  const btn = $('pdfBtn'); const old = btn.textContent; btn.disabled = true; btn.textContent = 'PDF തയ്യാറാക്കുന്നു...';
  try {
    try { await Promise.all([document.fonts.load(`700 30px "Noto Sans Malayalam"`), document.fonts.load(`800 30px "Plus Jakarta Sans"`)]); } catch (e) {}
    const pages = Math.ceil(list.length / PER_PAGE); const jp = [];
    for (let i = 0; i < pages; i++) {
      const chunk = list.slice(i * PER_PAGE, (i + 1) * PER_PAGE);
      jp.push(await canvasToJpeg(drawPage(chunk, i + 1, pages, list.length, i * PER_PAGE)));
      btn.textContent = `PDF ${i + 1}/${pages}`;
      await new Promise(r => setTimeout(r));
    }
    const blob = buildPdf(jp);
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `IQ-SQ-records-${new Date().toISOString().slice(0, 10)}.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } catch (e) { console.error(e); alert('PDF ഉണ്ടാക്കാൻ കഴിഞ്ഞില്ല.'); }
  btn.disabled = false; btn.textContent = old; updatePdfBtn();
}
