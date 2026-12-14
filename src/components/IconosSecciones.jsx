// Iconos ilustrados de cada sección de la portada (dibujos SVG).
// Son solo decoración: se escriben con jsx() en lugar de etiquetas <...> por su tamaño.
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';

// Hoyuelos de la bola de golf
function hoyuelos(cx, cy, radio, paso = 7.2, tamaño = 2.3) {
  const puntos = [];
  for (let fila = -6; fila <= 6; fila++)
    for (let col = -6; col <= 6; col++) {
      const x = cx + col * paso + (fila % 2 ? paso / 2 : 0);
      const y = cy + fila * paso * 0.87;
      const dist = Math.hypot(x - cx, y - cy);
      if (dist < radio - 3) puntos.push(jsx('circle', { cx: x, cy: y, r: tamaño * (1 - (dist / radio) * 0.35) }, `${fila}-${col}`));
    }
  return puntos;
}
const Sombra = ({ rx: e = 34 }) =>
    jsx(`ellipse`, {
      cx: `60`,
      cy: `108`,
      rx: e,
      ry: `5`,
      fill: `#0b2d6b`,
      opacity: `.13`,
    });
const DIBUJOS = {
    palos: jsxs(Fragment, {
      children: [
        jsxs(`defs`, {
          children: [
            jsxs(`linearGradient`, {
              id: `pa-sh`,
              x1: `0`,
              x2: `1`,
              children: [
                jsx(`stop`, { offset: `0`, stopColor: `#e2e8f0` }),
                jsx(`stop`, { offset: `1`, stopColor: `#64748b` }),
              ],
            }),
            jsxs(`linearGradient`, {
              id: `pa-hd`,
              x1: `0`,
              y1: `0`,
              x2: `1`,
              y2: `1`,
              children: [
                jsx(`stop`, { offset: `0`, stopColor: `#3b82f6` }),
                jsx(`stop`, { offset: `1`, stopColor: `#0b2d6b` }),
              ],
            }),
            jsxs(`linearGradient`, {
              id: `pa-ir`,
              x1: `0`,
              y1: `0`,
              x2: `1`,
              y2: `1`,
              children: [
                jsx(`stop`, { offset: `0`, stopColor: `#f8fafc` }),
                jsx(`stop`, { offset: `1`, stopColor: `#94a3b8` }),
              ],
            }),
          ],
        }),
        jsx(Sombra, {}),
        jsx(`path`, {
          d: `M84 16 L44 92`,
          stroke: `url(#pa-sh)`,
          strokeWidth: `3.5`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M86 12 L78 27`,
          stroke: `#111827`,
          strokeWidth: `7.5`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M46 87 L40 104 C 37 109, 22 108, 16 104 L18 97 C 27 97, 35 93, 40 84 Z`,
          fill: `url(#pa-ir)`,
          stroke: `#64748b`,
          strokeWidth: `1`,
        }),
        jsx(`path`, {
          d: `M22 101 h14 M24 98 h12`,
          stroke: `#94a3b8`,
          strokeWidth: `1.2`,
        }),
        jsx(`path`, {
          d: `M36 16 L80 92`,
          stroke: `url(#pa-sh)`,
          strokeWidth: `3.5`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M34 12 L42 27`,
          stroke: `#111827`,
          strokeWidth: `7.5`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M74 87 C 81 80, 99 83, 104 94 C 106 103, 93 108, 80 105 C 71 103, 69 93, 74 87 Z`,
          fill: `url(#pa-hd)`,
        }),
        jsx(`path`, {
          d: `M80 89 C 87 86, 97 88, 100 94`,
          stroke: `#fff`,
          strokeOpacity: `.55`,
          strokeWidth: `2`,
          fill: `none`,
          strokeLinecap: `round`,
        }),
      ],
    }),
    bolas: jsxs(Fragment, {
      children: [
        jsxs(`defs`, {
          children: [
            jsxs(`radialGradient`, {
              id: `bo-g`,
              cx: `.38`,
              cy: `.32`,
              r: `.75`,
              children: [
                jsx(`stop`, { offset: `0`, stopColor: `#ffffff` }),
                jsx(`stop`, { offset: `.7`, stopColor: `#eef2f8` }),
                jsx(`stop`, { offset: `1`, stopColor: `#c9d4e4` }),
              ],
            }),
            jsxs(`linearGradient`, {
              id: `bo-t`,
              x1: `0`,
              x2: `1`,
              children: [
                jsx(`stop`, { offset: `0`, stopColor: `#fcd34d` }),
                jsx(`stop`, { offset: `1`, stopColor: `#d97706` }),
              ],
            }),
          ],
        }),
        jsx(Sombra, { rx: 22 }),
        jsx(`path`, {
          d: `M50 88 h20 l-6 6 v12 l-4 4 l-4 -4 v-12 z`,
          fill: `url(#bo-t)`,
        }),
        jsx(`circle`, {
          cx: `60`,
          cy: `56`,
          r: `33`,
          fill: `url(#bo-g)`,
        }),
        jsx(`g`, {
          fill: `#b9c6d9`,
          opacity: `.75`,
          children: hoyuelos(60, 56, 33),
        }),
        jsx(`ellipse`, {
          cx: `47`,
          cy: `41`,
          rx: `11`,
          ry: `6.5`,
          fill: `#fff`,
          opacity: `.85`,
          transform: `rotate(-30 47 41)`,
        }),
      ],
    }),
    guantes: jsxs(Fragment, {
      children: [
        jsx(Sombra, { rx: 26 }),
        jsxs(`g`, {
          fill: `#ffffff`,
          stroke: `#cbd5e1`,
          strokeWidth: `1.5`,
          children: [
            jsx(`rect`, {
              x: `40`,
              y: `22`,
              width: `10`,
              height: `40`,
              rx: `5`,
            }),
            jsx(`rect`, {
              x: `51`,
              y: `14`,
              width: `10`,
              height: `46`,
              rx: `5`,
            }),
            jsx(`rect`, {
              x: `62`,
              y: `16`,
              width: `10`,
              height: `44`,
              rx: `5`,
            }),
            jsx(`rect`, {
              x: `73`,
              y: `25`,
              width: `9`,
              height: `36`,
              rx: `4.5`,
            }),
            jsx(`rect`, {
              x: `26`,
              y: `50`,
              width: `10`,
              height: `32`,
              rx: `5`,
              transform: `rotate(-35 31 66)`,
            }),
            jsx(`rect`, {
              x: `39`,
              y: `46`,
              width: `44`,
              height: `42`,
              rx: `11`,
            }),
          ],
        }),
        jsx(`path`, {
          d: `M50 50 v8 M61 48 v10 M72 50 v8`,
          stroke: `#e2e8f0`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
        }),
        jsx(`rect`, {
          x: `39`,
          y: `84`,
          width: `44`,
          height: `16`,
          rx: `4`,
          fill: `#0b2d6b`,
        }),
        jsx(`rect`, {
          x: `58`,
          y: `80`,
          width: `30`,
          height: `13`,
          rx: `6.5`,
          fill: `#2f6bff`,
        }),
        jsx(`circle`, {
          cx: `80`,
          cy: `86.5`,
          r: `2.5`,
          fill: `#fff`,
          opacity: `.8`,
        }),
      ],
    }),
    calzado: jsxs(Fragment, {
      children: [
        jsx(Sombra, { rx: 44 }),
        jsx(`path`, {
          d: `M16 80 C 16 63, 28 56, 42 56 L 58 53 C 65 62, 78 66, 92 68 L 104 71 C 111 73, 112 82, 109 86 H16 Z`,
          fill: `#fff`,
          stroke: `#cbd5e1`,
          strokeWidth: `1.5`,
        }),
        jsx(`path`, {
          d: `M22 60 C 26 56, 34 54, 42 56`,
          stroke: `#0b2d6b`,
          strokeWidth: `5`,
          strokeLinecap: `round`,
          fill: `none`,
        }),
        jsx(`path`, {
          d: `M36 76 C 56 70, 80 72, 100 77`,
          stroke: `#2f6bff`,
          strokeWidth: `4.5`,
          strokeLinecap: `round`,
          fill: `none`,
        }),
        jsx(`path`, {
          d: `M58 58 l6 5 M63 56 l6 6 M68 59 l5 5`,
          stroke: `#94a3b8`,
          strokeWidth: `2`,
          strokeLinecap: `round`,
        }),
        jsx(`rect`, {
          x: `13`,
          y: `84`,
          width: `99`,
          height: `11`,
          rx: `5.5`,
          fill: `#0b2d6b`,
        }),
        jsx(`path`, {
          d: `M26 95 l3 6 l3 -6 M50 95 l3 6 l3 -6 M74 95 l3 6 l3 -6 M96 95 l3 6 l3 -6`,
          fill: `#19d3ff`,
        }),
      ],
    }),
    ropa: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`linearGradient`, {
            id: `ro-g`,
            x1: `0`,
            y1: `0`,
            x2: `0`,
            y2: `1`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#14b8a6` }),
              jsx(`stop`, { offset: `1`, stopColor: `#0f766e` }),
            ],
          }),
        }),
        jsx(Sombra, { rx: 30 }),
        jsx(`path`, {
          d: `M36 28 L48 21 C 52 28, 68 28, 72 21 L84 28 L102 46 L91 58 L84 51 V102 H36 V51 L29 58 L18 46 Z`,
          fill: `url(#ro-g)`,
        }),
        jsx(`path`, {
          d: `M48 21 L60 37 L72 21 L66 18 L60 28 L54 18 Z`,
          fill: `#fff`,
        }),
        jsx(`rect`, {
          x: `58`,
          y: `32`,
          width: `4`,
          height: `18`,
          rx: `2`,
          fill: `#0d5e58`,
        }),
        jsx(`circle`, { cx: `60`, cy: `38`, r: `1.6`, fill: `#fff` }),
        jsx(`circle`, { cx: `60`, cy: `45`, r: `1.6`, fill: `#fff` }),
        jsx(`path`, {
          d: `M22 50 L30 59 M98 50 L90 59`,
          stroke: `#fff`,
          strokeWidth: `3`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M44 34 L44 98`,
          stroke: `#fff`,
          strokeOpacity: `.15`,
          strokeWidth: `6`,
        }),
      ],
    }),
    gorras: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`linearGradient`, {
            id: `go-g`,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `1`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#7c3aed` }),
              jsx(`stop`, { offset: `1`, stopColor: `#3b0f8c` }),
            ],
          }),
        }),
        jsx(Sombra, { rx: 40 }),
        jsx(`path`, {
          d: `M24 76 C 24 46, 42 30, 62 30 C 86 30, 98 50, 98 76 Z`,
          fill: `url(#go-g)`,
        }),
        jsx(`path`, {
          d: `M62 31 C 54 44, 52 60, 54 76 M62 31 C 72 44, 76 60, 76 76`,
          stroke: `#fff`,
          strokeOpacity: `.22`,
          strokeWidth: `1.5`,
          fill: `none`,
        }),
        jsx(`circle`, { cx: `62`, cy: `31`, r: `4`, fill: `#4c1d95` }),
        jsx(`path`, {
          d: `M18 76 C 42 71, 76 72, 112 82 C 106 92, 80 92, 18 82 Z`,
          fill: `#2e1065`,
        }),
        jsx(`path`, {
          d: `M30 60 C 34 52, 40 46, 48 44`,
          stroke: `#fff`,
          strokeOpacity: `.4`,
          strokeWidth: `3`,
          strokeLinecap: `round`,
          fill: `none`,
        }),
        jsx(`circle`, { cx: `66`, cy: `57`, r: `7`, fill: `#fff` }),
        jsx(`path`, {
          d: `M66 52 v10 M66 52 l5 2 l-5 2`,
          stroke: `#7c3aed`,
          strokeWidth: `1.6`,
          fill: `#7c3aed`,
        }),
      ],
    }),
    gps: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`linearGradient`, {
            id: `gp-s`,
            x1: `0`,
            y1: `0`,
            x2: `0`,
            y2: `1`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#065f46` }),
              jsx(`stop`, { offset: `1`, stopColor: `#022c22` }),
            ],
          }),
        }),
        jsx(Sombra, { rx: 22 }),
        jsx(`rect`, {
          x: `46`,
          y: `6`,
          width: `28`,
          height: `30`,
          rx: `7`,
          fill: `#1f2937`,
        }),
        jsx(`rect`, {
          x: `46`,
          y: `84`,
          width: `28`,
          height: `26`,
          rx: `7`,
          fill: `#1f2937`,
        }),
        jsx(`path`, {
          d: `M50 92 h20 M50 99 h20`,
          stroke: `#374151`,
          strokeWidth: `2`,
        }),
        jsx(`rect`, {
          x: `89`,
          y: `50`,
          width: `5`,
          height: `12`,
          rx: `2`,
          fill: `#94a3b8`,
        }),
        jsx(`circle`, {
          cx: `60`,
          cy: `60`,
          r: `31`,
          fill: `#0f172a`,
          stroke: `#cbd5e1`,
          strokeWidth: `4`,
        }),
        jsx(`circle`, {
          cx: `60`,
          cy: `60`,
          r: `25`,
          fill: `url(#gp-s)`,
        }),
        jsx(`path`, {
          d: `M50 70 V44`,
          stroke: `#fff`,
          strokeWidth: `2`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, { d: `M50 44 L62 48 L50 52 Z`, fill: `#f87171` }),
        jsx(`ellipse`, {
          cx: `54`,
          cy: `71`,
          rx: `9`,
          ry: `2.5`,
          fill: `#34d399`,
          opacity: `.7`,
        }),
        jsx(`text`, {
          x: `70`,
          y: `64`,
          textAnchor: `middle`,
          fill: `#fff`,
          fontFamily: `'Exo 2', sans-serif`,
          fontWeight: `800`,
          fontSize: `14`,
          children: `152`,
        }),
        jsx(`text`, {
          x: `70`,
          y: `73`,
          textAnchor: `middle`,
          fill: `#6ee7b7`,
          fontFamily: `Inter, sans-serif`,
          fontWeight: `700`,
          fontSize: `6`,
          children: `m`,
        }),
      ],
    }),
    carros: jsxs(Fragment, {
      children: [
        jsx(Sombra, { rx: 44 }),
        jsx(`path`, {
          d: `M30 20 L46 92`,
          stroke: `#334155`,
          strokeWidth: `5`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M24 18 h16`,
          stroke: `#111827`,
          strokeWidth: `8`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M40 66 L100 96 M44 84 L74 80`,
          stroke: `#334155`,
          strokeWidth: `4.5`,
          strokeLinecap: `round`,
        }),
        jsxs(`g`, {
          transform: `rotate(-24 66 60)`,
          children: [
            jsx(`rect`, {
              x: `54`,
              y: `30`,
              width: `24`,
              height: `54`,
              rx: `9`,
              fill: `#e5484d`,
            }),
            jsx(`rect`, {
              x: `57`,
              y: `56`,
              width: `18`,
              height: `20`,
              rx: `5`,
              fill: `#b91c1c`,
            }),
            jsx(`rect`, {
              x: `52`,
              y: `27`,
              width: `28`,
              height: `8`,
              rx: `4`,
              fill: `#111827`,
            }),
            jsx(`circle`, {
              cx: `60`,
              cy: `24`,
              r: `5`,
              fill: `#0b2d6b`,
            }),
            jsx(`circle`, {
              cx: `71`,
              cy: `23`,
              r: `4.5`,
              fill: `#94a3b8`,
            }),
          ],
        }),
        jsx(`circle`, { cx: `46`, cy: `94`, r: `14`, fill: `#111827` }),
        jsx(`circle`, { cx: `46`, cy: `94`, r: `6`, fill: `#cbd5e1` }),
        jsx(`circle`, { cx: `100`, cy: `98`, r: `8`, fill: `#111827` }),
        jsx(`circle`, {
          cx: `100`,
          cy: `98`,
          r: `3.5`,
          fill: `#cbd5e1`,
        }),
      ],
    }),
    bolsas: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`linearGradient`, {
            id: `bl-g`,
            x1: `0`,
            x2: `1`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#f43f5e` }),
              jsx(`stop`, { offset: `1`, stopColor: `#9f1239` }),
            ],
          }),
        }),
        jsx(Sombra, { rx: 30 }),
        jsx(`path`, {
          d: `M44 70 L30 106 M74 70 L90 106`,
          stroke: `#64748b`,
          strokeWidth: `3.5`,
          strokeLinecap: `round`,
        }),
        jsx(`circle`, { cx: `48`, cy: `26`, r: `8`, fill: `#0b2d6b` }),
        jsx(`rect`, {
          x: `57`,
          y: `16`,
          width: `9`,
          height: `15`,
          rx: `2`,
          fill: `#cbd5e1`,
        }),
        jsx(`circle`, { cx: `72`, cy: `25`, r: `7`, fill: `#1e3a8a` }),
        jsx(`rect`, {
          x: `40`,
          y: `34`,
          width: `40`,
          height: `70`,
          rx: `13`,
          fill: `url(#bl-g)`,
        }),
        jsx(`rect`, {
          x: `38`,
          y: `31`,
          width: `44`,
          height: `9`,
          rx: `4.5`,
          fill: `#111827`,
        }),
        jsx(`rect`, {
          x: `45`,
          y: `62`,
          width: `30`,
          height: `26`,
          rx: `7`,
          fill: `#881337`,
        }),
        jsx(`path`, {
          d: `M49 70 h22`,
          stroke: `#fda4af`,
          strokeWidth: `2`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M80 44 C 96 54, 96 82, 80 92`,
          stroke: `#111827`,
          strokeWidth: `4`,
          fill: `none`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M46 44 V96`,
          stroke: `#fff`,
          strokeOpacity: `.2`,
          strokeWidth: `4`,
          strokeLinecap: `round`,
        }),
      ],
    }),
    junior: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`radialGradient`, {
            id: `ju-g`,
            cx: `.38`,
            cy: `.32`,
            r: `.75`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#ffffff` }),
              jsx(`stop`, { offset: `.7`, stopColor: `#f1f5f9` }),
              jsx(`stop`, { offset: `1`, stopColor: `#cbd5e1` }),
            ],
          }),
        }),
        jsx(Sombra, { rx: 26 }),
        jsx(`path`, {
          d: `M96 18 l3 7 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1 z`,
          fill: `#facc15`,
        }),
        jsx(`path`, {
          d: `M20 34 l2 4 l4 1 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -1 z`,
          fill: `#fb923c`,
        }),
        jsx(`circle`, {
          cx: `60`,
          cy: `66`,
          r: `30`,
          fill: `url(#ju-g)`,
        }),
        jsx(`g`, {
          fill: `#cbd5e1`,
          opacity: `.7`,
          children: hoyuelos(60, 66, 30, 7.5, 2),
        }),
        jsx(`path`, {
          d: `M32 50 C 34 30, 50 24, 62 24 C 76 24, 88 32, 88 48 Z`,
          fill: `#2f6bff`,
        }),
        jsx(`path`, {
          d: `M84 46 C 94 46, 102 50, 104 54 C 96 55, 88 52, 84 50 Z`,
          fill: `#1d4ed8`,
        }),
        jsx(`circle`, { cx: `61`, cy: `25`, r: `3`, fill: `#1d4ed8` }),
        jsx(`ellipse`, {
          cx: `51`,
          cy: `64`,
          rx: `3.5`,
          ry: `5`,
          fill: `#0b2d6b`,
        }),
        jsx(`ellipse`, {
          cx: `69`,
          cy: `64`,
          rx: `3.5`,
          ry: `5`,
          fill: `#0b2d6b`,
        }),
        jsx(`circle`, { cx: `52`, cy: `62`, r: `1.2`, fill: `#fff` }),
        jsx(`circle`, { cx: `70`, cy: `62`, r: `1.2`, fill: `#fff` }),
        jsx(`path`, {
          d: `M50 76 C 55 83, 65 83, 70 76`,
          stroke: `#0b2d6b`,
          strokeWidth: `3`,
          fill: `none`,
          strokeLinecap: `round`,
        }),
        jsx(`circle`, {
          cx: `44`,
          cy: `73`,
          r: `4`,
          fill: `#fda4af`,
          opacity: `.7`,
        }),
        jsx(`circle`, {
          cx: `76`,
          cy: `73`,
          r: `4`,
          fill: `#fda4af`,
          opacity: `.7`,
        }),
      ],
    }),
    entrenamiento: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`radialGradient`, {
            id: `en-g`,
            cx: `.5`,
            cy: `.4`,
            r: `.7`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#4ade80` }),
              jsx(`stop`, { offset: `1`, stopColor: `#15803d` }),
            ],
          }),
        }),
        jsx(`ellipse`, {
          cx: `60`,
          cy: `88`,
          rx: `50`,
          ry: `18`,
          fill: `url(#en-g)`,
        }),
        jsx(`ellipse`, {
          cx: `60`,
          cy: `88`,
          rx: `50`,
          ry: `18`,
          fill: `none`,
          stroke: `#166534`,
          strokeWidth: `1.5`,
        }),
        jsx(`path`, {
          d: `M36 92 C 48 86, 62 84, 74 86`,
          stroke: `#fff`,
          strokeWidth: `1.8`,
          strokeDasharray: `3 4`,
          fill: `none`,
        }),
        jsx(`ellipse`, {
          cx: `78`,
          cy: `86`,
          rx: `7`,
          ry: `3`,
          fill: `#052e16`,
        }),
        jsx(`path`, {
          d: `M78 86 V22`,
          stroke: `#e2e8f0`,
          strokeWidth: `3`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M78 22 C 88 22, 94 28, 104 26 L104 42 C 94 44, 88 38, 78 40 Z`,
          fill: `#ef4444`,
        }),
        jsx(`path`, {
          d: `M20 100 L56 74`,
          stroke: `#f97316`,
          strokeWidth: `3.5`,
          strokeLinecap: `round`,
        }),
        jsx(`circle`, {
          cx: `34`,
          cy: `92`,
          r: `6.5`,
          fill: `#fff`,
          stroke: `#cbd5e1`,
        }),
      ],
    }),
    accesorios: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`linearGradient`, {
            id: `ac-m`,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `1`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#fde68a` }),
              jsx(`stop`, { offset: `1`, stopColor: `#b45309` }),
            ],
          }),
        }),
        jsx(Sombra, { rx: 36 }),
        [
          [`#f5b642`, -24, 34],
          [`#e5484d`, -6, 48],
          [`#2f6bff`, 12, 62],
          [`#22c55e`, 28, 76],
        ].map(([e, t, n]) =>
          jsxs(
            `g`,
            {
              transform: `translate(${n} 22) rotate(${t})`,
              children: [
                jsx(`ellipse`, {
                  cx: `0`,
                  cy: `0`,
                  rx: `9`,
                  ry: `3`,
                  fill: e,
                }),
                jsx(`path`, {
                  d: `M-8 1 C -4 4, -3 8, -2.5 12 V62 L0 70 L2.5 62 V12 C 3 8, 4 4, 8 1 Z`,
                  fill: e,
                }),
                jsx(`path`, {
                  d: `M-1 14 V60`,
                  stroke: `#fff`,
                  strokeOpacity: `.4`,
                  strokeWidth: `1.5`,
                }),
              ],
            },
            e,
          ),
        ),
        jsx(`circle`, {
          cx: `86`,
          cy: `84`,
          r: `17`,
          fill: `url(#ac-m)`,
        }),
        jsx(`circle`, {
          cx: `86`,
          cy: `84`,
          r: `12`,
          fill: `none`,
          stroke: `#92400e`,
          strokeWidth: `1.5`,
          strokeOpacity: `.6`,
        }),
        jsx(`path`, {
          d: `M82 92 V76 L92 79 L82 82`,
          stroke: `#78350f`,
          strokeWidth: `2`,
          fill: `#78350f`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
    taller: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`linearGradient`, {
            id: `ta-w`,
            x1: `0`,
            x2: `1`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#f1f5f9` }),
              jsx(`stop`, { offset: `1`, stopColor: `#94a3b8` }),
            ],
          }),
        }),
        jsx(Sombra, { rx: 34 }),
        jsxs(`g`, {
          transform: `translate(58 58) rotate(38)`,
          children: [
            jsx(`path`, {
              d: `M-2 38 V58`,
              stroke: `#cbd5e1`,
              strokeWidth: `4`,
              strokeLinecap: `round`,
            }),
            jsx(`rect`, {
              x: `-10`,
              y: `-42`,
              width: `20`,
              height: `82`,
              rx: `9`,
              fill: `#111827`,
            }),
            Array.from({ length: 9 }, (e, t) =>
              jsx(
                `path`,
                {
                  d: `M-8 ${-32 + t * 8} L8 ${-28 + t * 8}`,
                  stroke: `#374151`,
                  strokeWidth: `2`,
                },
                t,
              ),
            ),
            jsx(`rect`, {
              x: `-10`,
              y: `-42`,
              width: `20`,
              height: `9`,
              rx: `4`,
              fill: `#ef4444`,
            }),
          ],
        }),
        jsxs(`g`, {
          transform: `translate(64 62) rotate(-40)`,
          children: [
            jsx(`path`, {
              d: `M-5 -20 V36 a5 5 0 0 0 10 0 V-20 C 14 -24, 16 -38, 8 -44 L5 -34 H-5 L-8 -44 C -16 -38, -14 -24, -5 -20 Z`,
              fill: `url(#ta-w)`,
              stroke: `#64748b`,
              strokeWidth: `1.2`,
            }),
            jsx(`circle`, {
              cx: `0`,
              cy: `30`,
              r: `2.5`,
              fill: `#64748b`,
            }),
          ],
        }),
      ],
    }),
    club: jsxs(Fragment, {
      children: [
        jsx(`defs`, {
          children: jsxs(`linearGradient`, {
            id: `cl-s`,
            x1: `0`,
            y1: `0`,
            x2: `0`,
            y2: `1`,
            children: [
              jsx(`stop`, { offset: `0`, stopColor: `#fde68a` }),
              jsx(`stop`, { offset: `1`, stopColor: `#d97706` }),
            ],
          }),
        }),
        jsx(Sombra, { rx: 30 }),
        jsx(`path`, {
          d: `M36 28 L48 21 C 52 28, 68 28, 72 21 L84 28 L102 46 L91 58 L84 51 V102 H36 V51 L29 58 L18 46 Z`,
          fill: `#fff`,
          stroke: `#cbd5e1`,
          strokeWidth: `1.5`,
        }),
        jsx(`path`, {
          d: `M48 21 L60 37 L72 21 L66 18 L60 28 L54 18 Z`,
          fill: `#0b2d6b`,
        }),
        jsx(`path`, {
          d: `M22 50 L30 59 M98 50 L90 59`,
          stroke: `#0b2d6b`,
          strokeWidth: `3`,
          strokeLinecap: `round`,
        }),
        jsx(`path`, {
          d: `M66 50 h18 v10 c 0 8, -5 12, -9 14 c -4 -2, -9 -6, -9 -14 Z`,
          fill: `url(#cl-s)`,
          stroke: `#92400e`,
          strokeWidth: `1`,
        }),
        jsx(`path`, {
          d: `M73 70 V54 L80 56.5 L73 59`,
          stroke: `#0b2d6b`,
          strokeWidth: `1.6`,
          fill: `#0b2d6b`,
          strokeLinejoin: `round`,
        }),
        jsx(`path`, {
          d: `M36 92 H84`,
          stroke: `#0b2d6b`,
          strokeWidth: `3`,
        }),
      ],
    }),
};
const COLORES = {
    palos: `#dbe7ff`,
    bolas: `#e0f2fe`,
    guantes: `#e2e8f0`,
    calzado: `#e0e7ff`,
    ropa: `#ccfbf1`,
    gorras: `#ede9fe`,
    gps: `#d1fae5`,
    carros: `#fef3c7`,
    bolsas: `#ffe4e6`,
    junior: `#fef9c3`,
    entrenamiento: `#dcfce7`,
    accesorios: `#ffedd5`,
    taller: `#e4e4e7`,
    club: `#fdf2d0`,
  };
export default function IconoSeccion({ id: e }) {
  return jsx(`span`, {
    className: `sec-ico`,
    style: { "--sec": COLORES[e] || `#e8f0ff` },
    children: jsx(`svg`, {
      viewBox: `0 0 120 120`,
      "aria-hidden": `true`,
      children: DIBUJOS[e] || DIBUJOS.accesorios,
    }),
  });
}
