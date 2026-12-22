1. Überblick
MediaRate Web ist eine Single-Page-Application (SPA): Der Browser lädt einmal index.html, danach tauscht TypeScript den Inhalt des Containers #app aus, ohne die Seite neu zu laden.

    Browser
 ├─ index.html  (Bootstrap 5, <div id="app">, dist/main.js)
 │
 └─ main.ts – Router
      │  liest location.hash, prüft den Login, ruft die passende View auf
      ▼
    Views  (WelcomeView, LoginView, RegisterView, MediaListView, MediaFormView)
      │  bauen das DOM, reagieren auf Events
      ▼
    API-Schicht
      ├─ APIService.ts   → fetch → MRP-Backend (http://localhost:8080/api)
      └─ MockService.ts  → localStorage (Bewertungen, Favoriten)
      │
    StateManager.ts      → Token + Benutzername im localStorage

Die Aufteilung entspricht der Schichtentrennung des Backends: Views zeigen an, die API-Schicht spricht mit der Außenwelt, der StateManager hält den Zustand. Keine View ruft fetch direkt auf.

2. Technologien

Sprache
	TypeScript (→ ES2022-Module)	
    Typprüfung der API-Daten, Fehler schon beim Kompilieren
UI
	DOM-API, 
    kein Framework	geringer Einarbeitungsaufwand im Zeitrahmen; zeigt, was Frameworks intern tun
Styling
	Bootstrap 5.3 (CDN)	
    responsive Grid, 
    Karten, 
    Formulare ohne eigenes CSS
Routing
	Hash-Routing (#/media)	
    funktioniert mit jedem statischen Webserver ohne Konfiguration
Persistenz im Browser
	localStorage	
    Login bleibt über Reloads erhalten; Speicher für den Mock

3. Komponenten
# Router (main.ts)
    Hört auf das Event hashchange und wird beim Start einmal aufgerufen.
    Zugangsschutz: 
    Ohne Token sind nur #/welcome, #/login, #/register erreichbar 
    mit Token werden diese zur Medienübersicht umgeleitet.
Routen mit Parameter werden über Pfadsegmente erkannt: #/media/5/edit → ["#", "media", "5", "edit"].

Route	            View
#/welcome	        Startseite mit Login/Registrierung
#/login, #/register	Formulare
#/media	            Medienübersicht (Standardroute)
#/media/new	        Formular: neuer Eintrag
#/media/{id}/edit	Formular: Eintrag bearbeiten

Der Hash ist die einzige Quelle der Wahrheit für die aktuelle Ansicht. Views navigieren nur, indem sie location.hash setzen – dadurch funktionieren Reload, Lesezeichen und die Zurück-Taste.

# APIService (API/APIService.ts)
Eine zentrale Funktion sendRequest<T>() 
    für alle Aufrufe: setzt Content-Type und Authorization: Bearer <token>
    serialisiert den Body, wertet die Antwort aus.

Fehlerbehandlung an einer Stelle:
    fetch wirft (Server nicht erreichbar, CORS) → APIError(0, "Server nicht erreichbar")
    response.ok === false → Meldung aus { "error": "..." } des Backends → APIError(status, message)
    401 → Token wird gelöscht
    204 → kein Body
Endpunkt-Funktionen
    (loginUser, getAllMedia, createMediaEntry, …) 
    sind je wenige Zeilen und rufen nur sendRequest auf.

APIError 
    erweitert Error um den Statuscode, damit Views gezielt reagieren können.


# MockService (API/MockService.ts)

Bewertungen und Favoriten benötigen Backend-Endpunkte, die erst zur MRP-Endabgabe entstehen. Der Mock-Service bildet sie im Browser nach:

- Gleiche Form wie der APIService: alle Funktionen async, Rückgabe als Promise.
- Daten liegen als JSON im localStorage (load<T>() / save()).
- Bildet die Regeln des Backends nach: eine Bewertung pro Benutzer und Medium (entspricht UNIQUE (user, entry) in der Datenbank), Sterne 1–5 (sonst APIError(400)), Favoriten pro Benutzer.

Wechsel auf das echte Backend: Sobald die Endpunkte POST /api/media/{id}/rate und POST|DELETE /api/media/{id}/favorite existieren, werden die vier Funktionen im APIService implementiert und der Import in MediaListView.ts umgestellt. Die Views bleiben unverändert.

# StateManager (state/StateManager.ts)

Objekt-Literal (vergleichbar mit einer statischen Klasse in C#), das Token und Benutzernamen im localStorage verwaltet. Der Benutzername wird nur für die Zuordnung im Mock-Service benötigt.

# Views

Jede View ist eine Funktion render…(container), die in den übergebenen Container zeichnet. Die View kennt den Router nicht; der Router kennt den Aufbau der View nicht.

MediaListView:
    renderMedia	
        baut Werkzeugleiste und Grid, lädt die Daten einmal, enthält applyFilters und handleDelete
    createUtilities
        Suchfeld, Typ-Filter, Sortierung, Buttons; gibt die Eingabefelder zurück (Filters) und ruft bei Änderungen den übergebenen Callback auf
    applyFilters
        filtern → sortieren → neu zeichnen (rein im Browser, ohne Request)
    createCard
        eine Karte pro Eintrag inkl. Bewertung und Favorit

MediaFormView
  ein Formular für Anlegen und Bearbeiten. Mit id wird der Eintrag geladen und vorausgefüllt, beim Absenden wird updateMediaEntry statt createMediaEntry aufgerufen.

4. Entwurfsentscheidungen

Kein Framework. Der Router, das Rendering und die Datenbindung sind von Hand gebaut. Das entspricht dem, was Angular intern macht (Routen-Konfiguration, Guards, <router-outlet>), und war im Zeitrahmen ohne Einarbeitung in ein Framework umsetzbar.

Hash-Routing statt History-API. Alles nach # wird nie an den Server geschickt; ein Reload auf #/media/5/edit funktioniert daher mit jedem statischen Webserver. History-Routing (/media/5/edit) bräuchte eine Server-Konfiguration, die für jeden Pfad index.html ausliefert.

Callbacks statt globaler Zustand. Die Werkzeugleiste und die Karten kennen die Liste nicht. Sie bekommen Funktionen übergeben (onChange, onDelete), die renderMedia definiert. Diese Funktionen sind Closures und sehen dadurch die geladenen Daten und das Grid.

Filtern im Browser. Das Backend bietet zum Abgabezeitpunkt noch keine Filter-Parameter. Die Liste wird einmal geladen; Suche, Filter und Sortierung arbeiten auf diesem Array und reagieren dadurch bei jedem Tastendruck ohne Netzwerkverkehr. Nach dem Löschen wird der Eintrag erst nach der Bestätigung durch das Backend lokal entfernt.

Sicherheit gegen XSS. Titel, Beschreibungen und Fehlermeldungen stammen von Benutzern bzw. vom Server und werden ausschließlich über textContent eingefügt. Ein Titel wie <img src=x onerror=...> wird so als Text angezeigt statt ausgeführt.

Berechtigungen prüft das Backend. Das Frontend kennt die Benutzer-ID nicht und blendet daher Bearbeiten/Löschen nicht aus. Versucht ein Benutzer, einen fremden Eintrag zu ändern, antwortet das Backend mit 403, und die Meldung wird angezeigt. Ausblenden im Frontend wäre ohnehin nur Komfort, kein Schutz.

CORS. Frontend (http://127.0.0.1:5500) und Backend (http://localhost:8080) haben unterschiedliche Origins. Das Backend beantwortet den Preflight (OPTIONS) und setzt Access-Control-Allow-*-Header an jeder Antwort.

5. Datenfluss am Beispiel „Eintrag löschen“
Klick auf „löschen“ (createCard)
  → onDelete(entry)               Closure kennt den Eintrag dieser Karte
  → handleDelete(entry)           in renderMedia
      confirm("… wirklich löschen?")
      await deleteMediaEntry(id)  → DELETE /api/media/{id}  (Bearer-Token)
          403 → APIError → alert("only creator can modify an entry")
          204 → weiter
      EntriesArray ohne den Eintrag
      applyFilters()              → Grid neu, Suche/Filter bleiben erhalten