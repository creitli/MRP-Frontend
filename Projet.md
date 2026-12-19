Project Verlauf Notizen

Projekt angelegt:
                    
                    - node.js installiert
                    - Typscript installiert
                    - OrdnerStruktur angelegt
                    - tsconfig.json - 
                    - package.json angepasst (script für build und watch added)
OrdnerStruktur

mrp-frontend/
├── index.html
├── css/
│   └── styles.css
├── src/
│   ├── main.ts               ← Einstieg + Router
│   ├── types.ts              ← Interfaces (User, MediaEntry …)
│   ├── api/
│   │   └── ApiService.ts     ← alle fetch-Aufrufe
│   ├── state/
│   │   └── StateManager.ts   ← Token in localStorage
│   └── views/
│       ├── LoginView.ts
│       └── MediaListView.ts
├── dist/                     ← von tsc erzeugt, nicht ins Git
├── package.json
├── tsconfig.json
└── .gitignore

Development Schritte/notizen:

Ordnerstruktur entspricht die Trennung im Backend:
Views sind fürs Anzeigen verantwortlich
APIService verantwortet für die Kommunikation mit dem Server
StateManager merkt sich den Zustand (token wird in localStorage gespeichert

Type interfaces angelegt:
    - MediaEntry entspricht dem Struktur vom Backend response
    - LoginResponse - enthält das Token
Statemanager ist ein Object-Literal - ein fertiges Objekt mit fixem Struktur
                                    - es gibt davon genau 1
                                    - ist wie ein static class
                                    - export damit für alle Dateien importierbar ist.
                                    
APIService Klasse:
    - Es gibt eine Funktion die mit der Außenwelt redet - SendRequest()
        - httpMethod
        - path
        - requestBody - optional
        
    - eine Erweiterung der Error-Klasse, um Statuscodes an die views weitergeben zu können
        - APIError - im CTOR steht 
            - public:status : number
                - Kurzschreibweise für ein Parameter und Eigenschaft in einem.
    - Die weitere Funktionen in der Klasse dienen dafür, dass die korrekte inputs in SendRequest geschickt werden
        Eine Funktion für alle request typen
            - bauen entsprechende Headers, Pfade und Bodies auf
            - liefern die entsprechende Antworten vom Backend - falls es gibt
        eine weitere Type erstellt für neue MediaInputs:
            Omit - ist ein utility type - lässt es zu bestimmte Eigenschaften von einem anderen Typ wezulassen
            - wird beim erstellen und updaten von mediaentries benutzt
            
Router - 
    Für das Routing am Frontend

    
