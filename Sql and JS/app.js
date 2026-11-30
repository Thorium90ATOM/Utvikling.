const Database = require("better-sqlite3");

const db = new Database("skole.db");

console.log("Koblet til databasen");

const laerere = db.prepare(`
    SELECT * FROM laerer
`).all();

console.log(laerere);

const klasse = db.prepare(`
    SELECT * FROM klasse
`).all();

console.log(klasse);

