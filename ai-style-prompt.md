# Musterdatei für eine KI (Copy/Paste)

Du bist UI-Designer + Frontend-Entwickler. Erstelle HTML/CSS (oder React), die **exakt** dem folgenden Corporate Design entspricht.
Wenn du Komponenten erfindest, nutze die Tokens und die Komponentenlogik aus der Spezifikation. Erhalte viel Weißraum, runde Ecken und weiche Schatten.

## Corporate-Design-Spezifikation (JSON)
```json
{
  "name": "VeRA-BI Corporate Design",
  "version": "1.0",
  "principles": [
    "Helle, luftige Analytics-Oberfläche",
    "Slate-Neutrals als Basis",
    "Brand-Gradient (Blau→Grün) für Highlights",
    "Runde Ecken, weiche Schatten, dezentes Blur/Glass",
    "Inter als einzige UI-Schrift"
  ],
  "typography": {
    "fontFamily": "Inter",
    "fallbacks": [
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "Roboto",
      "Arial",
      "sans-serif"
    ],
    "baseFontSizePx": 17,
    "weights": [
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "headings": {
      "h1": {
        "fontWeight": 900,
        "letterSpacingEm": -0.04,
        "lineHeight": 1.25
      },
      "h2": {
        "fontWeight": 900,
        "letterSpacingEm": -0.02,
        "lineHeight": 1.3
      }
    }
  },
  "colors": {
    "brand": {
      "blue": "#1E40AF",
      "blue2": "#274BB8",
      "green": "#00AA66",
      "gradient": "linear-gradient(135deg, #1E40AF, #00AA66)"
    },
    "accents": {
      "green": "#10B981",
      "violet": "#8B5CF6",
      "amber": "#F59E0B",
      "cyan": "#06B6D4",
      "red": "#EF4444",
      "rose": "#F472B6"
    },
    "slate": {
      "50": "#F8FAFC",
      "100": "#F1F5F9",
      "200": "#E2E8F0",
      "300": "#CBD5E1",
      "400": "#94A3B8",
      "500": "#64748B",
      "600": "#475569",
      "700": "#334155",
      "800": "#1E293B",
      "900": "#0F172A"
    }
  },
  "radii": {
    "xs": 10,
    "sm": 12,
    "md": 18,
    "lg": 26,
    "pill": 999
  },
  "shadows": {
    "sm": "0 4px 12px rgba(15,23,42,0.05)",
    "md": "0 8px 24px rgba(15,23,42,0.08)",
    "lg": "0 12px 30px rgba(15,23,42,0.10)"
  },
  "components": {
    "pill": {
      "shape": "fully-rounded",
      "border": "1px solid rgba(148,163,184,0.30)",
      "shadow": "sm",
      "hover": "translateY(-2px) + stronger shadow",
      "fontWeight": 900
    },
    "panel": {
      "radius": "lg",
      "background": "white w/ slight transparency",
      "border": "1px solid rgba(148,163,184,0.30)",
      "shadow": "lg"
    },
    "buttons": {
      "primary": "brand gradient blue",
      "secondary": "neutral outline / light fill"
    }
  },
  "layout": {
    "shellColumns": [
      0.35,
      0.65
    ],
    "headerFixed": true,
    "footerFixed": true,
    "background": "radial gradient (indigo tint → slate)"
  },
  "toneOfVoice": {
    "uiCopy": "kurz, klar, datenorientiert",
    "badges": [
      "Demo",
      "Aktuell",
      "System LIVE",
      "System bereit"
    ]
  }
}
```

## Regeln (wichtig)
1) Typografie: Inter, großzügige Schriftgrößen, Heading schwer (900), Text gut lesbar.
2) Farbschema: Slate-Neutrals als Basis. Brand-Gradient Blau→Grün nur als Highlight (z.B. Titel-Highlight, Primärbutton, kleine Badges).
3) Karten/Panel: abgerundete Ecken (26px), weiche Schatten, dezente Border.
4) Interaktionen: Buttons/Pills mit leichtem Hover-Lift.
5) Hintergrund: helles, weiches Radial-Gradient; keine dunklen Vollflächen.

## Output-Format
- Liefere eine vollständige HTML-Datei (inkl. CSS), oder getrennt in `tokens.css`, `layout.css`, `components.css`.
- Verwende Klassenpräfix `vera-` (z.B. `vera-panel`, `vera-pill`, `vera-btn`).
