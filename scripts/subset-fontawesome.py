"""Keep only the Font Awesome glyphs named in src/.

Run from the repository root after npm ci:

    python scripts/subset-fontawesome.py

all.min.css pulls in the full solid and brands fonts. This writes a woff2
subset of each and a stylesheet for the classes the React page uses.
"""

import re
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
CSS_IN = ROOT / "node_modules" / "@fortawesome" / "fontawesome-free" / "css" / "all.min.css"
WEBFONTS = ROOT / "node_modules" / "@fortawesome" / "fontawesome-free" / "webfonts"
SRC = ROOT / "src"
CSS_OUT = SRC / "styles" / "fontawesome.css"

FAMILIES = {
    "fa-solid": ("Font Awesome 6 Free", 900, WEBFONTS / "fa-solid-900.ttf", SRC / "fonts" / "fa-solid-subset.woff2"),
    "fa-brands": ("Font Awesome 6 Brands", 400, WEBFONTS / "fa-brands-400.ttf", SRC / "fonts" / "fa-brands-subset.woff2"),
}


def codepoint(css, name):
    for match in re.finditer(r"([^{]+)\{content:\"(\\[0-9a-fA-F]+)\"\}", css):
        selectors = [part.strip() for part in match.group(1).split(",")]
        if f".{name}:before" in selectors:
            return int(match.group(2)[1:], 16)
    return None


def font_has(font, code):
    for table in font["cmap"].tables:
        if code in table.cmap:
            return True
    return False


def subset(source, dest, codes):
    options = Options()
    options.layout_features = []
    options.desubroutinize = True
    font = TTFont(source)
    missing = [f"U+{code:04X}" for code in codes if not font_has(font, code)]
    if missing:
        raise SystemExit(f"{source.name} is missing {', '.join(missing)}")
    subsetter = Subsetter(options=options)
    subsetter.populate(unicodes=set(codes))
    subsetter.subset(font)
    dest.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = "woff2"
    font.save(dest)
    return dest.stat().st_size


def main():
    css = CSS_IN.read_text(encoding="utf-8")
    jsx = "\n".join(path.read_text(encoding="utf-8") for path in SRC.rglob("*.jsx"))
    used = {family: [] for family in FAMILIES}
    for family, name in re.findall(r"(fa-solid|fa-brands)\s+(fa-[a-z0-9-]+)", jsx):
        if name not in used[family]:
            used[family].append(name)

    lines = []
    for family, (font_family, weight, source, dest) in FAMILIES.items():
        names = used[family]
        if not names:
            raise SystemExit(f"No {family} icons found")
        codes = []
        rules = []
        for name in names:
            code = codepoint(css, name)
            if code is None:
                raise SystemExit(f"{name} has no glyph in Font Awesome")
            codes.append(code)
            rules.append(f".{name}:before {{ content: \"\\{code:x}\"; }}")
        size = subset(source, dest, codes)
        rel = Path("../fonts") / dest.name
        lines.extend([
            "@font-face {",
            f"  font-family: \"{font_family}\";",
            f"  src: url(\"{rel.as_posix()}\") format(\"woff2\");",
            f"  font-weight: {weight};",
            "  font-style: normal;",
            "  font-display: swap;",
            "}",
            "",
        ])
        print(f"{dest.name} {size} bytes, {len(names)} glyphs")
        lines.extend(rules)
        lines.append("")

    lines.extend([
        ".fa-solid,",
        ".fa-brands {",
        "  display: inline-block;",
        "  font-style: normal;",
        "  font-variant: normal;",
        "  line-height: 1;",
        "  text-rendering: auto;",
        "  -webkit-font-smoothing: antialiased;",
        "  -moz-osx-font-smoothing: grayscale;",
        "}",
        ".fa-solid {",
        "  font-family: \"Font Awesome 6 Free\";",
        "  font-weight: 900;",
        "}",
        ".fa-brands {",
        "  font-family: \"Font Awesome 6 Brands\";",
        "  font-weight: 400;",
        "}",
        "",
    ])
    CSS_OUT.write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    main()
