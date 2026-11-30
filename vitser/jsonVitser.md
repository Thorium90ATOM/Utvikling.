# Arbeidsark: Fra database til JSON og JavaScript


---

## Mål for økten

Etter denne økten skal du kunne:

- foreslå hvordan data fra JSON kan lagres i en relasjonsdatabase
- forklare hva et JavaScript-objekt er
- se sammenhengen mellom databaserader og JavaScript-objekter
- forklare forskjellen på JSON og JavaScript-data
- bruke `JSON.parse()`
- hente ut verdier fra objekter
- bruke løkker på arrays med objekter
- filtrere hvilke data som skal skrives ut

---

# 1. Se på JSON-dataene

Vi har fått følgende data fra et vitse-API.

JSON-en inneholder flere vitser:

```javascript
const vitserJson = `{
    "error": false,
    "amount": 10,
    "jokes": [
        {
            "category": "Programming",
            "type": "twopart",
            "setup": "What is a dying programmer's last program?",
            "delivery": "Goodbye, world!",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 55,
            "safe": true,
            "lang": "en"
        },

        {
            "category": "Programming",
            "type": "single",
            "joke": "Algorithm: A word used by programmers when they don't want to explain how their code works.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 50,
            "safe": true,
            "lang": "en"
        }
    ]
}`;
```



---

# 2. Hvordan kunne dette vært lagret i en database?

Tenk deg at vitsene egentlig ligger lagret i en SQLite-database.

En av vitsene ser slik ut:

```json
{
    "category": "Programming",
    "type": "twopart",
    "setup": "What is a dying programmer's last program?",
    "delivery": "Goodbye, world!",
    "id": 55,
    "safe": true,
    "lang": "en"
}
```

## Oppgave 1

Lag forslag til en database som kan lagre vitser. Den skal inneholde minst to tabeller

Tenk gjennom hvilke kolonner du trenger.

Start gjerne slik:

```text
vits
-------------------------
id
category
...
```

### Spørsmål

1. Hvilke kolonner bør være `PRIMARY KEY`?
2. Hva med `FOREIGN KEY`
3. Hvilke kolonner bør være `TEXT`?
4. Hvordan kan vi lagre `true` og `false` i SQLite?
5. Hva gjør vi med `setup` og `delivery` når vitsen har typen `single`?
6. Hva gjør vi med `joke` når typen er `twopart`?

---

## Oppgave 2

Skriv et forslag til `CREATE TABLE`.

Eksempel på starten:

```sql
CREATE TABLE vits (
    id INTEGER PRIMARY KEY,
    category TEXT,
    ...
);
```

---

# 3. Fra databaserad til JavaScript-objekt

Hvis vi henter én rad fra databasen, kan resultatet i JavaScript se slik ut:

```javascript
const vits = {
    id: 55,
    category: "Programming",
    type: "twopart",
    setup: "What is a dying programmer's last program?",
    delivery: "Goodbye, world!",
    safe: true,
    lang: "en"
};
```

Dette er et **JavaScript-objekt**.

Et objekt består av:

```text
egenskap : verdi
```

Eksempel:

```javascript
category: "Programming"
```

Her er:

```text
category
```

egenskapen, mens:

```text
"Programming"
```

er verdien.

---

## Oppgave 3

Lag ditt eget JavaScript-objekt som representerer denne vitsen:

```text
ID: 13

Kategori: Programming

Type: twopart

Setup:
Why does no one like SQLrillex?

Delivery:
He keeps dropping the database.

Safe:
true

Language:
en
```

Start slik:

```javascript
const vits = {

};
```

---

## Oppgave 4

Skriv ut følgende fra objektet:

```javascript
console.log(vits.id);
```

Skriv deretter ut:

- kategori
- type
- setup
- delivery
- språk

Til slutt skal utskriften se omtrent slik ut:

```text
Programming

Why does no one like SQLrillex?
He keeps dropping the database.
```

---

# 4. Objekt versus JSON

Et JavaScript-objekt kan se slik ut:

```javascript
const vits = {
    id: 13,
    category: "Programming",
    type: "twopart"
};
```

JSON-data kan se slik ut:

```json
{
    "id": 13,
    "category": "Programming",
    "type": "twopart"
}
```

De ser nesten like ut.

Forskjellen er:

> JSON er et tekstformat for data.

> Et JavaScript-objekt er en datastruktur JavaScript kan arbeide med.

---

## Oppgave 5

Hva tror du disse betyr?

```text
{ }
```

og:

```text
[ ]
```

Skriv med egne ord hva som er forskjellen på:

```javascript
{
    id: 1,
    navn: "Test"
}
```

og:

```javascript
[
    {
        id: 1,
        navn: "Test"
    },
    {
        id: 2,
        navn: "Ny test"
    }
]
```

