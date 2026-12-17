#!/usr/bin/env python3
"""Gera um deck de slides a partir de um roteiro em JSON (fontes/roteiros/<nome>.json).

Saídas:
  html  -> fontes/modelos/<nome>.modelo.html (mesmo CSS do modelo aprovado de Vírus;
           depois use montar.py e gerar-pdf.js como sempre)
  pptx  -> arquivo .pptx editável (para subir no Google Drive como Google Slides)

Uso:
  python3 fontes/slides.py html fontes/roteiros/1ano-metodo-cientifico-slides.json
  python3 fontes/slides.py pptx fontes/roteiros/1ano-metodo-cientifico-slides.json <pasta-png> <saida.pptx>
  (a pasta de PNG sai de: node fontes/svg-png.js <tema> <pasta-png>)

Tipos de slide: capa, l1 (tópicos + ilustração), cards, fluxo, tabela, grade, alerta,
revisao, final. Nos textos, **negrito** e *itálico*.
"""
import html, json, pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
MODELO_BASE = RAIZ / "fontes/modelos/2ano-virus-slides.modelo.html"


def md(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    return re.sub(r"\*(.+?)\*", r"<em>\1</em>", t)


def plano(t):
    return re.sub(r"\*", "", t)


# ---------------------------------------------------------------- HTML
def topo(s, revisao=False):
    logo = '<div class="logo-branca"><img src="{{logo}}" alt=""></div>' if revisao else '<img src="{{logo}}" alt="">'
    return f'  <div class="topo"><div><div class="rot">{md(s.get("rot", "Revisão"))}</div><h2>{md(s["titulo"])}</h2></div>{logo}</div>\n'


RODAPE = '  <div class="rodape"><span>@deschamps.bio</span><span><b>Deschamps</b> | Biologia</span></div>\n'


def ul(itens, cls="top"):
    return f'<ul class="{cls}">' + "".join(f"<li>{md(i)}</li>" for i in itens) + "</ul>"


def nota(s):
    return f'\n    <p class="pequeno centro mt">{md(s["nota"])}</p>' if s.get("nota") else ""


def corpo_html(s, tema):
    t = s["tipo"]
    if t == "l1":
        cor = s.get("cor", "")
        leg = f'<div class="legenda">{md(s["legenda"])}</div>' if s.get("legenda") else ""
        return f'    <div class="l1">\n      {ul(s["itens"])}\n      <div><div class="quad {cor}">{{{{svg:{s["svg"]}}}}}</div>{leg}</div>\n    </div>' + nota(s)
    if t == "cards":
        out = []
        for c in s["cards"]:
            ic = f'<div class="ic">{{{{svg:{c["svg"]}}}}}</div>' if c.get("svg") else ""
            if c.get("itens"):
                txt = ul(c["itens"], "top verde" if c.get("dest") else "top")
            else:
                txt = md(c.get("txt", ""))
                if c.get("ex"):
                    txt += f'<br><span class="pequeno">{md(c["ex"])}</span>'
            out.append(f'      <div class="card{" dest" if c.get("dest") else ""}">{ic}<h3>{md(c["t"])}</h3>{txt}</div>')
        return f'    <div class="cards c{s.get("cols", len(s["cards"]))}">\n' + "\n".join(out) + "\n    </div>" + nota(s)
    if t == "fluxo":
        g = " g" if s.get("verde") else ""
        partes = []
        for i, (tt, b) in enumerate(s["passos"]):
            partes.append(f'      <div class="passo{g}"><div class="n">{i + 1}</div><h4>{md(tt)}</h4>{md(b)}</div>')
        return '    <div class="fluxo">\n' + '\n      <div class="seta">→</div>\n'.join(partes) + "\n    </div>" + nota(s)
    if t == "tabela":
        larg = s.get("larg") or [1 / len(s["cab"])] * len(s["cab"])
        th = "".join(f'<th style="width:{round(w * 100)}%">{md(c)}</th>' for c, w in zip(s["cab"], larg))
        trs = "\n".join("        <tr>" + "".join(f"<td>{md(c)}</td>" for c in l) + "</tr>" for l in s["linhas"])
        cls = ' class="peq"' if s.get("peq") else ""
        return f"    <table{cls}>\n      <thead><tr>{th}</tr></thead>\n      <tbody>\n{trs}\n      </tbody>\n    </table>" + nota(s)
    if t == "grade":
        minis = "\n".join(f'      <div class="mini"><h4>{md(a)}</h4>{md(b)}</div>' for a, b in s["minis"])
        return f'    <div class="grade">\n{minis}\n    </div>' + nota(s)
    if t == "alerta":
        ps = s["paragrafos"]
        corpo = "".join(f'\n      <p style="margin:0{" 0 20px" if i < len(ps) - 1 else ""}">{md(p)}</p>' for i, p in enumerate(ps))
        cls = "destaque" if s.get("roxo") else "alerta"
        tag = "" if s.get("roxo") else f'\n      <span class="tag">{md(s.get("tag", "Atenção"))}</span>'
        return f'    <div class="{cls}">{tag}{corpo}\n    </div>' + nota(s)
    if t == "revisao":
        return "    " + ul(s["itens"])
    raise ValueError(t)


def slide_html(n, s, d):
    t = s["tipo"]
    notas = f'  <aside class="notas">{md(s["notas"])}</aside>\n' if s.get("notas") else ""
    if t == "capa":
        return f"""<!-- {n} · CAPA -->
<section class="slide capa">
  <div class="faixa"></div>
  <div class="arte">{{{{svg:{s["svg"]}}}}}</div>
  <div class="anel"></div>
  <div class="anel2"></div>
  <div class="logo"><img src="{{{{logo}}}}" alt="Deschamps Biologia"></div>
  <div class="texto">
    <div class="tipo">Aulas · {d["serie"]}</div>
    <h1{' style="font-size:' + str(s["tam"]) + 'px"' if s.get("tam") else ""}>{md(s["titulo"])}</h1>
    <div class="barra">{md(s["sub"])}</div>
  </div>
  <div class="insta">@deschamps.bio</div>
{notas}</section>
"""
    if t == "final":
        return f"""<!-- {n} · ENCERRAMENTO -->
<section class="slide final">
  <div class="fio"></div>
  <div class="anel"></div>
  <div class="conteudo">
    <img src="{{{{logo}}}}" alt="Deschamps Biologia">
    <p>@deschamps.bio</p>
  </div>
</section>
"""
    rev = t == "revisao"
    return (f"<!-- {n} -->\n" + f'<section class="slide{" revisao" if rev else ""}">\n' + topo(s, rev)
            + '  <div class="corpo">\n' + corpo_html(s, d["tema"]) + "\n  </div>\n" + RODAPE + notas + "</section>\n")


def gerar_html(d, saida):
    base = MODELO_BASE.read_text(encoding="utf-8")
    head = base[: base.index("</head>") + len("</head>")]
    head = re.sub(r"<title>.*?</title>", f"<title>Slides · {html.escape(d['titulo'])} · {d['serie']} · Deschamps Biologia</title>", head)
    corpo = "\n".join(slide_html(i + 1, s, d) for i, s in enumerate(d["slides"]))
    saida.write_text(head + "\n<body>\n\n" + corpo + "\n</body>\n</html>\n", encoding="utf-8")
    print("ok", saida, len(d["slides"]), "slides")


# ---------------------------------------------------------------- PPTX
def gerar_pptx(d, pasta_png, saida):
    from pptx import Presentation
    from pptx.util import Emu, Pt
    from pptx.dml.color import RGBColor
    from pptx.enum.shapes import MSO_SHAPE
    from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

    PX = 6350
    def px(v): return Emu(int(v * PX))
    def rgb(h): h = h.lstrip("#"); return RGBColor(int(h[:2], 16), int(h[2:4], 16), int(h[4:], 16))
    ROXO, ROXO2, MENTA, MENTA2, VERDE, LARANJA = "3815E8", "2509B0", "3EFFB6", "D8FFEF", "1C8D70", "E07A00"
    PRETO, CINZA, FUNDO, FUNDO2 = "141414", "55555F", "F3F3F6", "FCFCFE"
    LOGO = str(RAIZ / "assets/img/logo-deschamps-biologia.png")
    TIT, TXT = "Archivo", "Open Sans"
    def ICON(nome, v): return str(pathlib.Path(pasta_png) / f"{d['tema']}-{nome}-{v}.png")

    prs = Presentation()
    prs.slide_width, prs.slide_height = px(1920), px(1080)
    BLANK = prs.slide_layouts[6]

    def shape(s, kind, x, y, w, h, fill=None, line=None, lw=0, radius=None):
        sh = s.shapes.add_shape(kind, px(x), px(y), px(w), px(h))
        if fill: sh.fill.solid(); sh.fill.fore_color.rgb = rgb(fill)
        else: sh.fill.background()
        if line: sh.line.color.rgb = rgb(line); sh.line.width = px(lw)
        else: sh.line.fill.background()
        if radius is not None and kind == MSO_SHAPE.ROUNDED_RECTANGLE:
            sh.adjustments[0] = radius / min(w, h)
        sh.shadow.inherit = False
        return sh

    def grad(sh, a=ROXO, b=ROXO2):
        sh.fill.gradient(); sh.fill.gradient_angle = 300
        st = sh.fill.gradient_stops
        st[0].color.rgb = rgb(a); st[0].position = 0
        st[1].color.rgb = rgb(b); st[1].position = 1

    def rich(tf, text, size, color=PRETO, font=TXT, bold=False, align=None, first=True, space=0, hl=None):
        p = tf.paragraphs[0] if first else tf.add_paragraph()
        if align: p.alignment = align
        if space: p.space_after = Pt(space)
        for part in re.split(r"(\*\*.+?\*\*|\*.+?\*)", text):
            if not part: continue
            r = p.add_run()
            b, i = bold, False
            if part.startswith("**"): part, b = part[2:-2], True
            elif part.startswith("*"): part, i = part[1:-1], True
            r.text = part
            f = r.font; f.size = Pt(size); f.name = font; f.bold = b; f.italic = i
            f.color.rgb = rgb(hl if (hl and b and part != text) else color)
        return p

    def tbox(s, x, y, w, h, lines, size, color=PRETO, font=TXT, bold=False, align=None, anchor=MSO_ANCHOR.TOP, space=0, hl=None):
        tb = s.shapes.add_textbox(px(x), px(y), px(w), px(h))
        tf = tb.text_frame; tf.word_wrap = True; tf.vertical_anchor = anchor
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
        if isinstance(lines, str): lines = [lines]
        for i, l in enumerate(lines):
            rich(tf, l, size, color, font, bold, align, first=(i == 0), space=space, hl=hl)
        return tb

    def linhas(texto, w, size):
        por = max(1, int(w / (size * 1.05)))
        return max(1, -(-len(plano(texto)) // por))

    def bullets(s, x, y, w, items, size=18, dot=ROXO, gap=20, color=PRETO, hl=None, lh=1.38):
        cy = y
        for it in items:
            h = linhas(it, w - 50, size) * size * 2 * lh
            shape(s, MSO_SHAPE.OVAL, x + 4, cy + size * 2 * lh / 2 - 10, 20, 20, fill=dot)
            tbox(s, x + 50, cy, w - 50, h, it, size, color=color, hl=hl)
            cy += h + gap
        return cy

    def altura_bullets(items, w, size=18, gap=20, lh=1.38):
        return sum(linhas(i, w - 50, size) * size * 2 * lh + gap for i in items) - gap

    def notes(s, t): s.notes_slide.notes_text_frame.text = plano(t or "")

    def base(label, title, notas, revisao=False):
        s = prs.slides.add_slide(BLANK)
        bg = s.background.fill; bg.solid(); bg.fore_color.rgb = rgb(FUNDO2)
        if revisao:
            r = shape(s, MSO_SHAPE.RECTANGLE, 0, 0, 1920, 1080, fill=ROXO); grad(r)
        tbox(s, 96, 62, 1400, 40, label.upper(), 13, color=MENTA if revisao else VERDE, font=TIT, bold=True)
        tw = min(1420, int(len(plano(title)) * 41 + 70))
        band = shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, 96, 112, tw, 96, fill=MENTA, radius=18)
        tf = band.text_frame; tf.margin_left = tf.margin_right = px(28); tf.vertical_anchor = MSO_ANCHOR.MIDDLE; tf.word_wrap = False
        rich(tf, plano(title).upper(), 32, PRETO, TIT, True)
        if revisao:
            shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, 1574, 42, 250, 190, fill="FFFFFF", radius=24)
            s.shapes.add_picture(LOGO, px(1589), px(53), px(220))
        else:
            s.shapes.add_picture(LOGO, px(1574), px(42), px(250))
        shape(s, MSO_SHAPE.RECTANGLE, 96, 990, 1728, 4, fill=MENTA if revisao else ROXO)
        tbox(s, 96, 1010, 600, 50, "@deschamps.bio", 13, color="FFFFFF" if revisao else CINZA, anchor=MSO_ANCHOR.MIDDLE)
        ft = tbox(s, 1224, 1010, 600, 50, "", 13, align=PP_ALIGN.RIGHT, anchor=MSO_ANCHOR.MIDDLE)
        p = ft.text_frame.paragraphs[0]; p.alignment = PP_ALIGN.RIGHT
        for t, c, b in [("Deschamps", MENTA if revisao else ROXO, True), (" | Biologia", "FFFFFF" if revisao else CINZA, False)]:
            r = p.add_run(); r.text = t; r.font.size = Pt(13); r.font.name = TXT; r.font.bold = b; r.font.color.rgb = rgb(c)
        notes(s, notas)
        return s

    BODY_TOP, BODY_BOT = 250, 960
    def mid(h): return BODY_TOP + max(0, (BODY_BOT - BODY_TOP - h) / 2)

    def pequeno(s, y, texto):
        tbox(s, 96, y, 1728, 50, texto, 14.5, color=CINZA, align=PP_ALIGN.CENTER)

    def quad(s, x, y, icon, cor="roxo", leg=None, size=440):
        q = shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, x, y, size, size, fill=ROXO, radius=40)
        a, b = {"roxo": (ROXO, ROXO2), "verde": (VERDE, "0D5A47"), "laranja": (LARANJA, "B4400A")}[cor or "roxo"]
        grad(q, a, b)
        s.shapes.add_picture(ICON(icon, "b"), px(x + 60), px(y + 60), px(size - 120), px(size - 120))
        if leg: tbox(s, x - 40, y + size + 14, size + 80, 40, leg, 12, color=CINZA, align=PP_ALIGN.CENTER)

    for sl in d["slides"]:
        t = sl["tipo"]
        if t == "capa":
            s = prs.slides.add_slide(BLANK)
            bg = s.background.fill; bg.solid(); bg.fore_color.rgb = rgb(FUNDO)
            f = shape(s, MSO_SHAPE.RECTANGLE, 0, 0, 640, 1080, fill=ROXO); grad(f)
            s.shapes.add_picture(ICON(sl["svg"], "b"), px(70), px(250), px(580), px(580))
            an = shape(s, MSO_SHAPE.DONUT, 1920 - 290, 1080 - 290, 500, 500, fill=ROXO); an.adjustments[0] = 0.152
            an2 = shape(s, MSO_SHAPE.DONUT, 1920 - 230, 90, 110, 110, fill=MENTA); an2.adjustments[0] = 0.22
            s.shapes.add_picture(LOGO, px(640 + (1280 - 400) / 2), px(70), px(400))
            tbox(s, 790, 450, 1000, 50, "AULAS · " + d["serie"].upper(), 15, color=VERDE, font=TIT, bold=True)
            tam = 65 * (sl.get("tam", 130) / 130)
            tbox(s, 790, 500, 1060, 150, plano(sl["titulo"]), tam, font=TIT, bold=True)
            b = shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, 790, 675, 960, 80, fill=ROXO, radius=14)
            tf = b.text_frame; tf.margin_left = px(30); tf.vertical_anchor = MSO_ANCHOR.MIDDLE
            rich(tf, plano(sl["sub"]), 19, "FFFFFF", TIT, True)
            tbox(s, 60, 1000, 500, 40, "@deschamps.bio", 15, color="FFFFFF", bold=True)
            notes(s, sl.get("notas"))
            continue
        if t == "final":
            s = prs.slides.add_slide(BLANK)
            bg = s.background.fill; bg.solid(); bg.fore_color.rgb = rgb(FUNDO)
            shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, 300, 0, 10, 1080, fill=MENTA)
            an = shape(s, MSO_SHAPE.DONUT, 1920 - 320, 1080 - 320, 480, 480, fill=ROXO); an.adjustments[0] = 0.158
            s.shapes.add_picture(LOGO, px((1920 - 560) / 2), px(300), px(560))
            tbox(s, 560, 760, 800, 50, "@deschamps.bio", 18, color=CINZA, align=PP_ALIGN.CENTER)
            continue
        s = base(sl.get("rot", "Revisão"), sl["titulo"], sl.get("notas"), revisao=(t == "revisao"))
        extra = 70 if sl.get("nota") else 0
        if t == "l1":
            h = max(440, altura_bullets(sl["itens"], 1100))
            y = mid(h + extra + (54 if sl.get("legenda") else 0))
            hb = altura_bullets(sl["itens"], 1100)
            bullets(s, 96, y + max(0, (440 - hb) / 2), 1100, sl["itens"])
            quad(s, 1384, y, sl["svg"], sl.get("cor"), plano(sl.get("legenda", "")) or None)
            if extra: pequeno(s, y + h + (54 if sl.get("legenda") else 0) + 20, sl["nota"])
        elif t == "cards":
            cols = sl.get("cols", len(sl["cards"]))
            gap = 40 if cols < 4 else 30
            w = (1728 - gap * (cols - 1)) / cols
            fs = sl.get("fs", 16.5 if cols < 4 else 15)
            def alt(c):
                hh = 80 + 66 + (166 if c.get("svg") else 0)
                if c.get("itens"): hh += altura_bullets(c["itens"], w - 70, fs, 10)
                else: hh += linhas(c.get("txt", ""), w - 80, fs) * fs * 2 * 1.4 + (linhas(c["ex"], w - 80, 14.5) * 42 if c.get("ex") else 0)
                return hh
            h = sl.get("h") or max(alt(c) for c in sl["cards"])
            y = mid(h + extra)
            for i, c in enumerate(sl["cards"]):
                x = 96 + i * (w + gap)
                dest = c.get("dest")
                shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, x, y, w, h, fill=MENTA2 if dest else FUNDO, radius=26)
                shape(s, MSO_SHAPE.RECTANGLE, x + 20, y, w - 40, 10, fill=VERDE if dest else ROXO)
                cy = y + 40
                if c.get("svg"):
                    s.shapes.add_picture(ICON(c["svg"], "r"), px(x + 40), px(cy), px(150), px(150)); cy += 166
                tbox(s, x + 40, cy, w - 80, 56, plano(c["t"]), 19, color=VERDE if dest else ROXO, font=TIT, bold=True); cy += 66
                if c.get("itens"):
                    bullets(s, x + 40, cy, w - 70, c["itens"], size=fs, dot=VERDE if dest else ROXO, gap=10)
                else:
                    tb = tbox(s, x + 40, cy, w - 80, h - (cy - y) - 30, c.get("txt", ""), fs)
                    if c.get("ex"): rich(tb.text_frame, c["ex"], 14.5, CINZA, first=False)
            if extra: pequeno(s, y + h + 24, sl["nota"])
        elif t == "fluxo":
            passos = sl["passos"]; n = len(passos); seta = 54
            w = (1728 - seta * (n - 1)) / n
            fs = 14 if n > 4 else 15
            h = sl.get("h") or (204 + max(linhas(b, w - 32, fs) for _, b in passos) * fs * 2 * 1.35 + 30)
            y = mid(h + extra)
            verde = sl.get("verde")
            for i, (tt, b) in enumerate(passos):
                x = 96 + i * (w + seta)
                shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, x, y, w, h, fill=FUNDO, radius=26)
                c = shape(s, MSO_SHAPE.OVAL, x + w / 2 - 39, y + 34, 78, 78, fill=VERDE if verde else ROXO)
                tf = c.text_frame; tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
                rich(tf, str(i + 1), 20, "FFFFFF", TIT, True, PP_ALIGN.CENTER)
                tbox(s, x + 10, y + 122, w - 20, 70, plano(tt), 15, color=VERDE if verde else ROXO, font=TIT, bold=True, align=PP_ALIGN.CENTER)
                tbox(s, x + 16, y + 196, w - 32, h - 204, b, fs, align=PP_ALIGN.CENTER)
                if i < n - 1:
                    tbox(s, x + w, y + h / 2 - 30, seta, 60, "→", 24, color=ROXO, font=TIT, bold=True, align=PP_ALIGN.CENTER)
            if extra: pequeno(s, y + h + 24, sl["nota"])
        elif t == "tabela":
            cab, rows = sl["cab"], sl["linhas"]
            larg = sl.get("larg") or [1 / len(cab)] * len(cab)
            fs = 13.5 if sl.get("peq") else 15
            def rh(row): return max(linhas(c, 1728 * w - 36, fs) for c, w in zip(row, larg)) * fs * 2 * 1.3 + 22
            alturas = [rh(cab)] + [rh(r) for r in rows]
            h = sum(alturas)
            y = mid(h + extra)
            gt = s.shapes.add_table(len(rows) + 1, len(cab), px(96), px(y), px(1728), px(h))
            tb = gt.table
            for j, wd in enumerate(larg): tb.columns[j].width = px(1728 * wd)
            for i, a in enumerate(alturas): tb.rows[i].height = px(a)
            for i, row in enumerate([cab] + rows):
                for j, val in enumerate(row):
                    cell = tb.cell(i, j)
                    cell.fill.solid(); cell.fill.fore_color.rgb = rgb(ROXO if i == 0 else ("EEEEF3" if i % 2 == 0 else FUNDO2))
                    cell.margin_left = cell.margin_right = px(18); cell.margin_top = cell.margin_bottom = px(9)
                    tf = cell.text_frame; tf.word_wrap = True
                    rich(tf, val, fs, "FFFFFF" if i == 0 else PRETO, TIT if i == 0 else TXT, bold=(i == 0 or j == 0))
            if extra: pequeno(s, y + h + 24, sl["nota"])
        elif t == "grade":
            gap = 28; w = (1728 - gap * 3) / 4; hh = 210
            n = len(sl["minis"]); rows = -(-n // 4)
            y0 = mid(hh * rows + gap * (rows - 1) + extra)
            for i, (tt, b) in enumerate(sl["minis"]):
                x = 96 + (i % 4) * (w + gap); y = y0 + (i // 4) * (hh + gap)
                shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, x, y, w, hh, fill=FUNDO, radius=20)
                shape(s, MSO_SHAPE.RECTANGLE, x, y + 14, 10, hh - 28, fill=VERDE if i % 2 else ROXO)
                tbox(s, x + 34, y + 20, w - 50, 66, plano(tt), 16, font=TIT, bold=True)
                tbox(s, x + 34, y + 92, w - 50, hh - 100, b, 14)
            if extra: pequeno(s, y0 + rows * (hh + gap) - gap + 24, sl["nota"])
        elif t == "alerta":
            ps = sl["paragrafos"]; roxo = sl.get("roxo")
            hp = sum(linhas(p, 1560, 17) * 17 * 2 * 1.4 for p in ps) + 20 * (len(ps) - 1)
            h = hp + (80 if roxo else 150)
            y = mid(h + extra)
            shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, 96, y, 1728, h, fill="EEEBFF" if roxo else "FFF2E2", radius=26)
            shape(s, MSO_SHAPE.RECTANGLE, 96, y + 10, 16, h - 20, fill=ROXO if roxo else LARANJA)
            cy = y + 40
            if not roxo:
                tg = shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, 162, cy, 200, 46, fill=LARANJA, radius=23)
                tf = tg.text_frame; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
                rich(tf, sl.get("tag", "Atenção").upper(), 12, "FFFFFF", TIT, True, PP_ALIGN.CENTER)
                cy += 70
            tbox(s, 162, cy, 1600, hp, ps, 17, space=12)
            if extra: pequeno(s, y + h + 24, sl["nota"])
        elif t == "revisao":
            hb = altura_bullets(sl["itens"], 1700)
            bullets(s, 96, mid(hb), 1700, sl["itens"], dot=MENTA, color="FFFFFF", hl=MENTA)
        else:
            raise ValueError(t)
    prs.save(saida)
    print("ok", saida, len(prs.slides), "slides")


if __name__ == "__main__":
    modo, roteiro = sys.argv[1], pathlib.Path(sys.argv[2])
    d = json.loads(roteiro.read_text(encoding="utf-8"))
    if modo == "html":
        gerar_html(d, RAIZ / "fontes/modelos" / f"{d['nome']}.modelo.html")
    else:
        gerar_pptx(d, sys.argv[3], sys.argv[4])
