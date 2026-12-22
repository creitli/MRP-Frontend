Projektbericht – MediaRate Web

Einzelprojekt (kommissionelle Prüfung ITP), 02.12.–22.12.2026 · Csaba Reitli

1. Vorgehen

Das Projekt wurde in drei Sprints umgesetzt. Der Fortschritt ist in der Git-History nachvollziehbar; technische Entscheidungen wurden laufend in Notizen festgehalten (Grundlage dieser Dokumentation). Gearbeitet wurde auf dem Branch develop, abgeschlossene Stände wurden nach master übernommen.

2. Sprints
Sprint 1 (03.–09.12.) – Planung und Grundlagen

Geplant: Anforderungen, API-Vertrag, Projekt-Setup, Testdaten.

Ergebnis:

Projektbeschreibung abgegeben (02.12.)
Als API-Vertrag dient die Postman-Collection der LV (Routen und JSON-Formate).
Die Backend-Endpunkte für Benutzer und Medien entstanden parallel für die SWEN1-Zwischenabgabe (09.12.).

Review: Das Frontend-Setup wurde nicht mehr in Sprint 1 begonnen, da die Zwischenabgabe des Backends Vorrang hatte. Daraus folgte die Entscheidung, in Sprint 2 direkt gegen das echte Backend zu entwickeln statt zuerst Testdaten zu bauen.

Sprint 2 (10.–16.12.) – Infrastruktur und Authentifizierung

Ergebnis:

TypeScript-Projekt (tsc, ES-Module), Ordnerstruktur nach Schichten
types.ts, StateManager, APIService mit zentraler sendRequest-Funktion und APIError
CORS im Backend ergänzt (Preflight + Header)
Hash-Router mit Zugangsschutz; Views für Startseite, Login, Registrierung, Logout

Review: Durch eine Erkrankung (11.–12.12.) fiel etwa ein Drittel des Sprints aus. Medienübersicht und Formulare wurden in Sprint 3 verschoben; Profil, Leaderboard und Empfehlungen wurden zurückgestellt.

Sprint 3 (17.–22.12.) – Medien, Bewertungen, Dokumentation

Ergebnis:

Medienübersicht als responsive Karten, Werkzeugleiste mit Suche, Typ-Filter und Sortierung
Löschen mit Sicherheitsabfrage
Ein Formular für Anlegen und Bearbeiten, inkl. Routen mit Parameter
Mock-Service für Bewertungen und Favoriten
Dokumentation und Präsentationsvideo

Review: Alle Muss-Anforderungen zu Konto und Medien sind umgesetzt, Bewertungen und Favoriten über den Mock. Offene Punkte siehe Abschnitt 5.

3. Probleme und Lösungen
# Login aus dem Browser scheitert, mit curl nicht
    - Same-Origin-Policy; curl/Postman ignorieren CORS
    - Backend beantwortet OPTIONS und setzt Access-Control-Allow
# Token wurde vom Backend abgelehnt
    - "Bearer: ${token}" in normalen Anführungszeichen statt Backticks, zusätzlich mit Doppelpunkt
    - Template-Literal `Bearer ${token}`

# Fehlermeldung verschwand bei jedem zweiten Fehlversuch
    - classList.toggle statt remove
    - classList.remove("d-none")
# Inhalte ungewollt zentriert
    - text-center am Container #app vererbte sich
    - Klasse nur am Titel
# Werkzeugleiste überlappt bei schmalem Fenster
    - Button in col-md-1 zu schmal
    - Buttons in einer gemeinsamen Spalte, Breakpoint lg
# TypeScript-Fehler bei der Rückgabe der Filterfelder
    - Interface mit HTMLInputElement statt HTMLSelectElement; Kurzschreibweise übernahm abweichende Variablennamen
    - Typen und Namen angeglichen
# Geänderte Bewertung ging verloren
    - save() im Mock stand nur im else-Zweig
    - save() nach if/else


4. Tests
Getestet wurde manuell im Browser (Firefox, Desktop und responsive Ansicht) gegen das laufende Backend mit den Testdaten aus seed.sh. Die Testfälle und Ergebnisse stehen in test-cases.md. Das Backend selbst ist über ein curl-Skript mit 22 Fällen getestet (Backend-Repository).

5. Offene Punkte
Bewertungen mit Kommentar, Likes, Bestätigen von Kommentaren
Profil mit Statistiken, Leaderboard, Empfehlungen
Umstellung von Bewertungen und Favoriten vom Mock auf das echte Backend (nach der MRP-Endabgabe)
Benutzer-ID im Login-Response, um Bearbeiten/Löschen bei fremden Einträgen auszublenden
Automatisierte Tests

6. Zeitaufwand
Datum	Tätigkeit	                                                Std.
02.12.	Projektbeschreibung, Planung, Zeitplan	                    2,5
10.12.	CORS im Backend, Projekt-Setup, Typen, StateManager	        3,0
11.12.	APIService	                                                2,0
13.12.	Router, Views für Startseite/Login/Registrierung	        4,0
19.12.	Stand, Planung Sprint 3, Kartenentwurf	                    1,0
20.12.	Einrichtung zweiter Rechner, Testdaten, Karten	            4,0
21.12.	Werkzeugleiste, Filter, Löschen, Formular, Mock-Service	    8,0
22.12.	Fehlerbehebung, Dokumentation, Präsentationsvideo	        4,5
	    
        Gesamt	                                                    29,0

Nicht enthalten ist die Arbeit am MRP-Backend selbst (SWEN1).