---

# 5. Gjør JSON om til JavaScript

Vi har JSON-dataene lagret i variabelen:

```javascript
vitserJson
```

Akkurat nå er dette tekst.

Sjekk:

```javascript
console.log(typeof vitserJson);
```

Hva får du?

---

Vi kan gjøre JSON om til JavaScript-data med:

```javascript
JSON.parse()
```

Lag funksjonen:

```javascript
function lesJSON(json) {
    return JSON.parse(json);
}
```

Bruk funksjonen:

```javascript
const vitser = lesJSON(vitserJson);
```

---

## Oppgave 6

Skriv:

```javascript
console.log(vitser);
```

Undersøk resultatet i konsollen.

Deretter:

```javascript
console.log(vitser.amount);
```

Hva får du?

---

# 6. Finn arrayen med vitser

JSON-strukturen ser omtrent slik ut:

```text
vitser
│
├── error
├── amount
│
└── jokes
      │
      ├── objekt
      ├── objekt
      ├── objekt
      └── ...
```

`vitser` er et objekt.

`vitser.jokes` er en array.

---

## Oppgave 7

Prøv:

```javascript
console.log(vitser.jokes);
```

Deretter:

```javascript
console.log(vitser.jokes[0]);
```

Deretter:

```javascript
console.log(vitser.jokes[0].type);
```

Til slutt:

```javascript
console.log(vitser.jokes[0].setup);
```

### Forklar

Hva er forskjellen på:

```javascript
vitser
```

```javascript
vitser.jokes
```

```javascript
vitser.jokes[0]
```

```javascript
vitser.jokes[0].setup
```

---

# 7. Loop gjennom alle vitsene

Siden `vitser.jokes` er en array, kan vi bruke en løkke.

```javascript
for (const vits of vitser.jokes) {
    console.log(vits);
}
```

---

## Oppgave 8

Endre løkken slik at den bare skriver ut typen:

```text
twopart
twopart
single
...
```

---

## Oppgave 9

Endre løkken slik at den bare skriver ut `id`.

---

# 8. Skriv bare ut single-vitser

Vitsene har to forskjellige typer:

```text
single
```

og:

```text
twopart
```

En `single`-vits har:

```javascript
vits.joke
```

En `twopart`-vits har:

```javascript
vits.setup
vits.delivery
```

---

## Oppgave 10

Bruk en `if`-setning til å skrive ut **bare single-vitser**.

Start slik:

```javascript
for (const vits of vitser.jokes) {

    if (vits.type === "single") {

        // skriv ut vitsen

    }

}
```

Utskriften skal bare inneholde vitsene som har:

```javascript
type === "single"
```

---

# 9. Skriv bare ut twopart-vitser

Lag en ny løkke som bare skriver ut:

```javascript
setup
```

og:

```javascript
delivery
```

for vitser som har:

```javascript
type === "twopart"
```

Eksempel:

```text
Why does no one like SQLrillex?

He keeps dropping the database.
```

---

# 10. Hvorfor fungerer ikke dette alltid?

Hva tror du skjer dersom du skriver:

```javascript
console.log(vits.delivery);
```

på en vits som har:

```javascript
type === "single"
```

Undersøk dette.

### Spørsmål

Hvorfor får vi:

```text
undefined
```

på noen av vitsene?

---

# 11. Skriv ut annenhver vits

En array har indekser:

```text
0
1
2
3
4
5
6
7
8
9
```

Hvis vi vil skrive ut annenhver vits kan vi bruke indeksen.

Bruk en vanlig `for`-løkke:

```javascript
for (let i = 0; i < vitser.jokes.length; i++) {

    console.log(vitser.jokes[i]);

}
```

---

## Oppgave 11

Endre løkken slik at den skriver ut vits nummer:

```text
0
2
4
6
8
```

Tips:

```javascript
i += 2
```

---

## Oppgave 12

Skriv bare ut teksten til annenhver vits.

Du må huske at noen vitser er:

```text
single
```

og noen er:

```text
twopart
```

Du trenger derfor også en `if`-setning.

---

# 12. En annen måte å finne annenhver

Vi kan også bruke modulus-operatoren:

```javascript
%
```

Eksempel:

```javascript
4 % 2
```

gir:

```text
0
```

fordi 4 kan deles på 2 uten rest.

---

## Oppgave 13

Bruk følgende løkke:

```javascript
for (let i = 0; i < vitser.jokes.length; i++) {

    if (i % 2 === 0) {

        console.log(vitser.jokes[i]);

    }

}
```

Hva betyr:

```javascript
i % 2 === 0
```

?

---

# 13. Tell antall single-vitser

Lag en variabel:

```javascript
let antallSingle = 0;
```

