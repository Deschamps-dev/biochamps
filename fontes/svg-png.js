// Converte as ilustrações SVG de um tema em PNG transparentes para o PPTX.
// Uso: node fontes/svg-png.js <tema> <pasta-saida>
// Gera <tema>-<nome>-b.png (traço branco, destaque menta) e -r.png (roxo e verde).
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const [tema, saida] = process.argv.slice(2);
const pasta = path.join(__dirname, "..", "assets/img", tema);
fs.mkdirSync(saida, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 480, height: 480 } });
  for (const f of fs.readdirSync(pasta).filter((x) => x.endsWith(".svg"))) {
    const svg = fs.readFileSync(path.join(pasta, f), "utf8");
    for (const [suf, cor, ac] of [["b", "#FFFFFF", "#3EFFB6"], ["r", "#3815E8", "#1C8D70"]]) {
      await p.setContent(`<html><body style="margin:0;background:transparent"><div id="a" style="width:480px;height:480px;color:${cor};--acento:${ac}">${svg.replace("<svg ", '<svg width="480" height="480" ')}</div></body></html>`);
      await p.locator("#a").screenshot({ path: path.join(saida, f.replace(".svg", `-${suf}.png`)), omitBackground: true });
    }
  }
  await b.close();
  console.log("ok", tema);
})();
