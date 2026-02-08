# VeRA-BI Corporate Design · Kurz-Styleguide (v1)

Dieses Dokument beschreibt den Stil der Seite „VeRA-BI – Datengestützte Entscheidungen für bessere Pflege“ und übersetzt ihn in wiederverwendbare Tokens & Komponenten.

## 1) Markenwirkung
- **Tonality:** modern, vertrauenswürdig, datengetrieben, „Analytics Platform“
- **Look:** helle Flächen, viel „Air“, weiche Schatten, runde Ecken, dezente Glas-/Blur-Effekte
- **Akzente:** Brand-Gradient (Blau → Grün) für Highlights, ansonsten Slate-Neutrals

## 2) Farben
### Brand
- Primary: `#1E40AF` (Brand Blue)
- Secondary: `#274BB8` (Brand Blue 2)
- Accent: `#00AA66` (Brand Green)
- Gradient: `linear-gradient(135deg, blue, green)`

### Modul-/Akzentfarben
`#10B981` Grün · `#8B5CF6` Violett · `#F59E0B` Amber · `#06B6D4` Cyan · `#EF4444` Rot · `#F472B6` Rose

### Neutrals (Slate)
`#F8FAFC` bis `#0F172A` (siehe `assets/css/vera-tokens.css`)

## 3) Typografie
- Schrift: **Inter**
- Basisgröße: 17px (Original ist für größere Displays ausgelegt)
- Gewichtungen: 400–900 (Empfehlung: keine „950“ verwenden, sondern 900)

## 4) Layoutprinzipien
- Dashboard-Shell: **Sidebar + Main** (Default 35% / 65%)
- **Fixed Header + Fixed Footer** (mit 5px Abstand zu den animierten Farbbalken)
- Responsiv: ab ~900px einspaltig (Sidebar wird oben)

## 5) Komponenten
- **Pill:** runder Button/Status-Container (`vera-pill`)
- **Chip:** kleiner Badge (`vera-chip`)
- **Panel:** Card mit Header/Body (`vera-panel`)
- **Primary Button:** Gradient Blau (`vera-btn`)
- **Secondary Button:** neutral/outline (`vera-btn--secondary`)
- **Toast:** leichter, dunkler Hinweis unten mittig (`vera-toast`)

## 6) Do / Don’t
✅ Do
- viel Weißraum
- Akzentfarben nur für „Highlights“/Status
- Icons sparsam, aber klar
- Charts in „Panels“ mit leicht transparentem Plot-Hintergrund

❌ Don’t
- zu viele konkurrierende Akzentfarben auf einem Screen
- harte Kanten, schwere dunkle Flächen
- zu kleine Schrift / zu enge Abstände (Stil ist „großzügig“)

## 7) Subsite-Start
Nutze `subsite-template.html` und passe nur:
- Title/Heading
- Navigation links
- Page-spezifische Panels/Charts
