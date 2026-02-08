# VeRA-BI · Unterseiten-Paket (Ruhrgebiet + Städte)

Dieses Paket enthält fertige **Unterseiten-Dateien** (HTML) im VeRA-BI Corporate Design.

## Enthaltene Regionen
- Ruhrgebiet (`ruhrgebiet`)
- Bochum (`bochum`)
- Dortmund (`dortmund`)
- Castrop-Rauxel (`castrop-rauxel`)
- Gelsenkirchen (`gelsenkirchen`)
- Lünen (`luenen`)
- Kamen (`kamen`)
- Herne (`herne`) *(Bonus: steht in deiner `index.htm` als Region, damit keine Links brechen)*

## Enthaltene Module (Dateinamens-Präfix)
Die Dateinamen folgen exakt der Logik aus deiner `index.htm`:
`m.title.toLowerCase() + "-" + currentRegion + ".html"`【1†index.htm†L57-L60】

Module:
- demografiecheck
- pflegeradar
- versorgungsatlas
- kostenkompass
- sozialraumscan
- standortfinder

## Was du tun musst
1. Alles aus diesem ZIP in denselben Ordner wie deine `index.htm` entpacken
2. Sicherstellen, dass der Ordner `assets/` neben den HTML-Dateien liegt
3. Auf der Startseite `index.htm` per Doppelklick ein Modul öffnen (wie bisher)

## Hinweis zu Castrop
In der `index.htm` heißt die Region-ID **`castrop-rauxel`**【1†index.htm†L17-L20】  
(daher heißt die Datei z.B. `demografiecheck-castrop-rauxel.html`).

## Schnelltest
Öffne z.B.:
- `demografiecheck-ruhrgebiet.html`
- `kostenkompass-dortmund.html`
- `standortfinder-luenen.html`

Viel Spaß beim Weiterbauen – die Seiten sind bewusst als „saubere Vorlage“ gehalten.
