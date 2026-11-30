const express = require("express");
const path = require("path");
const sqlite3 = require('better-sqlite3')
const db = sqlite3('./ryddeapp.db', {verbose: console.log})
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');


dotenv.config()
const session = require('express-session');
const app = express()
const staticPath = path.join(__dirname, 'public')


app.use(express.urlencoded({ extended: true }));


app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}))



// Define your middleware and routes here


app.post('/user-add', (req, res) => {
    console.log(req.body)
    addUser(req.body.username, req.body.password)
    res.sendFile(path.join(__dirname, "public/app.html"));
     
 });
 
 app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, "public/login.html"));
});

app.post('/login', async (req, res) => {
    const user = await getUser(req.body.username, req.body.password);

    if (user) {
        req.session.username = user.username;
        req.session.userId = user.id;

        res.json({
            success: true,
            username: user.username
        });
    } else {
        res.status(401).json({
            success: false,
            message: 'Feil brukernavn eller passord'
        });
    }
});

async function getUser(username, password) {

    const user = db.prepare(`
        SELECT id, username, password
        FROM user
        WHERE username = ?
    `).get(username);

    if (!user) {
        return null;
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
        return {
            id: user.id,
            username: user.username
        };
    }
    else return null ;
}

app.get('/logout', (req, res) => {
    req.session.destroy()
    res.sendFile(path.join(__dirname, "public/login.html"));
})

function checkLoggedIn(req, res, next) {
    
    if (!req.session.username) {
        res.redirect('/login');
        return;
    }
    next();
}


app.get('/currentUser', checkLoggedIn, (req, res) => {
    res.json({
        id: req.session.userId,
        username: req.session.username
    });
});

app.get('/', checkLoggedIn, (req, res) => {
    res.sendFile(path.join(__dirname, "app/app.html"));
});
  
app.get('/app', checkLoggedIn, (req, res) => {
    res.sendFile(path.join(__dirname, "app/app.html"));
});

app.get('/api/tasks',  checkLoggedIn, (req, res) => {
    const tasks = db.prepare(`
        SELECT id, name, description, points
        FROM task
    `).all();

    res.json(tasks);
});


//denne må defineres etter middleware. 
//Jeg prøvde å flytte den opp, for å rydde i koden og da fungerte det ikke
app.use(express.static(staticPath));


app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});





