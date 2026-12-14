"""Keep only the Devicon glyphs named in src/components/Skills.jsx.

Run from the repository root after npm ci:

    python scripts/subset-devicon.py

The package font is about 1.2 MB and the stylesheet also points at a 5.5 MB SVG.
This writes a woff2 subset and a stylesheet that lists only the marks the page uses.
"""

import re
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
CSS_IN = ROOT / "node_modules" / "devicon" / "devicon.min.css"
FONT_IN = ROOT / "node_modules" / "devicon" / "fonts" / "devicon.ttf"
JSX = ROOT / "src" / "components" / "Skills.jsx"
CSS_OUT = ROOT / "src" / "styles" / "devicon.css"
FONT_OUT = ROOT / "src" / "fonts" / "devicon-subset.woff2"


def rules_for(css, name):
    glyph = None
    for match in re.finditer(r"([^{]+)\{content:\"([^\"]+)\"\}", css):
        selectors = [part.strip() for part in match.group(1).split(",")]
        if f".{name}:before" in selectors and len(match.group(2)) == 1:
            glyph = match.group(2)
            break
    color = None
    for match in re.finditer(r"([^{]+)\{color:(#[0-9a-fA-F]{3,8})\}", css):
        selectors = [part.strip() for part in match.group(1).split(",")]
        if f".{name}.colored" in selectors:
            color = match.group(2)
            break
    return glyph, color


def main():
    css = CSS_IN.read_text(encoding="utf-8")
    names = []
    for name in re.findall(r"devicon-[a-z0-9-]+", JSX.read_text(encoding="utf-8")):
        if name not in names:
            names.append(name)
    if not names:
        raise SystemExit("No devicon classes found in Skills.jsx")

    glyphs = {}
    colors = {}
    for name in names:
        glyph, color = rules_for(css, name)
        if glyph is None:
            raise SystemExit(
                f"{name} has no glyph in Devicon. Pick a variant that has a :before rule."
            )
        glyphs[name] = glyph
        if color:
            colors[name] = color

    options = Options()
    options.layout_features = []
    options.desubroutinize = True
    font = TTFont(FONT_IN)
    subsetter = Subsetter(options=options)
    subsetter.populate(unicodes={ord(char) for char in glyphs.values()})
    subsetter.subset(font)
    FONT_OUT.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = "woff2"
    font.save(FONT_OUT)

    lines = [
        '@font-face {',
        '  font-family: "devicon";',
        '  src: url("../fonts/devicon-subset.woff2") format("woff2");',
        '  font-weight: normal;',
        '  font-style: normal;',
        '  font-display: swap;',
        '}',
        '',
        '[class^="devicon-"],',
        '[class*=" devicon-"] {',
        '  font-family: "devicon" !important;',
        '  font-style: normal;',
        '  font-weight: normal;',
        '  font-variant: normal;',
        '  text-transform: none;',
        '  line-height: 1;',
        '  -webkit-font-smoothing: antialiased;',
        '  -moz-osx-font-smoothing: grayscale;',
        '}',
        '',
    ]
    for name, glyph in glyphs.items():
        lines.append(f'.{name}:before {{ content: "\\{ord(glyph):x}"; }}')
    lines.append('')
    for name, color in colors.items():
        lines.append(f'.{name}.colored {{ color: {color}; }}')
    lines.append('')
    CSS_OUT.parent.mkdir(parents=True, exist_ok=True)
    CSS_OUT.write_text('\n'.join(lines), encoding='utf-8')
    print(f"{FONT_OUT.name} {FONT_OUT.stat().st_size} bytes, {len(glyphs)} glyphs")


if __name__ == "__main__":
    main()
