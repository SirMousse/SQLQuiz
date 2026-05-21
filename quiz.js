'use strict';

const PASSWORD = "SQL_M4g1er_Codex_2025";
const THRESHOLD = 0.90;

// ─── QUESTIONS ─────────────────────────────────────────────────────────────
const RAW = [

  // ══════════════════════════════════════════════════
  // REICH I — WAS IST SQL?
  // ══════════════════════════════════════════════════
  { realm:'WAS IST SQL?', q:'Was bedeutet die Abkürzung SQL?', a:['Structured Query Language','Simple Queue Language','Secure Query Layer','Standard Question Logic'], c:0 },
  { realm:'WAS IST SQL?', q:'Wofür wird SQL hauptsächlich verwendet?', a:['Zum Abfragen und Verwalten von Datenbanken','Zum Programmieren von Webseiten','Zum Gestalten von Benutzeroberflächen','Zum Kompilieren von Programmen'], c:0 },
  { realm:'WAS IST SQL?', q:'Welches System verwaltet eine relationale Datenbank?', a:['DBMS (Datenbankmanagementsystem)','Compiler','Browser','Betriebssystem'], c:0 },
  { realm:'WAS IST SQL?', q:'Wie heißen die vier Hauptkategorien von SQL-Befehlen?', a:['DDL, DML, DCL, TCL','SELECT, FROM, WHERE, ORDER','CREATE, READ, UPDATE, DELETE','JOIN, GROUP, SORT, FILTER'], c:0 },
  { realm:'WAS IST SQL?', q:'Wie werden Daten in einer relationalen Datenbank gespeichert?', a:['In Tabellen mit Zeilen und Spalten','In verschachtelten JSON-Objekten','In Binärdateien','In Diagrammen'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH II — DDL: Data Definition Language
  // ══════════════════════════════════════════════════
  { realm:'DDL', q:'Wofür steht DDL?', a:['Data Definition Language','Data Display Logic','Database Design Layer','Direct Definition List'], c:0 },
  { realm:'DDL', q:'Was ist die Hauptaufgabe von DDL?', a:['Datenbankstrukturen erstellen und verändern','Daten in Tabellen einfügen','Benutzerrechte vergeben','Transaktionen steuern'], c:0 },
  { realm:'DDL', q:'Welcher SQL-Befehl erstellt eine neue Tabelle?', a:['CREATE TABLE','MAKE TABLE','BUILD TABLE','NEW TABLE'], c:0 },
  { realm:'DDL', q:'Wie lautet die korrekte Syntax für eine neue Tabelle?', code:'CREATE TABLE Kunde (\n  kdNr   INT PRIMARY KEY,\n  name   VARCHAR(100),\n  email  VARCHAR(100)\n);', a:['Diese Syntax ist korrekt','PRIMARY KEY fehlt','VARCHAR ist kein gültiger Typ','INT muss in Klammern stehen'], c:0 },
  { realm:'DDL', q:'Welcher Befehl löscht eine Tabelle vollständig (inkl. Struktur)?', a:['DROP TABLE','DELETE TABLE','REMOVE TABLE','ERASE TABLE'], c:0 },
  { realm:'DDL', q:'Was macht ALTER TABLE?', a:['Ändert die Struktur einer bestehenden Tabelle','Löscht alle Daten aus einer Tabelle','Erstellt eine neue Tabelle','Gibt alle Spalten aus'], c:0 },
  { realm:'DDL', q:'Wie fügt man eine neue Spalte zu einer Tabelle hinzu?', code:'ALTER TABLE Kunde\nADD COLUMN telefon VARCHAR(20);', a:['Diese Syntax ist korrekt','ADD COLUMN ist kein SQL-Befehl','Die Klammern fehlen','Es muss UPDATE TABLE heißen'], c:0 },
  { realm:'DDL', q:'Was macht TRUNCATE TABLE im Gegensatz zu DROP TABLE?', a:['Löscht alle Zeilen, aber behält die Tabellenstruktur','Löscht die Tabelle komplett','Ändert den Tabellennamen','Erstellt eine Kopie der Tabelle'], c:0 },
  { realm:'DDL', q:'Welche Befehle gehören zur DDL? (beste Option)', a:['CREATE, ALTER, DROP, TRUNCATE','SELECT, INSERT, UPDATE, DELETE','GRANT, REVOKE','COMMIT, ROLLBACK'], c:0 },
  { realm:'DDL', q:'Was ist ein PRIMARY KEY?', a:['Ein eindeutiger Identifikator für jeden Datensatz','Eine Spalte mit Zahlen','Ein Fremdschlüssel','Ein SQL-Befehl'], c:0 },
  { realm:'DDL', q:'Was bewirkt NOT NULL bei einer Spalte?', a:['Der Wert darf nicht leer sein','Der Wert muss eine Zahl sein','Die Spalte wird als Primärschlüssel gesetzt','Die Spalte wird unsichtbar'], c:0 },
  { realm:'DDL', q:'Was ist AUTO_INCREMENT in SQL?', a:['Erhöht den Wert automatisch bei jedem neuen Datensatz','Erstellt automatisch Tabellen','Summe aller Werte einer Spalte','Sortierung in aufsteigender Reihenfolge'], c:0 },
  { realm:'DDL', q:'Was ist ein FOREIGN KEY (Fremdschlüssel)?', a:['Eine Spalte, die auf den Primärschlüssel einer anderen Tabelle verweist','Ein verschlüsselter Primärschlüssel','Eine Spalte mit eindeutigen Werten','Ein Index für schnelle Suche'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH III — DML: Data Manipulation Language
  // ══════════════════════════════════════════════════
  { realm:'DML', q:'Wofür steht DML?', a:['Data Manipulation Language','Data Management Logic','Dynamic Markup Layer','Database Modelling Language'], c:0 },
  { realm:'DML', q:'Welche Befehle gehören zur DML?', a:['SELECT, INSERT, UPDATE, DELETE','CREATE, ALTER, DROP','GRANT, REVOKE','COMMIT, ROLLBACK'], c:0 },
  { realm:'DML', q:'Mit welchem Befehl liest man Daten aus einer Tabelle?', a:['SELECT','READ','GET','FETCH'], c:0 },
  { realm:'DML', q:'Was ist die korrekte Grundstruktur einer SELECT-Abfrage?', a:['SELECT spalten FROM tabelle WHERE bedingung;','FROM tabelle SELECT spalten;','GET spalten FROM tabelle;','SELECT FROM WHERE spalten tabelle;'], c:0 },
  { realm:'DML', q:'Wie ruft man alle Spalten einer Tabelle ab?', code:'SELECT * FROM Kunde;', a:['Mit SELECT * — das * steht für alle Spalten','SELECT * ist keine gültige Syntax','Man braucht alle Spaltennamen einzeln','SELECT ALL FROM ist korrekt'], c:0 },
  { realm:'DML', q:'Mit welchem Befehl fügt man neue Datensätze ein?', a:['INSERT INTO','ADD INTO','PUT INTO','NEW INTO'], c:0 },
  { realm:'DML', q:'Wie lautet eine korrekte INSERT-Anweisung?', code:"INSERT INTO Kunde (kdNr, name, email)\nVALUES (1, 'Müller GmbH', 'info@mueller.de');", a:['Diese Syntax ist korrekt','VALUES fehlt das Schlüsselwort','Die Spaltennamen müssen weggelassen werden','INSERT braucht kein INTO'], c:0 },
  { realm:'DML', q:'Mit welchem Befehl ändert man vorhandene Daten?', a:['UPDATE','CHANGE','MODIFY','EDIT'], c:0 },
  { realm:'DML', q:'Was bewirkt diese Abfrage?', code:'UPDATE Kunde SET email = NULL;', a:['Alle E-Mail-Adressen aller Kunden werden auf NULL gesetzt','Nur ein Kunde wird geändert','Die Tabelle wird gelöscht','Es passiert nichts, da WHERE fehlt'], c:0 },
  { realm:'DML', q:'Warum ist WHERE bei UPDATE wichtig?', a:['Ohne WHERE werden ALLE Datensätze geändert','WHERE beschleunigt die Abfrage','WHERE ist optional und hat keinen Einfluss','WHERE ist nur bei SELECT nötig'], c:0 },
  { realm:'DML', q:'Mit welchem Befehl löscht man Datensätze aus einer Tabelle?', a:['DELETE FROM','REMOVE FROM','ERASE FROM','DROP FROM'], c:0 },
  { realm:'DML', q:'Was ist der Unterschied zwischen DELETE und TRUNCATE?', a:['DELETE löscht gezielt Zeilen (mit WHERE), TRUNCATE löscht alle Zeilen ohne Bedingung','Sie sind identisch','TRUNCATE löscht die Tabelle komplett','DELETE löscht die Struktur'], c:0 },
  { realm:'DML', q:'Wie filtert man Ergebnisse in einer SELECT-Abfrage?', a:['Mit WHERE','Mit FILTER','Mit HAVING','Mit CONDITION'], c:0 },
  { realm:'DML', q:'Was gibt diese Abfrage zurück?', code:"SELECT name FROM Kunde\nWHERE land = 'Deutschland';", a:['Alle Namen von Kunden aus Deutschland','Alle Daten aus Tabelle Kunde','Nur die Tabelle Deutschland','Die Spalte land'], c:0 },
  { realm:'DML', q:'Womit sortiert man Ergebnisse aufsteigend?', a:['ORDER BY spalte ASC','SORT BY spalte UP','ORDER spalte ASCENDING','ARRANGE BY spalte'], c:0 },
  { realm:'DML', q:'Was macht ORDER BY spalte DESC?', a:['Sortiert absteigend (größte/neueste zuerst)','Sortiert aufsteigend','Löscht Duplikate','Gruppiert Daten'], c:0 },
  { realm:'DML', q:'Was bewirkt DISTINCT in SELECT?', code:'SELECT DISTINCT land FROM Kunde;', a:['Entfernt doppelte Werte aus dem Ergebnis','Wählt alle Zeilen aus','Sortiert das Ergebnis','Zählt die Zeilen'], c:0 },
  { realm:'DML', q:'Was macht LIMIT in SQL?', a:['Begrenzt die Anzahl der zurückgegebenen Zeilen','Begrenzt die Größe der Tabelle','Setzt eine maximale Spaltenanzahl','Filtert nach Zahlen'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH IV — WHERE & Operatoren
  // ══════════════════════════════════════════════════
  { realm:'WHERE & OPERATOREN', q:'Welche Vergleichsoperatoren sind in SQL gültig?', a:['=, <>, >, <, >=, <=','==, !=, >>, <<','=, !=, >>',':=, <=>, <!='], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Was bedeutet <> in SQL?', a:['Ungleich (nicht gleich)','Kleiner als und größer als','Kleiner-gleich','Ein Kommentar'], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Was macht der LIKE-Operator?', a:['Vergleicht Texte mit Platzhaltern','Vergleicht Zahlen','Prüft auf NULL-Werte','Verbindet zwei Tabellen'], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Was gibt diese Abfrage aus?', code:"SELECT * FROM Kunde WHERE name LIKE 'M%';", a:['Alle Kunden, deren Name mit M beginnt','Alle Kunden mit dem Namen M','Alle Kunden außer M','Kunden mit % im Namen'], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Was macht der Platzhalter _ beim LIKE-Operator?', a:['Ersetzt genau ein beliebiges Zeichen','Ersetzt beliebig viele Zeichen','Ist kein gültiger Platzhalter','Ersetzt nur Leerzeichen'], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Wie prüft man in SQL auf NULL-Werte?', a:['WHERE spalte IS NULL','WHERE spalte = NULL','WHERE spalte == NULL','WHERE spalte IS EMPTY'], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Was macht BETWEEN in SQL?', code:'WHERE preis BETWEEN 10 AND 50', a:['Filtert Werte in einem Bereich (inklusiv)','Filtert Werte außerhalb des Bereichs','Ist ein logischer Operator','Summiert Werte'], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Was macht IN in SQL?', code:"WHERE land IN ('DE', 'AT', 'CH')", a:['Prüft ob ein Wert in einer Liste vorkommt','Verbindet Tabellen','Sortiert Daten','Ist identisch mit ='], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Was verbindet AND in einer WHERE-Bedingung?', a:['Beide Bedingungen müssen wahr sein','Mindestens eine Bedingung muss wahr sein','Negiert eine Bedingung','Sortiert das Ergebnis'], c:0 },
  { realm:'WHERE & OPERATOREN', q:'Was macht NOT in SQL?', a:['Negiert eine Bedingung','Vergleicht zwei Werte','Ist identisch mit <> aber für Text','Löscht einen Wert'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH V — Aggregatfunktionen
  // ══════════════════════════════════════════════════
  { realm:'AGGREGATFUNKTIONEN', q:'Was zählt COUNT(*)?', a:['Alle Zeilen in der Ergebnismenge','Alle Spalten','Nur Zeilen mit Wert > 0','Nur eindeutige Werte'], c:0 },
  { realm:'AGGREGATFUNKTIONEN', q:'Was berechnet SUM()?', a:['Die Summe aller Werte einer Spalte','Den Durchschnitt','Den Maximalwert','Die Anzahl der Zeilen'], c:0 },
  { realm:'AGGREGATFUNKTIONEN', q:'Was berechnet AVG()?', a:['Den Durchschnittswert einer Spalte','Die Summe','Den Minimalwert','Die Anzahl'], c:0 },
  { realm:'AGGREGATFUNKTIONEN', q:'Was gibt MAX() zurück?', a:['Den größten Wert einer Spalte','Den Durchschnitt','Die Summe','Die Anzahl der Werte'], c:0 },
  { realm:'AGGREGATFUNKTIONEN', q:'Was gibt MIN() zurück?', a:['Den kleinsten Wert einer Spalte','Den größten Wert','Den Durchschnitt','Die Summe'], c:0 },
  { realm:'AGGREGATFUNKTIONEN', q:'Wie lautet die Abfrage für die Gesamtzahl aller Bestellungen?', code:'SELECT COUNT(*) FROM Bestellung;', a:['Diese Abfrage ist korrekt','Es muss COUNT(Bestellung) heißen','SELECT SUM(*) wäre besser','COUNT braucht ein WHERE'], c:0 },
  { realm:'AGGREGATFUNKTIONEN', q:'Was macht GROUP BY?', a:['Fasst Zeilen mit gleichen Werten zusammen','Sortiert das Ergebnis','Filtert Zeilen','Verbindet zwei Tabellen'], c:0 },
  { realm:'AGGREGATFUNKTIONEN', q:'Was macht HAVING im Unterschied zu WHERE?', a:['HAVING filtert Gruppen (nach GROUP BY), WHERE filtert Einzelzeilen','Sie sind identisch','HAVING ist veraltet','WHERE filtert Gruppen, HAVING Zeilen'], c:0 },
  { realm:'AGGREGATFUNKTIONEN', q:'Was gibt diese Abfrage aus?', code:'SELECT land, COUNT(*) AS anzahl\nFROM Kunde\nGROUP BY land\nHAVING COUNT(*) > 5;', a:['Länder mit mehr als 5 Kunden','Alle Kunden aus 5 Ländern','Die 5 größten Länder','Kunden ohne Land'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH VI — JOINs
  // ══════════════════════════════════════════════════
  { realm:'JOINS', q:'Was macht ein JOIN in SQL?', a:['Verbindet Daten aus mehreren Tabellen','Erstellt eine neue Tabelle','Löscht doppelte Zeilen','Sortiert Daten aus einer Tabelle'], c:0 },
  { realm:'JOINS', q:'Was gibt ein INNER JOIN zurück?', a:['Nur Zeilen, die in BEIDEN Tabellen einen übereinstimmenden Wert haben','Alle Zeilen der linken Tabelle','Alle Zeilen beider Tabellen','Zeilen ohne Übereinstimmung'], c:0 },
  { realm:'JOINS', q:'Was gibt ein LEFT JOIN zurück?', a:['Alle Zeilen der linken Tabelle + passende Zeilen der rechten (fehlende = NULL)','Nur übereinstimmende Zeilen','Alle Zeilen der rechten Tabelle','Nur die linke Tabelle'], c:0 },
  { realm:'JOINS', q:'Wie lautet ein korrekter INNER JOIN?', code:'SELECT Kunde.name, Bestellung.datum\nFROM Kunde\nINNER JOIN Bestellung\nON Kunde.kdNr = Bestellung.kdNr;', a:['Diese Syntax ist korrekt','ON muss WHERE heißen','INNER JOIN gehört nicht zur Standardsyntax','Die Tabellenpräfixe sind falsch'], c:0 },
  { realm:'JOINS', q:'Was macht der ON-Teil beim JOIN?', a:['Definiert die Verknüpfungsbedingung zwischen den Tabellen','Filtert Zeilen wie WHERE','Sortiert das Ergebnis','Benennt die Spalten um'], c:0 },
  { realm:'JOINS', q:'Was ist ein CROSS JOIN?', a:['Erzeugt alle möglichen Kombinationen aus beiden Tabellen (kartesisches Produkt)','Verbindet Tabellen über Primärschlüssel','Gibt nur übereinstimmende Zeilen aus','Ist identisch mit INNER JOIN'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH VII — DCL: Data Control Language
  // ══════════════════════════════════════════════════
  { realm:'DCL', q:'Wofür steht DCL?', a:['Data Control Language','Data Creation Layer','Dynamic Control Logic','Database Command List'], c:0 },
  { realm:'DCL', q:'Was ist die Hauptaufgabe von DCL?', a:['Benutzerrechte und Zugriffsberechtigungen verwalten','Datenbankstrukturen erstellen','Daten einfügen und ändern','Transaktionen steuern'], c:0 },
  { realm:'DCL', q:'Welche zwei Hauptbefehle gehören zur DCL?', a:['GRANT und REVOKE','CREATE und DROP','COMMIT und ROLLBACK','SELECT und INSERT'], c:0 },
  { realm:'DCL', q:'Was bewirkt GRANT in SQL?', a:['Erteilt einem Benutzer Berechtigungen','Entzieht Berechtigungen','Erstellt einen neuen Benutzer','Löscht einen Benutzer'], c:0 },
  { realm:'DCL', q:'Was bewirkt REVOKE in SQL?', a:['Entzieht einem Benutzer Berechtigungen','Erteilt Berechtigungen','Erstellt eine Rolle','Setzt das Passwort zurück'], c:0 },
  { realm:'DCL', q:'Wie gibt man einem Benutzer SELECT-Rechte auf eine Tabelle?', code:"GRANT SELECT ON Kunde TO 'user1';", a:['Diese Syntax ist korrekt','GIVE SELECT wäre korrekt','Rechte werden mit SET vergeben','DCL braucht kein ON'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH VIII — TCL: Transaction Control Language
  // ══════════════════════════════════════════════════
  { realm:'TCL', q:'Wofür steht TCL?', a:['Transaction Control Language','Table Creation Logic','Type Control List','Text Command Layer'], c:0 },
  { realm:'TCL', q:'Was ist eine Transaktion in SQL?', a:['Eine Gruppe von SQL-Befehlen, die entweder alle ausgeführt oder alle rückgängig gemacht werden','Ein einzelner SELECT-Befehl','Eine gespeicherte Prozedur','Ein Backup der Datenbank'], c:0 },
  { realm:'TCL', q:'Was macht COMMIT?', a:['Speichert alle Änderungen der Transaktion dauerhaft','Macht alle Änderungen rückgängig','Startet eine neue Transaktion','Löscht alle Daten'], c:0 },
  { realm:'TCL', q:'Was macht ROLLBACK?', a:['Macht alle Änderungen seit dem letzten COMMIT rückgängig','Speichert Änderungen dauerhaft','Startet eine Transaktion','Gibt eine Fehlermeldung aus'], c:0 },
  { realm:'TCL', q:'Was ist ein SAVEPOINT?', a:['Ein Punkt innerhalb einer Transaktion, zu dem man per ROLLBACK zurückgehen kann','Identisch mit COMMIT','Sichert die gesamte Datenbank','Ein Name für eine Transaktion'], c:0 },
  { realm:'TCL', q:'Was gehört zu den TCL-Befehlen?', a:['COMMIT, ROLLBACK, SAVEPOINT','CREATE, ALTER, DROP','SELECT, INSERT, UPDATE','GRANT, REVOKE'], c:0 },
  { realm:'TCL', q:'Welches Prinzip sichert Transaktionen in Datenbanken (4 Eigenschaften)?', a:['ACID (Atomicity, Consistency, Isolation, Durability)','CRUD (Create, Read, Update, Delete)','SOLID (Single, Open, Liskov, Interface, Dependency)','REST (Representational State Transfer)'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH IX — Datentypen
  // ══════════════════════════════════════════════════
  { realm:'DATENTYPEN', q:'Welcher Datentyp speichert ganze Zahlen?', a:['INT','VARCHAR','FLOAT','DATE'], c:0 },
  { realm:'DATENTYPEN', q:'Welcher Datentyp speichert Texte variabler Länge?', a:['VARCHAR(n)','INT','BOOLEAN','DATE'], c:0 },
  { realm:'DATENTYPEN', q:'Welcher Datentyp speichert Kommazahlen?', a:['FLOAT oder DECIMAL','INT','VARCHAR','BOOLEAN'], c:0 },
  { realm:'DATENTYPEN', q:'Welcher Datentyp speichert ein Datum?', a:['DATE','DATETIME','VARCHAR','INT'], c:0 },
  { realm:'DATENTYPEN', q:'Welcher Datentyp speichert Datum UND Uhrzeit?', a:['DATETIME','DATE','TIME','TIMESTAMP'], c:0 },
  { realm:'DATENTYPEN', q:'Was speichert BOOLEAN?', a:['Wahr/Falsch (TRUE/FALSE)','Text','Zahlen','Datum'], c:0 },
  { realm:'DATENTYPEN', q:'Was ist der Unterschied zwischen CHAR(n) und VARCHAR(n)?', a:['CHAR hat immer feste Länge n, VARCHAR passt sich der Textlänge an','Sie sind identisch','VARCHAR ist schneller als CHAR bei kurzen Texten immer','CHAR kann mehr Zeichen speichern'], c:0 },
  { realm:'DATENTYPEN', q:'Welcher Datentyp eignet sich für Geldbeträge?', a:['DECIMAL(10,2)','FLOAT','INT','VARCHAR'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH X — Subqueries & Aliasse
  // ══════════════════════════════════════════════════
  { realm:'SUBQUERIES & ALIASSE', q:'Was ist ein Alias in SQL?', a:['Ein temporärer Name für eine Spalte oder Tabelle in einer Abfrage','Ein anderer Name für eine Funktion','Ein gespeicherter View','Ein Datenbankbenutzer'], c:0 },
  { realm:'SUBQUERIES & ALIASSE', q:'Wie erstellt man einen Alias in SQL?', code:'SELECT name AS Kundenname, email AS Kontakt\nFROM Kunde;', a:['Mit AS — diese Syntax ist korrekt','Mit = statt AS','Aliasse werden in Klammern angegeben','AS ist kein SQL-Schlüsselwort'], c:0 },
  { realm:'SUBQUERIES & ALIASSE', q:'Was ist eine Subquery (Unterabfrage)?', a:['Eine SELECT-Abfrage innerhalb einer anderen Abfrage','Eine Abfrage auf einer Untertabelle','Eine vereinfachte SELECT-Abfrage','Ein alternativer Name für JOIN'], c:0 },
  { realm:'SUBQUERIES & ALIASSE', q:'Was gibt diese Abfrage zurück?', code:'SELECT name FROM Kunde\nWHERE kdNr IN (\n  SELECT kdNr FROM Bestellung\n  WHERE betrag > 1000\n);', a:['Namen von Kunden, die Bestellungen über 1000 haben','Alle Bestellungen über 1000','Alle Kunden und ihre Bestellsummen','Kundennummern ohne Namen'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH XI — Fehler & Fehlermeldungen
  // ══════════════════════════════════════════════════
  { realm:'FEHLERMELDUNGEN', q:'Was bedeutet: Error 1136 – Column count doesn\'t match value count?', a:['Die Anzahl der Werte passt nicht zur Anzahl der Spalten bei INSERT','Ein Datentyp ist falsch','Eine Tabelle existiert nicht','Ein Primärschlüssel fehlt'], c:0 },
  { realm:'FEHLERMELDUNGEN', q:'Warum schlägt diese Abfrage fehl?', code:"INSERT INTO Vertrag(kdNr, vertragsNr)\nVALUES (1, 2, 3);", a:['3 Werte für 2 Spalten angegeben','Die Tabelle Vertrag existiert nicht','INSERT INTO ist falsch geschrieben','Klammern fehlen'], c:0 },
  { realm:'FEHLERMELDUNGEN', q:'Warum schlägt diese Abfrage fehl?', code:'SELECT name\nWHERE name = "Müller"\nFROM Kunde;', a:['FROM und WHERE sind vertauscht — korrekte Reihenfolge: SELECT → FROM → WHERE','SELECT ist falsch','name ist kein gültiger Spaltenname','Die Anführungszeichen sind falsch'], c:0 },
  { realm:'FEHLERMELDUNGEN', q:'Warum ist WHERE spalte = NULL falsch?', a:['NULL muss mit IS NULL geprüft werden, nicht mit =','= ist ein gültiger NULL-Vergleich','NULL ist kein gültiger Wert in SQL','WHERE darf kein NULL enthalten'], c:0 },

  // ══════════════════════════════════════════════════
  // REICH XII — Schlüsselwörter & Reihenfolge
  // ══════════════════════════════════════════════════
  { realm:'SCHLÜSSELWÖRTER', q:'Welches ist kein SQL-Schlüsselwort?', a:['GET','SELECT','FROM','WHERE'], c:0 },
  { realm:'SCHLÜSSELWÖRTER', q:'Was ist die korrekte Reihenfolge in einer vollständigen SELECT-Abfrage?', a:['SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT','FROM → SELECT → WHERE → ORDER BY','WHERE → FROM → SELECT → ORDER BY','SELECT → WHERE → FROM → GROUP BY'], c:0 },
  { realm:'SCHLÜSSELWÖRTER', q:'Was bedeutet * in SELECT * FROM tabelle?', a:['Alle Spalten der Tabelle','Alle Tabellen in der Datenbank','Alle Zeilen ohne Einschränkung','Alle Datenbanken'], c:0 },
  { realm:'SCHLÜSSELWÖRTER', q:'Was macht AS in SQL?', a:['Erstellt einen Alias (alternativen Namen)','Vergleicht zwei Werte','Ist eine Abkürzung für AND AND','Gehört zu DCL'], c:0 },
  { realm:'SCHLÜSSELWÖRTER', q:'Welche Anweisung gibt alle Daten aus der Tabelle Produkt aus?', a:['SELECT * FROM Produkt;','SHOW ALL Produkt;','LIST Produkt;','GET * FROM Produkt;'], c:0 },
  { realm:'SCHLÜSSELWÖRTER', q:'Wie nennt man die Zusammenfassung aller 4 SQL-Unterkategorien?', a:['DDL, DML, DCL, TCL','SQL-Typen 1 bis 4','Haupt-, Sub-, Meta- und Kontrollbefehle','Basis-, Erweiterungs-, Sicherheits- und Transaktionsbefehle'], c:0 },
];

// ─── UTILS ────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X',
               'XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX',
               'XXI','XXII','XXIII','XXIV','XXV','XXVI','XXVII','XXVIII','XXIX','XXX',
               'XXXI','XXXII','XXXIII','XXXIV','XXXV','XXXVI','XXXVII','XXXVIII','XXXIX','XL',
               'XLI','XLII','XLIII','XLIV','XLV','XLVI','XLVII','XLVIII','XLIX','L',
               'LI','LII','LIII','LIV','LV','LVI','LVII','LVIII','LIX','LX',
               'LXI','LXII','LXIII','LXIV','LXV','LXVI','LXVII','LXVIII','LXIX','LXX',
               'LXXI','LXXII','LXXIII','LXXIV','LXXV','LXXVI','LXXVII','LXXVIII','LXXIX','LXXX',
               'LXXXI','LXXXII','LXXXIII','LXXXIV','LXXXV','LXXXVI','LXXXVII','LXXXVIII','LXXXIX','XC',
               'XCI','XCII','XCIII','XCIV','XCV','XCVI','XCVII','XCVIII','XCIX','C'];

// ─── STATE ────────────────────────────────────────────────────
let questions = [], current = 0, score = 0, answered = false;

function prepareQuestions() {
  questions = shuffle(RAW).map(q => {
    const ct = q.a[q.c];
    const sa = shuffle(q.a);
    return { ...q, a: sa, c: sa.indexOf(ct) };
  });
}

// ─── STARS ────────────────────────────────────────────────────
function initStars() {
  const c = document.getElementById('stars');
  const ctx = c.getContext('2d');
  c.width = window.innerWidth; c.height = window.innerHeight;

  const stars = Array.from({length:200}, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    r: Math.random() * 1.4 + 0.2,
    a: Math.random() * 0.7 + 0.1,
    speed: Math.random() * 0.003 + 0.001,
    phase: Math.random() * Math.PI * 2,
  }));

  function draw(t) {
    ctx.clearRect(0,0,c.width,c.height);
    stars.forEach(s => {
      const alpha = s.a * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(240,192,96,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  window.addEventListener('resize', () => { c.width = window.innerWidth; c.height = window.innerHeight; });
}

// ─── FLOATING RUNES ───────────────────────────────────────────
const RUNE_CHARS = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ᛫᛭ᛋᛝ⚗⚘⚙⚛✦✧❦⁂';
function initRunes() {
  const field = document.getElementById('runeField');
  for (let i = 0; i < 22; i++) {
    const rune = document.createElement('div');
    rune.className = 'rune';
    rune.textContent = RUNE_CHARS[Math.floor(Math.random() * RUNE_CHARS.length)];
    rune.style.left = Math.random() * 100 + 'vw';
    rune.style.top = (20 + Math.random() * 70) + 'vh';
    rune.style.animationDuration = (12 + Math.random() * 20) + 's';
    rune.style.animationDelay = (-Math.random() * 20) + 's';
    rune.style.fontSize = (0.7 + Math.random() * 1.2) + 'rem';
    field.appendChild(rune);
  }
}

// ─── INTRO TYPING ─────────────────────────────────────────────
const INTRO_MSG =
  'Sei gegrüßt, Suchender. Vor dir liegt der Codex der Datenbankmagie. ' +
  'Meistere die heiligen Befehle — DDL, DML, DCL und TCL — und erlange den geheimen Zugangscode. ' +
  'Nur wer 90 der 100 Weisheitspunkte erreicht, darf das Wort erfahren. Die Prüfung beginnt …';

function typeIntro() {
  const el = document.getElementById('introTypeEl');
  let i = 0;
  function tick() {
    if (i < INTRO_MSG.length) {
      el.textContent = INTRO_MSG.slice(0, ++i);
      setTimeout(tick, i < 40 ? 35 : 18);
    } else {
      el.style.setProperty('--cursor','none');
      // remove cursor
      el.style.cssText += ';';
      document.getElementById('introBtns').style.display = 'flex';
    }
  }
  setTimeout(tick, 700);
}

// ─── SCREENS ──────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function startQuiz() {
  prepareQuestions();
  current = 0; score = 0;
  showScreen('screen-quiz');
  renderQ();
}

// ─── RENDER QUESTION ──────────────────────────────────────────
const GLYPHS = ['I','II','III','IV'];

function renderQ() {
  answered = false;
  const q = questions[current];
  const total = questions.length;

  // HUD
  document.getElementById('hudChapter').textContent = ROMAN[current] || String(current+1);
  document.getElementById('hudWisdom').textContent =
    current > 0 ? Math.round(score/current*100)+'%' : '—';

  // Progress
  const pct = current/total*100;
  document.getElementById('ppFill').style.width = pct+'%';
  const flame = document.getElementById('ppFlame');
  flame.style.left = `calc(${pct}% - 10px)`;

  // Question
  document.getElementById('qScrollNum').textContent = 'Spruch ' + (ROMAN[current] || String(current+1));
  document.getElementById('qRealm').textContent = q.realm;

  let displayText = q.q;
  if (q.code) displayText = displayText.split('\n\n')[0];
  document.getElementById('qText').textContent = displayText;

  const codexEl = document.getElementById('qCodex');
  if (q.code) { codexEl.textContent = q.code; codexEl.style.display = 'block'; }
  else codexEl.style.display = 'none';

  // Answers
  const wrap = document.getElementById('answersWrap');
  wrap.innerHTML = '';
  q.a.forEach((ans, i) => {
    const btn = document.createElement('button');
    btn.className = 'ans-scroll';

    const glyph = document.createElement('span');
    glyph.className = 'ans-glyph';
    glyph.textContent = ['Ⅰ','Ⅱ','Ⅲ','Ⅳ'][i] || String(i+1);

    const text = document.createElement('span');
    text.className = 'ans-text';

    if (ans.includes('\n')) {
      const pre = document.createElement('pre');
      pre.style.cssText = 'margin:0;font-size:.78rem;font-family:"Courier New",monospace;color:#c8d89a;background:rgba(0,0,0,.4);padding:6px 8px;border-left:2px solid #7a5518;overflow-x:auto;white-space:pre;margin-top:4px;';
      pre.textContent = ans;
      text.appendChild(pre);
    } else {
      text.textContent = ans;
    }

    btn.appendChild(glyph);
    btn.appendChild(text);
    btn.addEventListener('click', () => pick(btn, i, i === q.c));
    wrap.appendChild(btn);
  });

  document.getElementById('oracleFeedback').style.display = 'none';
  document.getElementById('btnNext').style.display = 'none';
  document.querySelector('.scroll-body').scrollTop = 0;
}

// ─── ORACLE MESSAGES ──────────────────────────────────────────
const ORACLE_OK = [
  '✦ Das Orakel spricht: Eure Weisheit leuchtet hell wie Sternenlicht.',
  '✦ So sei es geschrieben — die Antwort ist wahr und rein.',
  '✦ Die Magie des Wissens fließt durch Euch wie ein heiliger Strom.',
  '✦ Trefflich! Die Datenbankgötter neigen ihr Haupt vor Euch.',
  '✦ Richtig erkannt. Der Codex öffnet sich ein weiteres Mal.',
];
const ORACLE_ERR = [
  '✗ Das Orakel schweigt — doch die wahre Antwort leuchtet im Dunkel.',
  '✗ Irrtum, Wanderer. Betrachtet die markierte Wahrheit und schreitet voran.',
  '✗ Der Nebel trübte Euren Blick. Die richtige Antwort ist nun enthüllt.',
  '✗ Nicht jeder Pfad führt zum Licht. Merket Euch das Richtige.',
  '✗ Die Prüfung ist streng — doch das Wissen bleibt für immer.',
];

function pick(btn, idx, isCorrect) {
  if (answered) return;
  answered = true;
  document.querySelectorAll('.ans-scroll').forEach(b => b.disabled = true);

  const fb = document.getElementById('oracleFeedback');
  const fbIcon = document.getElementById('oracleIcon');
  const fbText = document.getElementById('oracleText');

  if (isCorrect) {
    btn.classList.add('correct');
    score++;
    fb.className = 'oracle-feedback ok';
    fbIcon.textContent = '🔮';
    fbText.textContent = ORACLE_OK[Math.floor(Math.random() * ORACLE_OK.length)];
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('.ans-scroll')[questions[current].c].classList.add('reveal');
    fb.className = 'oracle-feedback err';
    fbIcon.textContent = '🌑';
    fbText.textContent = ORACLE_ERR[Math.floor(Math.random() * ORACLE_ERR.length)];
  }
  document.getElementById('hudWisdom').textContent = Math.round(score/(current+1)*100)+'%';

  fb.style.display = 'flex';
  const nxt = document.getElementById('btnNext');
  nxt.style.display = 'inline-block';
}

function nextQ() {
  current++;
  if (current >= questions.length) showResult();
  else renderQ();
}

// ─── RESULT ───────────────────────────────────────────────────
function showResult() {
  showScreen('screen-result');
  document.getElementById('ppFill').style.width = '100%';

  const pct = score / questions.length;
  const pd = Math.round(pct * 100);
  const passed = pct >= THRESHOLD;

  document.getElementById('resSigil').textContent = passed ? '✦' : '☽';
  document.getElementById('resTitle').textContent =
    passed ? 'Meister des SQL-Codex' : 'Die Prüfung war zu schwer';
  document.getElementById('resTitle').className = 'res-title ' + (passed ? 'pass' : 'fail');
  document.getElementById('resPct').textContent = pd + '%';
  document.getElementById('resPct').className = 'res-pct ' + (passed ? 'pass' : 'fail');
  document.getElementById('resDetail').textContent = passed
    ? `${score} von ${questions.length} Sprüche gemeistert. Das magische Passwort wurde entsiegelt.`
    : `${score} von ${questions.length} Sprüche gemeistert. Mindestens 90 % werden verlangt. Wagt den Pfad erneut.`;

  const sb = document.getElementById('spellbox');
  if (passed) {
    sb.style.display = 'flex';
    typeSpell(document.getElementById('spellboxVal'), PASSWORD);
  } else {
    sb.style.display = 'none';
  }
}

function typeSpell(el, text) {
  el.textContent = '';
  let i = 0;
  const t = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) clearInterval(t);
  }, 60);
}

function copySpell() {
  navigator.clipboard.writeText(PASSWORD).then(() => {
    const btn = document.querySelector('.spellbox .spell-btn');
    const orig = btn.textContent;
    btn.textContent = '✓ Kopiert!';
    setTimeout(() => btn.textContent = orig, 2000);
  });
}

function restart() { startQuiz(); }

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initStars();
  initRunes();
  typeIntro();
  document.getElementById('btnStart').addEventListener('click', startQuiz);
  document.getElementById('btnNext').addEventListener('click', nextQ);
});
