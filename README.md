# Agrar Atlas

Auswertung der EU-Agrarzahlungen 2024 & 2025 nach Empfängern, Gebieten und Maßnahmencodes –
als installierbare Web-App für iPhone, iPad, Android und PC, nach dem ersten Laden auch offline nutzbar.

**App öffnen:** https://elias1173.github.io/AgrarAtlas/

Die Datendatei `daten.bin` ist mit AES-256 verschlüsselt; zum Öffnen wird ein Passwort benötigt.
Datenquelle: agrarzahlungen.de (Haushaltsjahre 2024 und 2025).

## Aktualisieren
Neue `daten.bin` bzw. `index.html` hochladen und in `sw.js` die Zeile `const VERSION='agraratlas-v1';` hochzählen.
