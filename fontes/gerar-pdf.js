// Gera o PDF de uma apostila (A4, rodapé com página) ou de um deck de slides (1920x1080).
// Uso: node fontes/gerar-pdf.js apostila <entrada.html> <saida.pdf>
//      node fontes/gerar-pdf.js slides   <entrada.html> <saida.pdf>
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const [tipo, entrada, saida] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("file://" + path.resolve(entrada), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  if (tipo === "slides") {
    await p.pdf({ path: saida, width: "1920px", height: "1080px", printBackground: true, preferCSSPageSize: true });
  } else {
    const rodape = `<div style="width:100%;font-family:Arial,sans-serif;font-size:8pt;color:#55555F;padding:0 16mm;display:flex;justify-content:space-between;align-items:center">
      <span>@deschamps.bio</span>
      <span><b style="color:#3815E8">Deschamps</b> | Biologia &nbsp;·&nbsp; <span class="pageNumber"></span></span></div>`;
    const comRodape = saida + ".tmp.pdf", capa = saida + ".capa.pdf";
    await p.pdf({ path: comRodape, format: "A4", printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: rodape });
    await p.pdf({ path: capa, format: "A4", printBackground: true, preferCSSPageSize: true, pageRanges: "1" });
    const { execFileSync } = require("child_process");
    execFileSync("python3", ["-c", `
import sys
from pypdf import PdfReader, PdfWriter
a=PdfReader(sys.argv[1]); c=PdfReader(sys.argv[2]); w=PdfWriter()
w.add_page(c.pages[0])
for pg in a.pages[1:]: w.add_page(pg)
w.add_metadata({"/Title": sys.argv[4], "/Author": "Deschamps Biologia"})
w.write(sys.argv[3])`, comRodape, capa, saida, process.argv[5] || "Deschamps Biologia"]);
    fs.unlinkSync(comRodape); fs.unlinkSync(capa);
  }
  await b.close();
  console.log("ok", saida);
})();
