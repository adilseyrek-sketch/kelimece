# KELİMECE – Android-App

Dieses Projekt verpackt das Spiel in eine Android-App. Die APK wird kostenlos in der Cloud
(GitHub Actions) gebaut, du brauchst weder Android Studio noch einen Computer mit viel Software.

## APK bekommen (einmalig ca. 15 Minuten)

1. **ZIP entpacken.** Der Ordner `.github` ist versteckt (Mac: im Finder `Cmd + Shift + .` drücken,
   Windows: Ansicht → „Ausgeblendete Elemente“).
2. Auf **github.com** einloggen → oben rechts **+ → New repository**. Name z. B. `kelimece`,
   **Private** wählen, nichts weiter anhaken, **Create repository**.
3. Auf der leeren Seite auf **„uploading an existing file“** klicken. Den **gesamten Inhalt** des
   entpackten Ordners (`www`, `assets`, `scripts`, `.github`, `package.json`, `package-lock.json`,
   `capacitor.config.json`, `kelimece-debug.keystore`, `.gitignore`, `README.md`) ins Browserfenster ziehen
   → unten **Commit changes**.
   - *Kam `.github` nicht mit?* → **Add file → Create new file**, als Namen
     `.github/workflows/build-apk.yml` eintippen (die Schrägstriche erzeugen die Ordner), den Inhalt der
     gleichnamigen Datei einfügen, **Commit**.
4. Reiter **Actions**. Falls gefragt: „I understand my workflows, go ahead and enable them“.
   Links **APK bauen** → **Run workflow** (grau/grün) → **Run workflow**.
   (Der Bau startet auch bei jedem weiteren Upload automatisch.)
5. Nach etwa 5–10 Minuten erscheint ein grüner Haken. Auf den Lauf klicken → unten unter **Artifacts**
   **KELIMECE-apk** herunterladen → entpacken → `KELIMECE.apk`.
6. Aufs Handy übertragen (E-Mail, Cloud-Ordner, Kabel), antippen und installieren. Android fragt einmal nach
   „Installation aus unbekannten Quellen“ für die App, mit der du die Datei öffnest, erlauben.
   Eine Play-Protect-Warnung („nicht verifiziert“) kommt, weil die App nicht aus dem Play Store stammt:
   **Trotzdem installieren**.

## Wird der Lauf rot?

Auf den roten Lauf klicken → den fehlgeschlagenen Schritt aufklappen → die Fehlermeldung kopieren
und an Claude schicken.

## Spiel später ändern

Wenn das Spiel angepasst wurde: im Repository `www/index.html` durch die neue Datei ersetzen
(Datei öffnen → Stift-Symbol → alten Inhalt ersetzen, oder neu hochladen). Der Bau startet automatisch.
Die neue APK lässt sich **über die alte installieren**, Name und Statistik bleiben erhalten
(dafür sorgt der feste Schlüssel `kelimece-debug.keystore`).

## Wichtig zu wissen

- **App-Kennung** (`appId` in `capacitor.config.json`): `com.kelimece.game`. Vor einer
  Veröffentlichung im Play Store festlegen, danach nicht mehr änderbar.
- Diese APK ist für dich und Bekannte gedacht. Für den **Google Play Store** braucht es zusätzlich einen
  Release-Build (App Bundle) mit eigenem, geheimem Schlüssel, ein Entwicklerkonto (einmalig 25 $)
  und eine Datenschutzerklärung. Das lässt sich später ergänzen.
- Der Schlüssel in diesem Repository ist nur ein Debug-Schlüssel und kein Geheimnis.
- Bei kommerzieller Nutzung die Lizenz des Wörterbuchs (TDK) prüfen.
