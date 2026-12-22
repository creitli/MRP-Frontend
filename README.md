MediaRate Web – Frontend für die Media Ratings Platform (MRP)

Single-Page-Webanwendung in TypeScript für die REST-API der Media Ratings Platform. 
ITP-Projekt (kommissionelle Prüfung), WS 2026/27 – Csaba Reitli.

Frontend (dieses Projekt): https://github.com/creitli/MRP-Frontend
Backend (SWEN1, nicht Teil dieses Projekts): https://github.com/creitli/MRP

Funktionen
- Registrierung, Login und Logout (Token-basiert)
- Übersicht aller Medien als Karten
- Suche nach Titel, Filter nach Typ, Sortierung nach Titel oder Erscheinungsjahr
- Medien anlegen, bearbeiten und löschen (nur eigene Einträge; das Backend prüft die Berechtigung)
- Medien bewerten (1–5 Sterne, Durchschnitt) und als Favorit markieren 
    – derzeit über einen Mock-Service, da das Backend diese Endpunkte erst zur MRP-Endabgabe bekommt (siehe docs/architecture.md)


Voraussetzungen
- Node.js (inkl. npm) – nur für den TypeScript-Compiler
- Ein Webserver für statische Dateien, z. B. die VS-Code-Erweiterung Live Server
- Das laufende MRP-Backend inkl. PostgreSQL in Docker (Anleitung im Backend-Repository)



Starten

1. Backend und Datenbank starten (im Backend-Repository):

bash
docker compose up -d
dotnet run --project src/Backend

Das Backend läuft auf http://localhost:8080.

2. Frontend bauen:

bash
npm install        # installiert TypeScript lokal
npm run build      # kompiliert src/ nach dist/

Während der Entwicklung stattdessen npm run watch (kompiliert bei jeder Änderung neu).

3. index.html mit Live Server öffnen (Rechtsklick → „Open with Live Server“).

dist/ und node_modules/ sind nicht im Repository und werden mit den Befehlen oben erzeugt.

Testdaten

Im Backend-Repository legt tests/seed.sh zwei Benutzer und acht Medien an:

Benutzer	Passwort
user1	pass123
user2	pass456


Projektstruktur
├── index.html               Einstiegsseite, lädt Bootstrap und dist/main.js
├── css/styles.css
├── src/
│   ├── main.ts              Router (Hash-basiert) mit Zugangsschutz
│   ├── types.ts             Typen der API-Daten (MediaEntry, MediaInput, …)
│   ├── API/
│   │   ├── APIService.ts    alle Aufrufe an das echte Backend
│   │   └── MockService.ts   Bewertungen und Favoriten (localStorage)
│   ├── state/
│   │   └── StateManager.ts  Token und Benutzername im localStorage
│   └── views/               Welcome, Login, Register, MediaList, MediaForm
└── docs/                    Anforderungen, Architektur, Projektbericht, Tests


Dokumentation
docs/requirements.md – Anforderungen (User Stories, Priorisierung, Umsetzungsstand)
docs/architecture.md – Architektur und Entwurfsentscheidungen
docs/project-report.md – Sprints, Probleme und Lösungen, Zeitaufwand
docs/test-cases.md – manuelle Testfälle 
