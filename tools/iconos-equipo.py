# Iconos a tinta y acuarela del equipo (src/img/equipo/*.svg) y la silueta de la ficha del héroe. Uso: py -I tools/iconos-equipo.py src/img/equipo
import sys, os
out = sys.argv[1]
os.makedirs(out, exist_ok=True)
INK = "#2a1d10"
DEFS = ('<defs><filter id="r" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.4"/></filter>'
        '<filter id="w" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="6"/><feGaussianBlur stdDeviation=".5"/></filter></defs>')


def svg(wash, ink, vb="0 0 64 64"):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{DEFS}<g filter="url(#w)" opacity=".55">{wash}</g>'
            f'<g filter="url(#r)" fill="none" stroke="{INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{ink}</g></svg>')


DOT = lambda x, y: f'<circle cx="{x}" cy="{y}" r="1.3" fill="{INK}"/>'
I = {}
I["espada"] = svg('<path d="M30 6 L36 12 L36 42 L28 42 L28 12Z" fill="#7d93a8" transform="rotate(40 32 32) translate(2 2)"/>',
                  '<g transform="rotate(40 32 32)"><path d="M32 4 L36 11 L36 41 L28 41 L28 11Z"/><path d="M32 11 V37" stroke-width="1"/><path d="M19 42 Q32 39 45 42 L45 45 Q32 43 19 45Z"/><path d="M30 45 H34 V55 H30Z"/><path d="M30.5 48 L33.5 50 M30.5 51 L33.5 53" stroke-width="1"/><circle cx="32" cy="58" r="3"/></g>')
I["hoz"] = svg('<path d="M34 28 C52 24 58 10 45 5 C50 15 44 24 31 27Z" fill="#7d93a8" transform="translate(1 2)"/><path d="M22 58 L33 30" stroke="#8a5a2b" stroke-width="7"/>',
               '<path d="M21 59 L33 29"/><path d="M24 54 L27 55.5 M26 49 L29 50.5" stroke-width="1"/><path d="M33 29 C51 25 57 11 44 5 C49 15 43 23 30 26Z"/><path d="M36 25 C45 22 49 16 47 11" stroke-width="1"/>')
I["asta"] = svg('<path d="M41 6 C53 8 58 20 50 27 L43 20 L38 13Z" fill="#7d93a8"/><path d="M12 60 L44 12" stroke="#8a5a2b" stroke-width="6"/>',
                '<path d="M11 61 L45 10"/><path d="M42 8 C53 10 57 21 50 27 L44 20 L39 14"/><path d="M45 10 L51 3"/><path d="M38 15 L30 13"/><path d="M18 51 L21 53 M14 57 L17 59" stroke-width="1"/>')
I["daga"] = svg('<path d="M32 6 L35 14 L34 40 L30 40 L29 14Z" fill="#7d93a8" transform="rotate(-35 32 32)"/>',
                '<g transform="rotate(-35 32 32)"><path d="M32 5 L35 13 L34.5 40 L29.5 40 L29 13Z"/><path d="M24 41 H40"/><path d="M30 41 H34 V52 H30Z"/><circle cx="32" cy="55" r="2.5"/></g>')
I["escudo"] = svg('<path d="M14 10 H50 V30 C50 44 40 52 32 58 C24 52 14 44 14 30Z" fill="#9a4a32" transform="translate(1 1)"/>',
                  '<path d="M14 9 H50 V30 C50 44 40 52 32 58 C24 52 14 44 14 30Z"/><path d="M18 13 H46 V30 C46 41 38 48 32 53 C26 48 18 41 18 30Z" stroke-width="1"/><circle cx="32" cy="29" r="5"/>'
                  + DOT(22, 17) + DOT(42, 17) + DOT(22, 36) + DOT(42, 36) + DOT(32, 47))
I["paves"] = svg('<path d="M18 8 Q32 4 46 8 V54 L32 60 L18 54Z" fill="#8a5a2b"/>',
                 '<path d="M18 8 Q32 4 46 8 V54 L32 60 L18 54Z"/><path d="M32 6 V60" stroke-width="1"/><path d="M25 7 V57 M39 7 V57" stroke-width=".8"/><path d="M18 22 H46 M18 40 H46" stroke-width="1.4"/>')
I["coraza"] = svg('<path d="M16 14 Q24 10 28 14 Q32 18 36 14 Q40 10 48 14 L50 30 Q46 46 32 52 Q18 46 14 30Z" fill="#7d93a8"/>',
                  '<path d="M16 14 Q24 10 28 14 Q32 18 36 14 Q40 10 48 14 L50 30 Q46 46 32 52 Q18 46 14 30Z"/><path d="M32 17 V50" stroke-width="1"/><path d="M16 14 Q8 16 8 26 Q12 22 15 24 M48 14 Q56 16 56 26 Q52 22 49 24"/><path d="M20 36 Q32 42 44 36 M22 43 Q32 48 42 43" stroke-width="1"/>')
