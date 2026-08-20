
const $ = id => document.getElementById(id);
const preview = $("signaturePreview");
const toast = $("toast");
const status = $("hostingStatus");
const W = 980;
const widths = [493, 74, 96, 93, 79, 145];

function abs(file) { return new URL(file, window.location.href).href; }

function cell(file, width, href="", alt="") {
  const img = `<img src="${abs(file)}" width="${width}" alt="${alt}" style="display:block;width:${width}px;height:auto;border:0;outline:none;text-decoration:none;">`;
  if (href) {
    return `<td width="${width}" style="width:${width}px;padding:0;margin:0;font-size:0;line-height:0;"><a href="${href}" target="_blank" style="display:block;text-decoration:none;border:0;">${img}</a></td>`;
  }
  return `<td width="${width}" style="width:${width}px;padding:0;margin:0;font-size:0;line-height:0;">${img}</td>`;
}

function build(animated=true) {
  const top = animated ? "top-logo-shine.gif" : "top-static.png";
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="${W}" style="width:100%;max-width:${W}px;border-collapse:collapse;border-spacing:0;margin:0;padding:0;">
    <tr><td width="${W}" style="padding:0;margin:0;font-size:0;line-height:0;">
      <img src="${abs(top)}" width="${W}" alt="Joel Ciani - DEM Supermercati" style="display:block;width:100%;max-width:${W}px;height:auto;border:0;outline:none;text-decoration:none;">
    </td></tr>
    <tr><td style="padding:0;margin:0;font-size:0;line-height:0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="${W}" style="width:${W}px;border-collapse:collapse;border-spacing:0;margin:0;padding:0;"><tr>
        ${cell("contact-left.png", widths[0])}
        ${cell("contact-web.png", widths[1], "https://www.dem.it/", "Sito web DEM")}
        ${cell("contact-linkedin.png", widths[2], "https://www.linkedin.com/company/dem-supermercati/", "LinkedIn DEM")}
        ${cell("contact-location.png", widths[3], "https://www.google.com/maps/search/?api=1&query=Via+Trento+50+00198+Roma+RM", "Posizione")}
        ${cell("contact-phone.png", widths[4], "tel:061234567", "Telefono")}
        ${cell("contact-email.png", widths[5], "mailto:amministrazione@dem.it", "Email")}
      </tr></table>
    </td></tr>
    <tr><td width="${W}" style="padding:0;margin:0;font-size:0;line-height:0;">
      <img src="${abs("bottom-static.png")}" width="${W}" alt="" style="display:block;width:100%;max-width:${W}px;height:auto;border:0;outline:none;text-decoration:none;">
    </td></tr>
  </table>`;
}

function render() { preview.innerHTML = build(true); }

function show(msg, type="good") {
  toast.textContent = msg;
  toast.className = "toast show " + type;
  clearTimeout(show.timer);
  show.timer = setTimeout(() => toast.className = "toast", 2800);
}

function selectPreview() {
  const range = document.createRange();
  range.selectNodeContents(preview);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  return sel;
}

async function copySignature(animated=true) {
  const html = build(animated);
  const text = "Joel Ciani\nUfficio Amministrazione\nDEM SUPERMERCATI";
  try {
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], {type:"text/html"}),
          "text/plain": new Blob([text], {type:"text/plain"})
        })
      ]);
      show(animated ? "Firma animata + link copiati ✓" : "Fallback statico + link copiati ✓");
      return;
    }
  } catch(err) { console.warn(err); }

  try {
    preview.innerHTML = build(animated);
    const sel = selectPreview();
    const ok = document.execCommand("copy");
    sel.removeAllRanges();
    if (!ok) throw new Error("copy failed");
    show("Firma copiata con modalità compatibile ✓");
  } catch(err) {
    show("Copia automatica bloccata: usa Seleziona firma.", "bad");
  }
}

function downloadHtml() {
  const doc = `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:20px;background:#fff;">${build(true)}</body></html>`;
  const blob = new Blob([doc], {type:"text/html;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "firma-dem-cliccabile.html";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  show("HTML scaricato ✓");
}

document.addEventListener("DOMContentLoaded", () => {
  $("copyAnimated").onclick = () => copySignature(true);
  $("copyStatic").onclick = () => copySignature(false);
  $("selectSignature").onclick = () => {
    selectPreview();
    show("Firma selezionata: ora premi Ctrl+C / Copia ✓");
  };
  $("downloadHtml").onclick = downloadHtml;

  if (location.protocol === "file:") {
    status.textContent = "Pubblica su GitHub Pages prima della copia";
    status.classList.add("warn");
  } else {
    status.textContent = "Link e immagini pubblici pronti";
    status.classList.add("ok");
  }
  render();
});
