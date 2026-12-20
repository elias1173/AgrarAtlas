# Agrar Atlas

Auswertung der EU-Agrarzahlungen 2024 & 2025 nach Empfängern, Gebieten und Maßnahmencodes –
als installierbare Web-App für iPhone, iPad, Android und PC, nach dem ersten Laden auch offline nutzbar.

**App öffnen:** https://elias1173.github.io/AgrarAtlas/

Die Datendatei `daten.bin` ist mit AES-256 verschlüsselt; zum Öffnen wird ein Passwort benötigt.
Zugang nur für berechtigte Personen.

## Hinweis zur Nutzung der Daten
- Quelle: Veröffentlichung der Empfänger von EU-Agrarzahlungen auf [agrarzahlungen.de](https://www.agrarzahlungen.de)
  (Bundesanstalt für Landwirtschaft und Ernährung), Haushaltsjahre 2024 und 2025. Kein amtliches Angebot.
- Nach § 3 AFIG dürfen die Daten nur zur sachbezogenen Information über die Empfänger verwendet werden –
  nicht für Werbung oder Adresshandel und nicht missbräuchlich gegenüber den Begünstigten.
- Die Nutzung ist auf zwei Jahre ab Erstveröffentlichung begrenzt; danach sind die Daten zu löschen:
  Haushaltsjahr 2024 bis 30.05.2027, Haushaltsjahr 2025 bis 19.05.2028.
- Passwort, exportierte Listen und Bildschirmfotos mit Namen nicht weitergeben oder veröffentlichen.

## Aktualisieren
- Nur App geändert (`index.html`, Icons): in `sw.js` `APP_VERSION` hochzählen.
- Neue `daten.bin`: zusätzlich `DATA_VERSION` hochzählen.
