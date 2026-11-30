const form = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const genreSelect = document.querySelector('#genre-select');
const resultsContainer = document.querySelector('#results');
const resultCount = document.querySelector('#result-count');

async function loadGenres() {
	const response = await fetch('/api/genres');
	const genres = await response.json();

	genreSelect.insertAdjacentHTML(
		'beforeend',
		genres.map((genre) => `<option value="${genre.id}">${genre.name}</option>`).join('')
	);
}

async function search() {
	const params = new URLSearchParams({
		q: searchInput.value.trim(),
		genre: genreSelect.value
	});
	const response = await fetch(`/api/search?${params}`);
	const results = await response.json();

	resultCount.textContent = `${results.length} ${results.length === 1 ? 'result' : 'results'}`;
	resultsContainer.innerHTML = results.length
		? results.map((result) => `
				<article class="result-card">
					<div>
						<p class="result-type">${result.artist}</p>
						<h2>${result.title}</h2>
						<p class="genres">${result.genres.join(' · ')}</p>
					</div>
					<a href="${result.youtube_url}" target="_blank" rel="noreferrer">Watch on YouTube</a>
				</article>
			`).join('')
		: '<p class="empty-state">No artists or songs matched your search.</p>';
}

form.addEventListener('submit', (event) => {
	event.preventDefault();
	search().catch(showError);
});

genreSelect.addEventListener('change', () => search().catch(showError));

function showError() {
	resultCount.textContent = '';
	resultsContainer.innerHTML = '<p class="empty-state">Could not load the music library.</p>';
}

Promise.all([loadGenres(), search()]).catch(showError);


