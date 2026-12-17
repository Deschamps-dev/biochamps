#!/usr/bin/env python3
"""Monta o HTML final de um material: troca {{svg:nome}} pelo SVG de
assets/img/<tema>/<tema>-<nome>.svg e {{logo}} pela logo em base64.
Uso: python3 fontes/montar.py <tema> <modelo.html> <saida.html>"""
import base64, re, sys, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
tema, entrada, saida = sys.argv[1], sys.argv[2], sys.argv[3]
html = pathlib.Path(entrada).read_text(encoding="utf-8")
def svg(m):
    return (raiz / "assets/img" / tema / f"{tema}-{m.group(1)}.svg").read_text(encoding="utf-8").strip()
html = re.sub(r"\{\{svg:([a-z0-9-]+)\}\}", svg, html)
logo = base64.b64encode((raiz / "assets/img/logo-deschamps-biologia.png").read_bytes()).decode()
html = html.replace("{{logo}}", "data:image/png;base64," + logo)
pathlib.Path(saida).write_text(html, encoding="utf-8")
print("ok", saida, len(html))