I["brigantina"] = svg('<path d="M18 12 H46 L50 50 Q32 56 14 50Z" fill="#6b4a2e"/>',
                      '<path d="M24 8 Q32 14 40 8 L46 12 L50 50 Q32 56 14 50 L18 12Z"/><path d="M32 14 V54" stroke-width="1"/>'
                      + ''.join(f'<circle cx="{x}" cy="{y}" r=".9" fill="{INK}" stroke="none"/>' for y in range(20, 50, 7) for x in (22, 27, 37, 42)))
I["anillo"] = svg('<path d="M32 13 L39 21 L32 29 L25 21Z" fill="#a3322a"/><ellipse cx="32" cy="38" rx="14" ry="12" fill="none" stroke="#b38a3c" stroke-width="6"/>',
                  '<ellipse cx="32" cy="38" rx="15" ry="13"/><ellipse cx="32" cy="38" rx="10" ry="8.5" stroke-width="1.2"/><path d="M32 12 L39 20 L32 28 L25 20Z"/><path d="M25 20 H39 M32 12 L30 20 L32 28" stroke-width=".8"/>')
I["colgante"] = svg('<path d="M32 30 C40 36 42 46 32 56 C22 46 24 36 32 30Z" fill="#3f5b7a"/>',
                    '<path d="M12 6 Q32 34 52 6" stroke-dasharray="2.2 2.6"/><circle cx="32" cy="27" r="2.5"/><path d="M32 30 C40 36 42 46 32 56 C22 46 24 36 32 30Z"/><path d="M32 35 C36 39 36 46 32 51" stroke-width="1"/>')
I["pocion"] = svg('<path d="M18 42 A15 15 0 0 0 46 42 Q32 36 18 42Z" fill="#a3322a"/>',
                  '<path d="M28 7 H36 V12 H28Z"/><path d="M29 12 V22 A16 16 0 1 0 35 22 V12"/><path d="M19 41 Q32 36 45 41" stroke-width="1"/><path d="M22 34 Q20 40 23 46" stroke-width="1"/>')
I["miel"] = svg('<path d="M18 42 A15 15 0 0 0 46 42 Q32 36 18 42Z" fill="#b38a3c"/>',
                '<path d="M28 7 H36 V12 H28Z"/><path d="M29 12 V22 A16 16 0 1 0 35 22 V12"/><path d="M19 41 Q32 36 45 41" stroke-width="1"/><path d="M27 30 l2 -3 l2 3 M33 30 l2 -3 l2 3" stroke-width="1"/>')
I["elixir"] = svg('<path d="M24 34 L40 34 L42 50 Q42 57 32 57 Q22 57 22 50Z" fill="#4d6b3a"/>',
                  '<path d="M27 6 H37 V10 H27Z"/><path d="M28 10 V18 L22 49 Q22 58 32 58 Q42 58 42 49 L36 18 V10"/><path d="M24 34 H40" stroke-width="1"/><circle cx="30" cy="44" r="1.6"/><circle cx="35" cy="49" r="1.1"/>')
I["bomba"] = svg('<circle cx="30" cy="40" r="16" fill="#4b4740"/>',
                 '<circle cx="30" cy="40" r="16"/><path d="M25 25 L27 20 H35 L36 25"/><path d="M31 20 Q34 12 42 12"/><path d="M45 9 L48 6 M46 13 L50 13 M44 6 L44 3" stroke-width="1.4"/><path d="M20 36 Q22 30 28 28" stroke-width="1"/>')
I["arco"] = svg('<path d="M18 8 Q50 18 50 32 Q50 46 18 56" fill="none" stroke="#8a5a2b" stroke-width="6"/>',
                '<path d="M16 7 Q52 16 52 32 Q52 48 16 57"/><path d="M17 8 L17 56" stroke-width="1"/><path d="M10 32 H44"/><path d="M44 32 L38 28 M44 32 L38 36"/><path d="M10 32 L6 28 M10 32 L6 36 M13 32 L9 28 M13 32 L9 36" stroke-width="1"/>')
I["cayado"] = svg('<path d="M30 14 L34 14 L28 60 L24 60Z" fill="#8a5a2b"/><circle cx="34" cy="12" r="7" fill="#3f5b7a"/>',
                  '<path d="M33 16 L26 60"/><path d="M27 16 Q22 6 32 3 Q44 2 42 13 Q40 20 33 18"/><circle cx="34" cy="11" r="4" stroke-width="1.2"/><path d="M29 36 L33 38 M28 44 L32 46" stroke-width="1"/>')
I["martillo"] = svg('<path d="M16 8 H48 V24 H16Z" fill="#7d93a8"/><path d="M30 24 H34 V60 H30Z" fill="#8a5a2b"/>',
                    '<path d="M16 8 H48 V24 H16Z"/><path d="M22 8 V24 M42 8 V24" stroke-width="1"/><path d="M30 24 V58 H34 V24"/><path d="M30 48 H34 M30 52 H34" stroke-width="1"/>')