Loop gjennom alle vitsene.

Hver gang du finner:

```javascript
type === "single"
```

skal du øke telleren:

```javascript
antallSingle++;
```

---

## Oppgave 14

Programmet skal til slutt skrive:

```text
Antall single-vitser: 4
```

Tallet vil avhenge av JSON-dataene dine.

---

# 14. Tell antall twopart-vitser

Gjør det samme for:

```javascript
type === "twopart"
```

Skriv til slutt ut begge:

```text
Single: 4
Twopart: 6
```

---

# 15. Finn en bestemt vits

Lag kode som bare skriver ut vitsen med:

```javascript
id === 13
```

Tips:

```javascript
if (vits.id === 13) {

}
```

---

# 16. Finn den første single-vitsen

Lag en løkke som finner den første vitsen med:

```javascript
type === "single"
```

Skriv ut vitsen.

Ekstra:

Bruk:

```javascript
break;
```

slik at løkken stopper når den første er funnet.

---

# 17. Undersøk flags

En vits har også:

```javascript
flags
```

Eksempel:

```javascript
flags: {
    nsfw: false,
    religious: false,
    political: false,
    racist: false,
    sexist: false,
    explicit: false
}
```

Dette betyr at vi har et objekt inne i et objekt.

Vi kan skrive:

```javascript
console.log(vits.flags);
```

eller:

```javascript
console.log(vits.flags.political);
```

---

## Oppgave 17

Skriv ut verdien av:

```javascript
nsfw
```

på den første vitsen.

Hint:

```javascript
vitser.jokes[0]
```

---

# 18. Fra database til API

Tenk deg at vi har denne SQL-spørringen:

```sql
SELECT *
FROM vits;
```

I Node.js kunne resultatet blitt:

```javascript
[
    {
        id: 55,
        category: "Programming",
        type: "twopart"
    },

    {
        id: 50,
        category: "Programming",
        type: "single"
    }
]
```

Dette er:

> en array med JavaScript-objekter

En server kunne deretter laget:

```javascript
const response = {
    error: false,
    amount: vitser.length,
    jokes: vitser
};
```

Deretter kunne serveren sendt dette som JSON.

---

## Oppgave 18

Forklar kjeden:

```text
DATABASE
   │
   │ SQL
   ▼

ARRAY MED OBJEKTER
   │
   ▼

JAVASCRIPT-OBJEKT
   │
   ▼

JSON
```

Skriv 2–4 setninger med egne ord.

---

# 19. Ekstraoppgave: tilfeldig vits

Vi kan lage et tilfeldig tall med:

```javascript
Math.random()
```

For å lage et tilfeldig array-indeks kan vi bruke:

```javascript
const tilfeldig = Math.floor(
    Math.random() * vitser.jokes.length
);
```

Da kan vi hente:

```javascript
const vits = vitser.jokes[tilfeldig];
```

---

## Oppgave 19

Lag et program som skriver ut én tilfeldig vits.

Programmet må fungere både for:

```text
single
```

og:

```text
twopart
```

---

# 20. Ekstraoppgave: lag en funksjon

Lag en funksjon:

```javascript
function skrivVits(vits) {

}
```

Funksjonen skal undersøke om vitsen er:

```text
single
```

eller:

```text
twopart
```

og skrive den ut riktig.

Da kan du gjøre:

```javascript
for (const vits of vitser.jokes) {
    skrivVits(vits);
}
```

---

# Oppsummering

I denne økten har vi sett sammenhengen mellom:

```text
DATABASE
   │
   ▼
rader
   │
   ▼
JavaScript-objekter
   │
   ▼
array med objekter
   │
   ▼
JSON
```

Vi har også brukt:

```javascript
JSON.parse()
```

for å gjøre:

```text
JSON-tekst
```

om til:

```text
JavaScript-data
```

---

## Viktige begreper

### Objekt

```javascript
{
    id: 55,
    type: "twopart"
}
```

### Array

```javascript
[
    {...},
    {...},
    {...}
]
```

### Objekt inne i array

```javascript
vitser.jokes[0]
```

### Egenskap i objekt

```javascript
vitser.jokes[0].type
```

### JSON til JavaScript

```javascript
JSON.parse(json)
```

---

# Avsluttende spørsmål

Svar kort med egne ord:

1. Hva er forskjellen på JSON og et JavaScript-objekt?
2. Hva er forskjellen på et objekt og en array?
3. Hva gjør `JSON.parse()`?
4. Hva er `vitser`?
5. Hva er `vitser.jokes`?
6. Hva er `vitser.jokes[0]`?
7. Hvorfor har ikke alle vitsene `delivery`?
8. Hvordan kan en SQL-spørring ende opp som JSON i et API?