
# MusicFinder


SQLite → SQL → Node/Express → JSON → fetch() → HTML

## Start prosjektet

1. Åpne terminal i prosjektmappen.
2. Kjør:

```bash
npm install
npm start
```

3. Åpne:


## Filer

- `music.db` – ferdig SQLite-database med testdata
- `database.sql` – CREATE TABLE + INSERT-setninger
- `server.js` – Express-backend og API
- `public/index.html` – frontend
- `public/app.js` – fetch og DOM
- `public/style.css` – enkel styling



YouTube-feltene peker til YouTube-søk etter artist, sang og "official", i stedet for å være avhengige av at en bestemt videoadresse alltid er den samme.

Et naturlig elevløp er å skjule `public/` i starten og bare arbeide med database og API. Deretter kan frontend introduseres når API-endepunktene virker.
