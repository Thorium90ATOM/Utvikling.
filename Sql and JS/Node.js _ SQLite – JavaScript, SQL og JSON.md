# Node.js + SQLite – JavaScript, SQL og JSON

## Mål for økten

I denne økten skal du bruke **JavaScript i Node.js til å arbeide med en SQLite-database**.

Vi skal ikke lage nettside eller API ennå. Målet er å forstå hvordan JavaScript kan kommunisere direkte med en database.

Etter økten skal du kunne:

- koble et Node.js-program til en SQLite-database
- kjøre SQL-spørringer fra JavaScript
- hente én eller flere rader fra databasen
- sette inn nye data
- endre eksisterende data
- bruke parametere (`?`) i SQL-spørringer
- forstå hvordan data fra SQLite blir til JavaScript-objekter
- gjøre JavaScript-data om til JSON

---

# 1. Fra forrige time

Vi fortsetter med databasen fra forrige time.

Databasen inneholder blant annet informasjon om:

- lærere
- klasser
- kontaktlærere

En lærer kan være kontaktlærer for en klasse, og en klasse kan ha flere kontaktlærere.

Vi bruker blant annet disse tabellene:

```text
laerer
-----------------------
id
fornavn
etternavn


klasse
-----------------------
id
klassenavn

kontaktlaerer
-----------------------
laerer_id
klasse_id
skoleaar

Tabellen `kontaktlaerer` kobler sammen lærere og klasser.

elever
-----------------------
id
fornavn
etternavn
epost

elev_klasse
-----------------------
elev_id
klasse_id
skoleaar

```


# 2. Opprett et Node.js-prosjekt

Lag en ny mappe til prosjektet.

Åpne terminalen i denne mappen og skriv:

```bash
npm init -y
```

Installer deretter `better-sqlite3`:

```bash
npm install better-sqlite3
```

Kopier databasen `skole.db` inn i prosjektmappen.

Prosjektet skal nå omtrent se slik ut:

```text
skole-node/
│
├── node_modules/
├── app.js
├── package.json
└── skole.db
```

Opprett filen:

```text
app.js
```

---

# 3. Koble JavaScript til databasen

Skriv følgende i `app.js`:

```js
const Database = require("better-sqlite3");

const db = new Database("skole.db");

console.log("Koblet til databasen");
```

Kjør programmet:

```bash
node app.js
```

Hvis alt fungerer, skal du få:

```text
Koblet til databasen
```

### Spørsmål

1. Hva gjør `require("better-sqlite3")`?
2. Hva tror du variabelen `db` inneholder?
3. Hva skjer hvis du skriver feil navn på databasefilen?

---

# 4. Hent alle lærerne

I SQL kan vi hente alle lærerne slik:

```sql
SELECT * FROM laerer;
```

Vi skal nå kjøre samme SQL-spørring fra JavaScript.

Legg til:

```js
const laerere = db.prepare(`
    SELECT * FROM laerer
`).all();

console.log(laerere);
```

Kjør:

```bash
node app.js
```

Studer resultatet.

### Oppgave 4.1

Hva slags JavaScript-datatype er `laerere`?

Er det:

- string
- number
- object
- array

---

### Oppgave 4.2

Hva slags datatype er én lærer?

Prøv:

```js
console.log(laerere[0]);
```

Hva får du?

---

### Oppgave 4.3

Prøv:

```js
console.log(laerere[0].fornavn);
```

Hva skjer?

Kan du skrive ut etternavnet til den første læreren?

---

# 5. Fra JavaScript til JSON

Dataene vi får fra SQLite er JavaScript-objekter.

Vi kan gjøre dem om til JSON.

Prøv:

```js
console.log(JSON.stringify(laerere));
```

Resultatet er litt vanskelig å lese.

Prøv derfor:

```js
console.log(JSON.stringify(laerere, null, 2));
```

### Oppgave 5.1

Hva er forskjellen på:

```js
console.log(laerere);
```

og:

```js
console.log(JSON.stringify(laerere, null, 2));
```

---

### Oppgave 5.2

Fullfør:

```text
SQLite
   ↓
________
   ↓
JavaScript array med objekter
   ↓
________
   ↓
JSON
```

---

# 6. Hent én lærer

Hvis vi vet ID-en til læreren, kan vi skrive:

```js
const laerer = db.prepare(`
    SELECT *
    FROM laerer
    WHERE id = ?
`).get(2);

console.log(laerer);
```

Legg merke til:

```sql
WHERE id = ?
```

Verdien til `?` kommer fra:

```js
.get(2)
```

SQL-spørringen blir altså i praksis:

```sql
WHERE id = 2
```

### Oppgave 6.1

Endre programmet slik at du henter læreren med `id = 3`.

---

### Oppgave 6.2

Prøv:

```js
console.log(laerer.fornavn);
```

Skriv deretter ut:

```text
Fornavn Etternavn
```

Eksempel:

```text
Kari Nilsen
```

---

### Oppgave 6.3

Hva er forskjellen på:

```js
.all()
```

og:

```js
.get()
```

Se spesielt på hva slags datatype du får tilbake.

---

# 7. Bruk SQL med JOIN

Vi vil finne kontaktlærerne til en klasse.

I databasen ligger informasjonen fordelt på tre tabeller:

```text
laerer
   ↑
   |
kontaktlaerer
   |
   ↓
klasse
```

Vi kan derfor bruke `JOIN`.

```js
const kontaktlaerere = db.prepare(`
    SELECT
        laerer.fornavn,
        laerer.etternavn,
        klasse.klassenavn
    FROM kontaktlaerer
    INNER JOIN laerer
        ON kontaktlaerer.laerer_id = laerer.id
    INNER JOIN klasse
        ON kontaktlaerer.klasse_id = klasse.id
    WHERE klasse.klassenavn = ?
`).all("2ITKA");

console.log(kontaktlaerere);
```

### Oppgave 7.1

Kjør programmet.

Hvor mange kontaktlærere har `2ITKA`?

---

### Oppgave 7.2

Endre:

```js
.all("2ITKA")
```

slik at du finner kontaktlærerne til en annen klasse.

---

### Oppgave 7.3

Skriv resultatet som JSON:

```js
console.log(
    JSON.stringify(kontaktlaerere, null, 2)
);
```

Du kan for eksempel få:

```json
[
  {
    "fornavn": "Per",
    "etternavn": "Olsen",
    "klassenavn": "2ITKA"
  },
  {
    "fornavn": "Kari",
    "etternavn": "Nilsen",
    "klassenavn": "2ITKA"
  }
]
```

### Tenk over

Finnes det en tabell i databasen som ser akkurat slik ut?

Hvor kommer denne strukturen fra?

---

# 8. Sett inn en ny lærer

Så langt har data gått denne veien:

```text
DATABASE
    ↓
   SQL
    ↓
JAVASCRIPT
```

Nå skal vi gå motsatt vei:

```text
JAVASCRIPT
    ↓
   SQL
    ↓
DATABASE
```

Lag følgende:

```js
const insert = db.prepare(`
    INSERT INTO laerer (fornavn, etternavn)
    VALUES (?, ?)
`);

const resultat = insert.run(
    "Ola",
    "Nordmann"
);

console.log(resultat);
```

Kjør programmet.

---

### Oppgave 8.1

Studer resultatet fra `run()`.

Prøv:

```js
console.log(resultat.changes);
```

Hva betyr denne verdien?

---

### Oppgave 8.2

Prøv:

```js
console.log(resultat.lastInsertRowid);
```

Hva tror du denne verdien forteller oss?

Kontroller svaret ved å se i databasen.

---

### Oppgave 8.3

Legg inn en ny lærer med et navn du velger selv.

Kontroller deretter at læreren finnes ved å bruke:

```sql
SELECT * FROM laerer;
```

fra JavaScript.

---

# 9. Sett inn data fra et JavaScript-objekt

Vi kan ha data lagret i et JavaScript-objekt:

```js
const nyLaerer = {
    fornavn: "Lise",
    etternavn: "Berg"
};
```

Vi kan bruke verdiene fra objektet i SQL-spørringen:

```js
const insert = db.prepare(`
    INSERT INTO laerer (fornavn, etternavn)
    VALUES (?, ?)
`);

insert.run(
    nyLaerer.fornavn,
    nyLaerer.etternavn
);
```

### Oppgave 9.1

Lag ditt eget objekt:

```js
const nyLaerer = {
    fornavn: "...",
    etternavn: "..."
};
```

Sett læreren inn i databasen.

---

### Oppgave 9.2

Skriv ut alle lærerne som JSON og kontroller at den nye læreren finnes.

---

# 10. Endre data – UPDATE

Vi skal endre etternavnet til en lærer.

I SQL kunne vi skrevet:

```sql
UPDATE laerer
SET etternavn = 'Pettersen'
WHERE id = 4;
```

Fra JavaScript kan vi gjøre det slik:

```js
const update = db.prepare(`
    UPDATE laerer
    SET etternavn = ?
    WHERE id = ?
`);

const resultat = update.run(
    "Pettersen",
    4
);

console.log(resultat.changes);
```

### Oppgave 10.1

Kjør koden.

Hva betyr det hvis:

```text
changes = 1
```

?

---

### Oppgave 10.2

Prøv å endre lærer:

```text
id = 9999
```

Hva blir:

```js
resultat.changes
```

?

Hvorfor?

---

### Oppgave 10.3

Etter en `UPDATE` bør vi kontrollere resultatet.

Skriv en `SELECT` som henter læreren du nettopp endret.

---

# 11. Legg til en kontaktlærer

En lærer blir ikke kontaktlærer ved at vi endrer raden i `laerer`.

Vi må legge til en rad i:

```text
kontaktlaerer
```

Vi vil for eksempel gjøre:

```text
lærer med id 4
```

til kontaktlærer for:

```text
klasse med id 1
```

Vi kan gjøre dette slik:

```js
const kontakt = db.prepare(`
    INSERT INTO kontaktlaerer (laerer_id, klasse_id)
    VALUES (?, ?)
`);

const resultat = kontakt.run(4, 1);

console.log(resultat);
```

### Oppgave 11.1

Finn ID-en til en lærer.

Finn deretter ID-en til en klasse.

Gjør læreren til kontaktlærer for denne klassen.

---

### Oppgave 11.2

Bruk `JOIN`-spørringen fra oppgave 7 for å kontrollere at læreren nå er kontaktlærer.

---

# 12. Lag funksjoner

Vi skal nå rydde litt i programmet.

I stedet for å skrive SQL overalt kan vi lage funksjoner.

### Hent alle lærere

```js
function getLaerere() {

    const sql = `
        SELECT *
        FROM laerer
        ORDER BY etternavn
    `;

    return db.prepare(sql).all();
}
```

Bruk funksjonen:

```js
const laerere = getLaerere();

console.log(
    JSON.stringify(laerere, null, 2)
);
```

---

### Oppgave 12.1 – `getLaerer()`

Lag funksjonen:

```js
function getLaerer(id) {

    // Din kode

}
```

Den skal kunne brukes slik:

```js
const laerer = getLaerer(2);

console.log(laerer);
```

---

### Oppgave 12.2 – `getKontaktlaerere()`

Lag funksjonen:

```js
function getKontaktlaerere(klassenavn) {

    // Din kode

}
```

Den skal kunne brukes slik:

```js
const resultat = getKontaktlaerere("2ITKA");

console.log(
    JSON.stringify(resultat, null, 2)
);
```

---

### Oppgave 12.3 – `addLaerer()`

Lag:

```js
function addLaerer(fornavn, etternavn) {

    // Din kode

}
```

Den skal kunne brukes slik:

```js
addLaerer("Ole", "Olsen");
```

---

### Oppgave 12.4 – `updateLaerer()`

Lag:

```js
function updateLaerer(id, etternavn) {

    // Din kode

}
```

Eksempel:

```js
updateLaerer(3, "Hansen");
```

---

# 13. Utfordring ⭐

Lag et JavaScript-objekt som representerer en ny lærer:

```js
const person = {
    fornavn: "Sara",
    etternavn: "Johansen",
    klasse_id: 2
};
```

Programmet skal:

1. legge `Sara Johansen` inn i `laerer`
2. finne ID-en til den nye læreren
3. gjøre henne til kontaktlærer for klassen med ID `2`
4. hente kontaktlærerne til klassen fra databasen
5. skrive resultatet som JSON

### Hint

Når du legger til læreren:

```js
const resultat = insert.run(...);
```

finner du den nye ID-en her:

```js
resultat.lastInsertRowid
```

---

# 14. Ekstra utfordring ⭐⭐

Kan du lage en funksjon:

```js
function addKontaktlaerer(laerer) {

}
```

slik at denne koden fungerer?

```js
const laerer = {
    fornavn: "Thomas",
    etternavn: "Berg",
    klasse_id: 1
};

addKontaktlaerer(laerer);
```

Funksjonen skal både:

- opprette læreren
- finne den nye lærerens ID
- koble læreren til riktig klasse

---

# 15. Oppsummering

I dag har vi arbeidet med tre forskjellige ting:

## SQL

SQL snakker med databasen:

```sql
SELECT * FROM laerer;
```

```sql
INSERT INTO laerer ...
```

```sql
UPDATE laerer ...
```

---

## JavaScript

JavaScript bestemmer hva programmet skal gjøre:

```js
const laerere = db.prepare(sql).all();
```

Data fra databasen kan brukes som vanlige JavaScript-data:

```js
console.log(laerere[0].fornavn);
```

---

## JSON

Data kan representeres som JSON:

```json
{
  "id": 1,
  "fornavn": "Anne",
  "etternavn": "Hansen"
}
```

JavaScript kan gjøre objekter om til JSON:

```js
JSON.stringify(laerere, null, 2);
```

---

# 16. Før du går

Sjekk om du kan svare på disse spørsmålene:

1. Hva gjør `db.prepare()`?
2. Hva er forskjellen på `.all()` og `.get()`?
3. Hva gjør `.run()`?
4. Hva betyr `?` i en SQL-spørring?
5. Hva får JavaScript tilbake når vi bruker `SELECT`?
6. Hva er forskjellen på et JavaScript-objekt og JSON?
7. Hvordan legger vi til en ny rad i databasen?
8. Hvordan endrer vi en eksisterende rad?
9. Hvorfor trenger vi tabellen `kontaktlaerer`?
10. Hvordan kan vi finne ID-en til en rad vi nettopp har satt inn?

## Det viktigste fra økten

```text
        SELECT
SQLite ─────────→ JavaScript
                    │
                    ↓
             object / array
                    │
                    ↓
                  JSON


JavaScript
    │
    │ INSERT / UPDATE
    ↓
  SQLite
```

Neste steg er å undersøke hvordan slike JSON-data kan **sendes mellom forskjellige programmer**.