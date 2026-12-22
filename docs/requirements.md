Anforderungen – MediaRate Web
1. Ausgangslage

Die Media Ratings Platform (MRP) ist ein REST-Backend (C#, PostgreSQL), das im Rahmen der Lehrveranstaltung SWEN1 entsteht. Laut Spezifikation hat sie keine Benutzeroberfläche: Alle Funktionen sind nur über Werkzeuge wie Postman oder curl nutzbar. Für die eigentliche Zielgruppe – Menschen, die Filme, Serien und Spiele bewerten und verwalten wollen – ist die Plattform damit nicht verwendbar.

Ziel dieses Projekts ist ein benutzerfreundliches Web-Frontend für die Kernfunktionen des Backends. Das Backend selbst ist nicht Teil dieses Projekts.

2. Zielgruppe und Rollen
Rolle	Beschreibung
Gast	nicht angemeldet; kann sich registrieren und einloggen
Benutzer	angemeldet; sieht alle Medien, legt eigene an, bewertet und favorisiert
Ersteller	Benutzer, der einen Eintrag angelegt hat; darf ihn bearbeiten und löschen

3. Rahmenbedingungen
Web-Frontend ohne SPA-Framework (TypeScript, DOM-API, fetch, Bootstrap 5)
Kommunikation ausschließlich über die REST-API des MRP-Backends (Routen gemäß Postman-Collection der LV)

Bearbeitungszeit: 02.12.–22.12.2026, Einzelprojekt, ca. 50 h (2 ECTS)

Funktionen, die das Backend zum Abgabezeitpunkt noch nicht anbietet, werden über einen Mock-Service mit identischer Schnittstelle umgesetzt

4. User Stories
Priorisierung nach MoSCoW: M = Must, S = Should, C = Could. Status: ✅ umgesetzt · 🧪 umgesetzt mit Mock-Service · ❌ nicht umgesetzt

Benutzerkonto
US-01 -	Als Gast möchte ich mich registrieren, um die Plattform nutzen zu können.
    Akzeptanzkriterien
    Username + Passwort; bei vergebenem Namen erscheint die Meldung des Backends (409); danach Weiterleitung zum Login	✅
US-02 -	Als Gast möchte ich mich einloggen.
    Akzeptanzkriterien
    Bei Erfolg Weiterleitung zur Medienübersicht; bei falschen Daten eine Fehlermeldung (401)	✅
US-03 -	Als Benutzer möchte ich eingeloggt bleiben, wenn ich die Seite neu lade.
    Akzeptanzkriterien
    Token wird im localStorage gespeichert und bei jedem Request mitgeschickt	✅
US-04 -	Als Benutzer möchte ich mich ausloggen.
    Akzeptanzkriterien
    Token wird gelöscht, Weiterleitung zur Startseite	✅
US-05 - Als Gast möchte ich keine geschützten Seiten sehen.
    Akzeptanzkriterien
    Aufruf einer geschützten Route ohne Token führt zur Startseite	✅

Medien

US-06 -	Als Benutzer möchte ich alle Medien als Übersicht sehen
    Akzeptanzkriterien
    Karten mit Titel, Typ, Jahr, Altersfreigabe, Genres, Beschreibung; responsive Grid	✅
US-07 -	Als Benutzer möchte ich nach Titel suchen.
    Akzeptanzkriterien
    Filtert bei jeder Eingabe, ohne Groß-/Kleinschreibung	✅
US-08 - Als Benutzer möchte ich nach Typ filtern (Film, Serie, Spiel).
    Akzeptanzkriterien
    Kombinierbar mit der Suche	✅
US-09 -	Als Benutzer möchte ich die Liste sortieren (Titel, Jahr auf-/absteigend)
    Akzeptanzkriterien
    Sortierung bleibt bei Suche und Filter erhalten	✅
US-10 -	Als Benutzer möchte ich einen Eintrag anlegen.
    Akzeptanzkriterien
    Formular mit Titel (Pflicht), Typ, Beschreibung, Jahr, Altersfreigabe, Genres (kommagetrennt); Fehler des Backends (400) werden angezeigt	✅
US-11 -	Als Ersteller möchte ich meinen Eintrag bearbeiten.
    Akzeptanzkriterien
    Formular ist mit den aktuellen Werten vorausgefüllt	✅
US-12 -	Als Ersteller möchte ich meinen Eintrag löschen.
    Akzeptanzkriterien
    Sicherheitsabfrage; Karte verschwindet ohne Neuladen; bei fremdem Eintrag Meldung des Backends (403)	✅
US-13 -	Als Benutzer möchte ich bei „keine Treffer“ einen Hinweis sehen.
    Akzeptanzkriterien
    Text „Keine Einträge gefunden“	✅

Bewertungen und Favoriten

US-14 -	Als Benutzer möchte ich ein Medium mit 1–5 Sternen bewerten.
    Akzeptanzkriterien
	Eine Bewertung pro Benutzer und Medium; erneutes Bewerten überschreibt	🧪
US-15 -	Als Benutzer möchte ich den Durchschnitt und die Anzahl der Bewertungen sehen.
    Akzeptanzkriterien
    Anzeige „Ø 4.0 ★ (2)“ bzw. „noch keine Bewertung“	🧪
US-16 -	Als Benutzer möchte ich Medien als Favorit markieren und wieder entfernen.
    Akzeptanzkriterien
    Favoriten sind pro Benutzer getrennt	🧪
US-17 -	Als Benutzer möchte ich Bewertungen mit Kommentar schreiben und Bewertungen anderer liken.	–	❌

Profil, Leaderboard, Empfehlungen

US-18 -	Als Benutzer möchte ich mein Profil mit Statistiken sehen (Anzahl Bewertungen, Durchschnitt, Lieblingsgenre).	–	❌
US-19 -	Als Benutzer möchte ich ein Leaderboard der aktivsten Benutzer sehen.	–	❌
US-20	Als Benutzer möchte ich Empfehlungen erhalten.	C	–	❌

Nicht-funktionale Anforderungen

NF-01 -	Responsive Layout: benutzbar auf Desktop, Tablet und Smartphone (Bootstrap-Grid)	✅
NF-02	Verständliche Fehlermeldungen für 400, 401, 403, 404 und „Server nicht erreichbar“	✅
NF-03	Sicherheit: Benutzereingaben werden nie als HTML eingefügt (textContent statt innerHTML), Schutz vor XSS ✅
NF-04	Austauschbarkeit: Mock und echte API haben dieselbe Schnittstelle	✅
NF-05	Dark Mode	❌

5. Abweichungen von der Projektbeschreibung
Bewertungen und Favoriten (US-14 – US-16) laufen über den Mock-Service, da die Backend-Endpunkte erst zur MRP-Endabgabe (Jänner 2027) entstehen. Wie in der Projektbeschreibung angekündigt, haben Mock und echter Service dieselben Signaturen.
Profil, Leaderboard und Empfehlungen (US-18 – US-20) wurden aus Zeitgründen (Krankheit in Sprint 2) zurückgestellt. Sie hängen ebenfalls von Backend-Endpunkten ab, die noch nicht existieren.
Dark Mode (NF-05) war ein Kann-Ziel und wurde gestrichen.
Die Detailseite eines Mediums wurde nicht als eigene Ansicht umgesetzt; Bewertung und Favorit sind direkt auf der Karte bedienbar.