//v2.jokeapi.dev/joke/Programming?safe-mode&amount=10
const Database = require("better-sqlite3");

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
            "type": "twopart",
            "setup": "Why do programmers prefer using the dark mode?",
            "delivery": "Because light attracts bugs.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 231,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Programming",
            "type": "twopart",
            "setup": "What do you call a developer who doesn't comment code?",
            "delivery": "A developer.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 14,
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
        },
        {
            "category": "Programming",
            "type": "twopart",
            "setup": "Why does no one like SQLrillex?",
            "delivery": "He keeps dropping the database.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 13,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Programming",
            "type": "single",
            "joke": "How do you tell HTML from HTML5?\\n- Try it out in Internet Explorer\\n- Did it work?\\n- No?\\n- It's HTML5.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 43,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Programming",
            "type": "twopart",
            "setup": "How do you generate a random string?",
            "delivery": "Put a Windows user in front of Vim and tell them to exit.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 126,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Programming",
            "type": "twopart",
            "setup": "What do you get if you lock a monkey in a room with a typewriter for 8 hours?",
            "delivery": "A regular expression.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 26,
            "safe": true,
            "lang": "en"
        },
        {
            "category": "Programming",
            "type": "single",
            "joke": "I have a joke about Stack Overflow, but you would say it's a duplicate.",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "safe": true,
            "id": 300,
            "lang": "en"
        },
        {
            "category": "Programming",
            "type": "single",
            "joke": "The six stages of debugging:\\n1. That can't happen.\\n2. That doesn't happen on my machine.\\n3. That shouldn't happen.\\n4. Why does that happen?\\n5. Oh, I see.\\n6. How did that ever work?",
            "flags": {
                "nsfw": false,
                "religious": false,
                "political": false,
                "racist": false,
                "sexist": false,
                "explicit": false
            },
            "id": 122,
            "safe": true,
            "lang": "en"
        }
    ]
}`


function lesJSON(json) {
    return JSON.parse(json);
}

const vitser = lesJSON(vitserJson);
//console.log("vitser", vitser);

let antallVitser = vitser.amount;
console.log("antallVitser", antallVitser);

for (let i = 0; i < antallVitser; i++) {
    let vits = vitser.jokes[i];
    console.log("vits", vits);
}

function insertcategory(category){
const sql = `INSERT OR IGNORE INTO category (code, name) VALUES (?, ?)`;
db.prepare(sql).run(category.code, category.name);

}

const kategori = {
    code: "CUL",
    name: "Culture"
};

const db = new Database("vitser.db");

function insertlanguage(language) {
    const sql = `INSERT OR IGNORE INTO language (code, name) VALUES (?, ?)`;
    db.prepare(sql).run(language.code, language.name);
}

function insertjoke(joke){

    const text = joke.joke ?? joke.setup;
    const existing = db.prepare(`
        SELECT id FROM joke
        WHERE category_code = ? AND text = ? AND language_code = ?;
    `).get(joke.categoryCode, text, joke.lang);

    if (existing) {
        return;
    }

    const sql = `
        INSERT INTO joke (
            category_code,
            twopart,
            text,
            language_code
        )
        VALUES (?, ?, ?, ?);
    `;

    const result = db.prepare(sql).run(
        joke.categoryCode,
        joke.type === "twopart" ? 1 : 0,
        text,
        joke.lang
    );

    if (joke.type === "twopart") {
        const deliverySql = `
            INSERT INTO delivery (joke_id, tekst)
            VALUES (?, ?);
        `;
        db.prepare(deliverySql).run(result.lastInsertRowid, joke.delivery);
    }
}

insertcategory(kategori);

const nyttSprak = {
    code: "no",
    name: "Norwegian"
};

insertlanguage(nyttSprak);

const nyVits = {
    categoryCode: "CUL",
    type: "twopart",
    setup: "Hvorfor gikk boka til legen?",
    delivery: "Fordi den hadde mange problemer.",
    lang: "no"
};

insertjoke(nyVits);

