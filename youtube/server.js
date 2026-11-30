const path = require('path');
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const db = new Database(path.join(__dirname, 'music.db'));
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/YouTube.ico', (request, response) => {
  response.sendFile(path.join(__dirname, 'YouTube.ico'));
});

app.get('/api/genres', (request, response) => {
  const genres = db.prepare('SELECT id, name FROM genre ORDER BY name COLLATE NOCASE').all();
  response.json(genres);
});

app.get('/api/search', (request, response) => {
  const searchTerm = String(request.query.q || '').trim();
  const genreId = String(request.query.genre || '').trim();
  const searchPattern = `%${searchTerm}%`;

  const results = db.prepare(`
    SELECT
      video.id,
      video.title,
      video.youtube_id,
      artist.name AS artist,
      artist.country,
      GROUP_CONCAT(DISTINCT genre.name) AS genres
    FROM video
    JOIN artist ON artist.id = video.artist_id
    JOIN artist_genre ON artist_genre.artist_id = artist.id
    JOIN genre ON genre.id = artist_genre.genre_id
    WHERE (
      @searchTerm = '' OR
      artist.name LIKE @searchPattern OR
      video.title LIKE @searchPattern OR
      genre.name LIKE @searchPattern
    )
    AND (@genreId = '' OR EXISTS (
      SELECT 1
      FROM artist_genre selected_artist_genre
      WHERE selected_artist_genre.artist_id = artist.id
        AND selected_artist_genre.genre_id = @genreId
    ))
    GROUP BY video.id
    ORDER BY artist.name COLLATE NOCASE, video.title COLLATE NOCASE
  `).all({ searchTerm, searchPattern, genreId });

  response.json(results.map((result) => ({
    ...result,
    genres: result.genres ? result.genres.split(',') : [],
    youtube_url: result.youtube_id.startsWith('http')
      ? result.youtube_id
      : `https://www.youtube.com/watch?v=${result.youtube_id}`
  })));
});

app.listen(port, () => {
  console.log(`MusicFinder running at http://localhost:${port}`);
});