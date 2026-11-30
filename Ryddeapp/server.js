const express = require('express');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const app = express();
const PORT = process.env.PORT || 3000;

// Koble til SQLite-databasen
const db = new DatabaseSync(path.join(__dirname, 'ryddeapp.db'));

// Sørg for at tabellene finnes
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS chores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL DEFAULT '',
    points INTEGER NOT NULL DEFAULT 10
  );

  CREATE TABLE IF NOT EXISTS completed_chores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id),
    chore_id INTEGER NOT NULL REFERENCES chores(id),
    completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

// Sjekk om points-kolonnen finnes i chores (i tilfelle eldre tabell)
const choreCols = db.prepare('PRAGMA table_info(chores)').all().map(c => c.name);
if (!choreCols.includes('points')) {
  db.exec('ALTER TABLE chores ADD COLUMN points INTEGER NOT NULL DEFAULT 10');
}

// Legg inn standardbrukere hvis tomt
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
if (userCount === 0) {
  const insertUser = db.prepare('INSERT INTO users (name, username, password_hash) VALUES (?, ?, ?)');
  insertUser.run('Ola', 'ola', 'pass123');
  insertUser.run('Kari', 'kari', 'pass123');
  insertUser.run('Per', 'per', 'pass123');
}

// Legg inn standardoppgaver hvis tomt
const choreCount = db.prepare('SELECT COUNT(*) as count FROM chores').get().count;
if (choreCount === 0) {
  const insertChore = db.prepare('INSERT INTO chores (name, description, points) VALUES (?, ?, ?)');
  insertChore.run('Vaske opp', 'Vask opp og rydd inn i oppvaskmaskinen.', 15);
  insertChore.run('Støvsuge', 'Støvsug gulv i stue og fellesrom.', 20);
  insertChore.run('Rydde stua', 'Rydd bort leker, bøker og rot.', 10);
  insertChore.run('Gå ut med søpla', 'Tøm søppelbøttene og bær ut i containeren.', 5);
  insertChore.run('Lage middag', 'Lag middag til familien og rydd kjøkkenbenken.', 25);
  insertChore.run('Vaske badet', 'Vask speil, vask og toalett grundig.', 30);
}

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Forside-rute
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Ryddeapp.html'));
});

// --- REST API ENDEPUNKTER ---

// Hent alle oppgaver med poeng
app.get('/api/chores', (req, res) => {
  try {
    const chores = db.prepare('SELECT id, name, description, points FROM chores ORDER BY points DESC').all();
    res.json(chores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Legg til en ny oppgave med poeng
app.post('/api/chores', (req, res) => {
  try {
    const { name, description = '', points = 10 } = req.body;
    if (!name || name.trim() === '') {
      return res.status(400).json({ error: 'Oppgaven må ha et navn' });
    }
    const stmt = db.prepare('INSERT INTO chores (name, description, points) VALUES (?, ?, ?)');
    const info = stmt.run(name.trim(), description.trim(), Number(points) || 10);
    res.status(201).json({ id: info.lastInsertRowid, name, description, points });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Hent alle brukere
app.get('/api/users', (req, res) => {
  try {
    const users = db.prepare('SELECT id, name, username FROM users ORDER BY name ASC').all();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Hent poengstatistikk / poengtavle (Leaderboard)
app.get('/api/points', (req, res) => {
  try {
    const stats = db.prepare(`
      SELECT 
        u.id as user_id,
        u.name as user_name,
        COUNT(cc.id) as completed_count,
        COALESCE(SUM(c.points), 0) as total_points
      FROM users u
      LEFT JOIN completed_chores cc ON u.id = cc.user_id
      LEFT JOIN chores c ON cc.chore_id = c.id
      GROUP BY u.id
      ORDER BY total_points DESC, completed_count DESC
    `).all();

    // Beregn også totalsum for hele husstanden
    const totalHousehold = stats.reduce((acc, curr) => acc + Number(curr.total_points), 0);
    const totalChoresDone = stats.reduce((acc, curr) => acc + Number(curr.completed_count), 0);

    res.json({
      leaderboard: stats,
      householdPoints: totalHousehold,
      totalCompleted: totalChoresDone
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Hent alle utførte oppgaver (med brukernavn, oppgavenavn og poeng)
app.get('/api/completed', (req, res) => {
  try {
    const completed = db.prepare(`
      SELECT 
        cc.id,
        cc.completed_at,
        u.id as user_id,
        u.name as user_name,
        c.id as chore_id,
        c.name as chore_name,
        c.points
      FROM completed_chores cc
      JOIN users u ON cc.user_id = u.id
      JOIN chores c ON cc.chore_id = c.id
      ORDER BY cc.id DESC
      LIMIT 50
    `).all();
    res.json(completed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Brukernavn og passord må fylles ut' });
    }

    const fetchUser = db
      .prepare('SELECT id, name, username, password_hash FROM users WHERE username = ?')
      .get(username);

    if (!fetchUser) {
      return res.status(401).json({ error: 'Ugyldig brukernavn eller passord' });
    }

    const match = await bcrypt.compare(password, fetchUser.password_hash);
    if (match) {
      res.json({
        success: true,
        user: { id: fetchUser.id, name: fetchUser.name, username: fetchUser.username }
      });
    } else {
      res.status(401).json({ error: 'Ugyldig brukernavn eller passord' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// Registrer en utført oppgave
app.post('/api/completed', (req, res) => {
  try {
    const { user_id, chore_id } = req.body;
    if (!user_id || !chore_id) {
      return res.status(400).json({ error: 'Både bruker og oppgave må velges' });
    }

    const chore = db.prepare('SELECT name, points FROM chores WHERE id = ?').get(chore_id);
    const user = db.prepare('SELECT name FROM users WHERE id = ?').get(user_id);

    if (!chore || !user) {
      return res.status(404).json({ error: 'Ugyldig bruker eller oppgave' });
    }

    const stmt = db.prepare('INSERT INTO completed_chores (user_id, chore_id) VALUES (?, ?)');
    const info = stmt.run(user_id, chore_id);

    res.status(201).json({
      success: true,
      message: `${user.name} tjente +${chore.points} poeng for "${chore.name}"! 🎉`,
      id: info.lastInsertRowid,
      pointsEarned: chore.points
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start serveren
app.listen(PORT, () => {
  console.log(`🚀 Ryddeapp kjører på http://localhost:${PORT}`);
});
