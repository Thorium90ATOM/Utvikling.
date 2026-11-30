
PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS play_log;
DROP TABLE IF EXISTS artist_relation;
DROP TABLE IF EXISTS video;
DROP TABLE IF EXISTS artist_genre;
DROP TABLE IF EXISTS artist;
DROP TABLE IF EXISTS genre;

CREATE TABLE genre (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE artist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    country TEXT,
    description TEXT
);

CREATE TABLE artist_genre (
    artist_id INTEGER NOT NULL,
    genre_id INTEGER NOT NULL,
    PRIMARY KEY (artist_id, genre_id),
    FOREIGN KEY (artist_id) REFERENCES artist(id) ON DELETE CASCADE,
    FOREIGN KEY (genre_id) REFERENCES genre(id) ON DELETE CASCADE
);

CREATE TABLE video (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    youtube_url TEXT NOT NULL,
    artist_id INTEGER NOT NULL,
    FOREIGN KEY (artist_id) REFERENCES artist(id) ON DELETE CASCADE
);

CREATE TABLE artist_relation (
    artist_id INTEGER NOT NULL,
    related_artist_id INTEGER NOT NULL,
    PRIMARY KEY (artist_id, related_artist_id),
    FOREIGN KEY (artist_id) REFERENCES artist(id) ON DELETE CASCADE,
    FOREIGN KEY (related_artist_id) REFERENCES artist(id) ON DELETE CASCADE,
    CHECK (artist_id <> related_artist_id)
);

CREATE TABLE play_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    video_id INTEGER NOT NULL,
    played_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (video_id) REFERENCES video(id) ON DELETE CASCADE
);

INSERT INTO genre (name) VALUES
('Pop'),
('Alternative rock'),
('Indie rock'),
('Electronic'),
('Norwegian pop');

INSERT INTO artist (name, country, description) VALUES
('Billie Eilish', 'USA', 'Amerikansk artist med alternativ pop og elektroniske uttrykk.'),
('Sabrina Carpenter', 'USA', 'Amerikansk popartist og låtskriver.'),
('Taylor Swift', 'USA', 'Amerikansk artist og låtskriver med røtter i country og pop.'),
('The Weeknd', 'Canada', 'Kanadisk artist kjent for pop, R&B og elektroniske produksjoner.'),
('Radiohead', 'Storbritannia', 'Britisk alternativrock-band kjent for eksperimentell rock.'),
('Arctic Monkeys', 'Storbritannia', 'Britisk rockeband med røtter i indie rock.'),
('Wet Leg', 'Storbritannia', 'Britisk indie-rock-duo.'),
('Tame Impala', 'Australia', 'Australsk psykedelisk pop- og rockprosjekt.'),
('Coldplay', 'Storbritannia', 'Britisk pop- og rockeband.'),
('AURORA', 'Norge', 'Norsk artist og låtskriver med elektronisk og alternativ pop.'),
('Sigrid', 'Norge', 'Norsk popartist og låtskriver.'),
('girl in red', 'Norge', 'Norsk artist med indie-pop og indie-rock-uttrykk.');

INSERT INTO artist_genre (artist_id, genre_id) VALUES
(1,1),(1,4),
(2,1),
(3,1),
(4,1),(4,4),
(5,2),(5,3),
(6,2),(6,3),
(7,3),
(8,2),(8,3),(8,4),
(9,1),(9,2),
(10,1),(10,4),(10,5),
(11,1),(11,5),
(12,3),(12,5);

INSERT INTO video (title, youtube_url, artist_id) VALUES
('BIRDS OF A FEATHER', 'https://www.youtube.com/results?search_query=Billie+Eilish+BIRDS+OF+A+FEATHER+official', 1),
('Espresso', 'https://www.youtube.com/results?search_query=Sabrina+Carpenter+Espresso+official', 2),
('Anti-Hero', 'https://www.youtube.com/results?search_query=Taylor+Swift+Anti-Hero+official', 3),
('Blinding Lights', 'https://www.youtube.com/results?search_query=The+Weeknd+Blinding+Lights+official', 4),
('No Surprises', 'https://www.youtube.com/results?search_query=Radiohead+No+Surprises+official', 5),
('Do I Wanna Know?', 'https://www.youtube.com/results?search_query=Arctic+Monkeys+Do+I+Wanna+Know+official', 6),
('Chaise Longue', 'https://www.youtube.com/results?search_query=Wet+Leg+Chaise+Longue+official', 7),
('The Less I Know The Better', 'https://www.youtube.com/results?search_query=Tame+Impala+The+Less+I+Know+The+Better+official', 8),
('Yellow', 'https://www.youtube.com/results?search_query=Coldplay+Yellow+official', 9),
('Runaway', 'https://www.youtube.com/results?search_query=AURORA+Runaway+official', 10),
('Strangers', 'https://www.youtube.com/results?search_query=Sigrid+Strangers+official', 11),
('we fell in love in october', 'https://www.youtube.com/results?search_query=girl+in+red+we+fell+in+love+in+october+official', 12);

INSERT INTO artist_relation (artist_id, related_artist_id) VALUES
(1,10),(1,8),(1,12),
(2,3),(2,11),(2,1),
(3,2),(3,9),(3,11),
(4,8),(4,1),(4,9),
(5,6),(5,8),(5,9),
(6,5),(6,7),(6,12),
(7,6),(7,12),(7,8),
(8,5),(8,4),(8,7),
(9,5),(9,3),(9,4),
(10,1),(10,11),(10,12),
(11,10),(11,2),(11,3),
(12,7),(12,10),(12,6);
