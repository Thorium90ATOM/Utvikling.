
const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
const PORT = 3000;

const db = new Database("music.db");
db.pragma("foreign_keys = ON");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// 1. Hent alle sjangre
app.get("/api/genres", (req, res) => {
    const genres = db.prepare(`
        SELECT id, name
        FROM genre
        ORDER BY name
    `).all();

    res.json(genres);
});

app.get("/api/artists/:genreId", (req, res) =>{
    console.log("hent artister fra backend:");
    const artists = db.prepare(`
        select artist.id, artist.name, artist.country
        from artist 
        inner join artist_genre
        on artist.id =artist_genre.artist_id
        where artist_genre.genre_id = ?
        order by artist.name
        `).all(req.params.genreId);
         res.json(artists);
});

app.listen(PORT, () => {
    console.log(`MusicFinder kjører på http://localhost:${PORT}`);
});

app.post("/api/artists", (req, res) => {
    const { name, country, description } = req.body;

    if (!name) {
        return res.status(400).json({ error: "Navn på artist må oppgis" });
    }

    try {
        const result = db.prepare(`
            INSERT INTO artist (name, country, description)
            VALUES (?, ?, ?)
        `).run(name, country, description);

        const newArtist = db.prepare(`
            SELECT *
            FROM artist
            WHERE id = ?
        `).get(result.lastInsertRowid);

        res.status(201).json(newArtist);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});