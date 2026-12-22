Manuelle Testfälle – MediaRate Web

Umgebung: Firefox (Desktop und responsive Ansicht), Live Server, MRP-Backend auf localhost:8080, Testdaten aus seed.sh

Testbenutzer: user1 / pass123, user2 / pass456



Konto

ID	    Schritte	                    Erwartet	
T-01	Seite ohne Login öffnen 	    Startseite (#/welcome)	
T-02	#/media direkt aufrufen,
         nicht eingeloggt       	    Umleitung zur Startseite	
T-03	Registrieren mit neuem Namen	Weiterleitung zum Login	
T-04	Registrieren mit user1	        Meldung „User already exists“	
T-05	Login mit falschem Passwort, 
        zweimal	                        Fehlermeldung bleibt bei beiden Versuchen sichtbar	
T-06	Login user1	                    Medienübersicht	
T-07	Seite neu laden	                weiterhin eingeloggt	
T-08	Eingeloggt #/login aufrufen	    Umleitung zur Medienübersicht	
T-09	Logout	                        Startseite, #/media nicht mehr erreichbar	

Medienübersicht
ID	    Schritte	                    Erwartet
T-10	Übersicht öffnen	            8 Karten mit Titel, Typ-Badge, Jahr, Altersfreigabe, Genres
T-11	Karte „Planet Earth“ prüfen 	„Unbekannt“ statt „null“ beim Jahr, keine Genres, keine 	
T-12	Suche „mat“	                    nur „The Matrix“	
T-13	Suche leer, Typ „Spiele“    	nur Spiele	
T-14	Suche „dark“ + Typ „Filme“  	„Keine Einträge gefunden“	
T-15	Sortierung „neueste zuerst“	    absteigend nach Jahr, Einträge ohne Jahr am Ende	
T-16	Fenster verkleinern
        (responsive Ansicht)	        3 → 2 → 1 Karten pro Zeile; Werkzeugleiste bricht sauber um	

Anlegen, Bearbeiten, Löschen
ID	    Schritte	                    Erwartet
T-17	„neuer Eintrag“,                Titel leer, Speichern	Browser verhindert das Absenden	
T-18	Neuer Eintrag „Träume“, 
        Genres „drama, test,“	        Karte erscheint, Umlaut korrekt, zwei Genres	
T-19	Eigenen Eintrag bearbeiten  	Formular vorausgefüllt; Änderung auf der Karte sichtbar	
T-20	Bearbeiten → Abbrechen	        zurück zur Übersicht, nichts geändert	
T-21	Eigenen Eintrag löschen 
        → Abbrechen	                    Eintrag bleibt	
T-22	Eigenen Eintrag löschen → OK	Karte verschwindet, Suche/Filter bleiben erhalten	
T-23	Als user2 Eintrag von 
        user1 löschen	                Meldung „only creator can modify an entry“, Karte bleibt	
T-24	Als user2 Eintrag von 
        user1 bearbeiten und speichern	Meldung „only creator can modify an entry“	

Bewertungen und Favoriten (Mock)
ID  	Schritte                    	Erwartet
T-25	Als user1 „Inception“ 
        mit 4 Sternen bewerten      	„Ø 4.0 ★ (1)“	
T-26	Bewertung auf 2 Sterne ändern,
         neu laden                  	„Ø 2.0 ★ (1)“, Auswahl zeigt 2 Sterne	
T-27	Als user2 „Inception“ 
        mit 4 Sternen bewerten      	„Ø 3.0 ★ (2)“	
T-28	Als user1 Favorit setzen,
         neu laden                  	„★ Favorit“ bleibt	
T-29	Als user2 einloggen	            Favorit von user1 nicht sichtbar	

Fehlerfälle
ID  	Schritte	                        Erwartet	Ergebnis
T-30	Backend stoppen, Seite neu laden	Meldung „Server nicht erreichbar“	
T-31	Titel <b>fett</b> anlegen	        wird als Text angezeigt, nicht fett (XSS-Schutz)