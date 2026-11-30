// 1. Hent alle sjangre
const artistForm = document.getElementById("artist-form");
const artistMessage = document.getElementById("artist-message");

async function getGenres() {
    console.log("HENT SJANGRE fra BACKEND:");
    const response = await fetch("/api/genres");
    const genres = await response.json();
    return genres;

}


const genres = await getGenres();
console.log(genres);

async function getartists(genreid) {
    console.log("get artists", genreid)
    const response = await fetch(`/api/artists/${genreid}`)
    const artists = await response.json();
    return artists
}
const artists = await getartists(genres[0].id);
console.log(artists);

artistForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(artistForm);
    const name = formData.get("name");
    const country = formData.get("country");
    const description = formData.get("description");

    const response = await fetch("/api/artists", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, country, description })
    });

    const data = await response.json();

    if (!response.ok) {
        artistMessage.textContent = data.error?? "noe gikk galt";
        artistMessage.style.color = "red";
        return;
    }

    artistMessage.textContent = `artisten ${data.name} ble lagt til`;

    artistForm.reset();
});

//Skriv ut kun først sjanger i konsollen


//skriv ut kun navn på sjanger i konsollen

//Skriv ut navn på de 3 første sjangrene i konsollen


//endre backend slik at sjangrene sorteres alfabetisk, og sjekk at det fungerer i konsollen


//endre backend slik at man kan hente ut artister basert på sjanger, og sjekk at det fungerer i konsollen

//endre backend slik at man kan hente ut videoer basert på artist, og sjekk at det fungerer i konsollen