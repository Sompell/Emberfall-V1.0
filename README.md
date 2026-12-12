# ✦ Emberfall — The Last Rune

**Version 1.1 · Fantasy platformer · MIT · Offline**

Ein kleiner, eigenständiger 2D-Fantasy-Plattformer im Retro-Stil. Die letzte Rune wurde gestohlen. Als junger Runenritter durchquerst du den Flüsterwald, die Kristallruinen und die Aschenzitadelle, um den Aschenkönig zu bezwingen.

## Spielen / Play

1. Lade das Repository als ZIP herunter (GitHub: **Code → Download ZIP**).
2. Entpacke die Dateien.
3. Öffne `index.html` in einem aktuellen Browser (Chrome, Firefox, Edge oder Safari).

Kein Konto, keine Installation, kein Internet, kein Build nötig. Auf einem Smartphone die Dateien über einen Browser/Host öffnen; der Dateivorschaumodus mancher Mobilgeräte führt kein JavaScript aus. Querformat wird empfohlen. Alternativ kann das Repository über GitHub Pages veröffentlicht werden (Settings → Pages → Deploy from a branch → main / root).

| Aktion | Steuerung |
|---|---|
| Laufen | A / D oder Pfeiltasten |
| Springen | Leertaste, W oder ↑ (halten für höheren Sprung) |
| Schwert | X |
| Pause | P / Escape |
| Neues Spiel | R |
| Mobil | Bildschirmtasten |

## Mobil spielen (iPhone / Android)

- Öffne die [Webversion](https://sompell.github.io/Emberfall-V1.0/) in Safari oder Chrome, sobald GitHub Pages aktiviert ist.
- Im Querformat stehen die Lauftasten links und die Angriffs- und Sprungtasten rechts. Hochformat funktioniert ebenfalls.
- Du kannst mehrere Tasten gleichzeitig halten, etwa rechts laufen und springen. Pause und Ton sind auch im Querformat erreichbar.
- Für einen Link auf dem Startbildschirm: Safari → Teilen → Zum Home-Bildschirm; Chrome → Menü → Zum Startbildschirm hinzufügen.
- Falls die Webversion noch nicht erreichbar ist, muss der Repository-Inhaber unter Settings → Pages die Veröffentlichung von `main` / `(root)` aktivieren. Eine lokale HTML-Datei muss in einem Browser geöffnet werden; die Dateivorschau auf iOS ist kein vollwertiger Browser.

## Features

- Drei handgebaute Level mit verschiedenen Farbstimmungen und Parallax-Hintergründen.
- Kristalle, Punkte, drei Herzen, Heilung und Wegsteine als Checkpoints.
- Drei Gegnertypen: Schleim, Irrlicht und Wächter. Von oben treffen oder das Schwert verwenden.
- Finaler Boss mit acht Lebenspunkten, Sturmangriff, Feuerwellen und einer schnelleren zweiten Phase. Greife ihn in der Erholungsphase an (Anzeige „VERWUNDBAR“).
- Originale, im Canvas gezeichnete Grafik und synthetische Soundeffekte; keine fremden Bilder, Musik oder Markenfiguren.
- Tastatur- und Touch-Steuerung, Pause und Neustart. Keine Telemetrie oder externen Abhängigkeiten.

## Projektstruktur

- `index.html`: Oberfläche, Menü, Canvas und CSS.
- `game.js`: Leveldaten, Eingabe, Physik, Kollisionsprüfung, Gegner, Boss, Audio und Rendering.
- `LICENSE`: MIT-Lizenz.
- `tests/logic.cjs`: automatisierter Logiktest mit Node.js (ohne Abhängigkeiten).
- `tests/smoke.py`: optionaler Browser-Smoke-Test (Python + Playwright + Chromium).

## Entwicklung

Die Level stehen im Array `maps`, die Farben in `themes`. Die Simulation läuft mit 120 festen Schritten pro Sekunde, die Darstellung mit `requestAnimationFrame`. Änderungen an den Leveln sollten auf erreichbare Sprünge, sichere Checkpoints und Kollisionsverhalten getestet werden.

Logiktest: `node tests/logic.cjs`. Dieser prüft unter anderem alle 12 Abgründe und den Boss; der Browser-Smoke-Test ist zusätzlich für echte Eingabe und Darstellung gedacht.

Optional: `python -m http.server 8000` im Projektordner starten und `http://localhost:8000` aufrufen. Für den Smoke-Test `pip install playwright`, `playwright install chromium` und `python tests/smoke.py` ausführen. Falls ein System-Chromium installiert ist, kann `CHROMIUM_PATH` gesetzt werden.

Fehlerberichte und Pull Requests sind willkommen. Bitte Reproduktionsschritte und Browser angeben.

## Lizenz

MIT — siehe LICENSE. Die Spielmechanik ist von klassischen Jump'n'Runs inspiriert, verwendet aber ausschließlich eigene Figuren, Level und Grafik. Keine Verbindung zu Nintendo.
