# Grammatik · kurz & klar

[Übung direkt starten](https://patrickfischerksa.github.io/grammatik-kurz-klar/)

Sehr kurze Übung nach den Themen der bereitgestellten Grammatikvorlage: **6 Kernaufgaben, bei Fehlern höchstens 2 Transferfragen**. Richtzeit: 3–5 Minuten, ohne Zeitlimit.

Zusätzlich gibt es einen separat startbaren Übungsblock (ca. 7–10 Minuten):

- Zwei kurze Sätze: alle 13 Wörter mit Buchstaben bestimmen, mit sichtbarer Legende (N = Nomen, V = Verb, A = Adjektiv, R = Artikel, P = Pronomen, T = Partikel).
- Zwei Fehlersätze als ganze Sätze korrigieren.
- Eine Deklinationsübung mit zwei Formen.
- Fünf Adjektive jeweils im Komparativ und Superlativ.
- Fünf weitere Komparativentscheidungen mit oder ohne Umlaut: klug, grob, krumm, schlau, mager.

Jede der 32 Einzeleingaben wird direkt geprüft. Buchstaben: sofort bei Eingabe; Texte: beim Verlassen oder mit Enter; Umlautentscheidungen: sofort bei Auswahl. Leere Felder zählen nicht als Fehler. Die Lösung und eine Erklärung erscheinen nach dem ersten Versuch. Der Zusatz hat eine eigene Auswertung und ist von Startseite und Kernabschluss erreichbar.

## Starten

`index.html` im Browser öffnen. Keine Installation, keine Abhängigkeiten, kein Build. Funktioniert auch offline.

## Auf GitHub Pages veröffentlichen

1. Den Inhalt dieses Ordners in ein GitHub-Repository hochladen, sodass `index.html` im Hauptverzeichnis liegt.
2. Im Repository unter **Settings → Pages → Build and deployment** die Option **Deploy from a branch** wählen.
3. Den verwendeten Branch (meist `main`) und **/ (root)** wählen, speichern und nach der Bereitstellung den von GitHub angezeigten Link öffnen.

## Lernprinzip

- Erst eine Entscheidung treffen, dann sofort die Lösung sehen.
- Jede falsche Antwort erhält eine eigene Erklärung und eine konkrete grammatische Probe.
- Die ersten zwei fehlerhaften Themen erhalten nach den Kernaufgaben je einen neuen Anwendungssatz. Keine endlose Wiederholung.
- Der Abschluss zeigt die Treffer im ersten Versuch, den Transfer separat und Merksätze zu allen fehlerhaften Themen.
- Tipp für den nächsten Tag: einen eigenen Satz aus dem Gedächtnis bilden.

Die Aufgaben sind eigenständig formuliert. Sie greifen Wortarten, Kasus, Relativpronomen, Zeitfolge, Vorgangspassiv und Nominalisierung aus der Vorlage auf. Die Einheit ist bewusst eine Auswahl; die Adjektivdeklination und sämtliche sechs Zeitformen werden nicht vollständig geprüft. Handschriftliche Lösungen der Vorlage wurden nicht als verbindlicher Lösungsschlüssel übernommen.

Die Wortart von adverbial gebrauchten Adjektiven wird von ihrer Satzfunktion unterschieden. Beim Dativ von «niemand» werden nur eindeutige flektierte Auswahlformen angeboten, da auch die endungslose Form möglich ist.

## Technik und Anpassung

Alles steht in `index.html`. Die Arrays `extraTasks` und der ergänzende Umlautblock enthalten die Zusatzaufgaben. Das Array `tasks` enthält Aufgaben, Antwortmöglichkeiten, Erklärungen und jeweils eine Transferfrage. `answer` ist der nullbasierte Index der richtigen Antwort. Die Transferauswahl ist auf zwei Themen begrenzt.

Keine externen Ressourcen, Cookies, Analysewerkzeuge oder dauerhafte Ergebnisspeicherung. Neuladen setzt die Einheit zurück. Bedienbar mit Maus, Touch und Tab/Enter; Rückmeldungen werden über eine Live-Region ausgegeben.