I["hacha"] = svg('<path d="M34 8 Q54 12 52 30 Q44 26 34 26Z" fill="#7d93a8"/><path d="M28 6 L32 6 L30 60 L26 60Z" fill="#8a5a2b"/>',
                 '<path d="M30 5 L28 60"/><path d="M31 10 Q54 12 52 31 Q44 25 31 26"/><path d="M29 10 Q16 14 18 24 Q22 20 29 21"/><path d="M27 50 L31 51 M27 54 L31 55" stroke-width="1"/>')
I["tunica"] = svg('<path d="M24 10 Q32 6 40 10 L48 56 Q32 60 16 56Z" fill="#3f5b7a"/>',
                  '<path d="M24 9 Q32 5 40 9 L44 20 L54 30 L48 34 L46 28 L50 56 Q32 61 14 56 L18 28 L16 34 L10 30 L20 20Z"/><path d="M32 12 V58" stroke-width="1"/><path d="M22 34 Q32 38 42 34" stroke-width="1.6"/>')
for k, v in I.items():
    open(os.path.join(out, k + ".svg"), "w", encoding="utf-8").write(v)

# Silueta de tinta: maniquí de armero, simétrico
L = [(138, 98), (136, 112), "C", (110, 114), (90, 118), (82, 138), "C", (74, 172), (70, 222), (66, 262), "C", (62, 290), (60, 304), (58, 318),
     "C", (52, 332), (56, 350), (66, 348), "C", (74, 346), (77, 330), (75, 318), "C", (80, 270), (88, 214), (102, 178),
     "C", (108, 210), (112, 240), (114, 264), "C", (110, 288), (107, 302), (110, 320), "C", (112, 380), (116, 450), (120, 520),
     "C", (121, 545), (122, 560), (122, 572), "C", (110, 584), (102, 598), (118, 600), "L", (146, 600), "C", (149, 590), (147, 580), (144, 570),
     "C", (142, 500), (144, 420), (150, 330)]
P = lambda p: f"{p[0]:.0f} {p[1]:.0f}"
segs = []
prev = L[0]
i = 1
while i < len(L):
    c = L[i]
    if c == "C":
        segs.append(("C", prev, L[i + 1], L[i + 2], L[i + 3])); prev = L[i + 3]; i += 4
    elif c == "L":
        segs.append(("L", prev, L[i + 1])); prev = L[i + 1]; i += 2
    else:
        segs.append(("L", prev, c)); prev = c; i += 1
d = "M" + P(L[0])
for s in segs:
    d += (" C" + P(s[2]) + " " + P(s[3]) + " " + P(s[4])) if s[0] == "C" else (" L" + P(s[2]))
m = lambda p: (300 - p[0], p[1])
for s in reversed(segs):
    d += (" C" + P(m(s[3])) + " " + P(m(s[2])) + " " + P(m(s[1]))) if s[0] == "C" else (" L" + P(m(s[1])))
d += " Z"
head = '<ellipse cx="150" cy="60" rx="29" ry="36"/>'
det = ('<path d="M128 124 Q150 136 172 124" stroke-width="1.2"/><path d="M150 140 V300" stroke-width=".8" stroke-dasharray="3 5"/>'
       '<path d="M116 200 Q132 214 150 210 Q168 214 184 200" stroke-width="1"/><path d="M118 300 Q150 316 182 300" stroke-width="1"/>'
       '<path d="M124 452 Q132 446 140 452 M160 452 Q168 446 176 452" stroke-width="1"/><path d="M68 222 Q72 226 80 224 M232 222 Q228 226 220 224" stroke-width="1"/>')
hatch = ''.join(f'<path d="M{150 + k} 100 L{40 + k} 640" stroke-width=".7" opacity=".5"/>' for k in range(20, 200, 7))
sil = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 620">{DEFS}'
       f'<defs><clipPath id="c"><path d="{d}"/><ellipse cx="150" cy="60" rx="29" ry="36"/></clipPath></defs>'
       f'<g filter="url(#w)" opacity=".22"><ellipse cx="150" cy="606" rx="100" ry="10" fill="{INK}"/></g>'
       f'<g filter="url(#w)" opacity=".26"><path d="{d}" fill="#5a4630"/><ellipse cx="150" cy="60" rx="29" ry="36" fill="#5a4630"/></g>'
       f'<g clip-path="url(#c)" fill="none" stroke="{INK}">{hatch}</g>'
       f'<g filter="url(#r)" fill="none" stroke="{INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="{d}"/>{head}{det}</g></svg>')
open(os.path.join(out, "silueta.svg"), "w", encoding="utf-8").write(sil)
print("ok", len(I) + 1)
