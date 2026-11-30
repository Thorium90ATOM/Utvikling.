// Ryddeapp - Klient-side JavaScript koblet til REST API / SQLite

// API Base URL (fungerer både lokalt og om man endrer port)
const API_URL = window.location.origin.startsWith('http') ? '' : 'http://localhost:3000';

// DOM-elementer
const userSelect = document.getElementById('userSelect');
const choreSelect = document.getElementById('choreSelect');
const registerBtn = document.getElementById('registerBtn');
const feedbackEl = document.getElementById('feedback');
const serverStatusEl = document.getElementById('serverStatus');

const totalPointsEl = document.getElementById('totalPoints');
const totalChoresCountEl = document.getElementById('totalChoresCount');
const leaderboardList = document.getElementById('leaderboardList');

const choreList = document.getElementById('choreList');
const completedList = document.getElementById('completedList');

const addChoreForm = document.getElementById('addChoreForm');
const newChoreName = document.getElementById('newChoreName');
const newChorePoints = document.getElementById('newChorePoints');
const newChoreDesc = document.getElementById('newChoreDesc');

// Funksjon for å vise tilbakemeldinger
function showFeedback(message, type = 'success') {
  if (!feedbackEl) return;
  feedbackEl.textContent = message;
  feedbackEl.className = `feedback-box ${type}`;
  feedbackEl.style.display = 'block';

  setTimeout(() => {
    feedbackEl.style.display = 'none';
  }, 4000);
}

// 1. Hent brukere fra databasen
async function loadUsers() {
  try {
    const res = await fetch(`${API_URL}/api/users`);
    if (!res.ok) throw new Error('Kunne ikke hente brukere');
    const users = await res.json();

    userSelect.innerHTML = '<option value="">-- Velg person --</option>';
    users.forEach(user => {
      const option = document.createElement('option');
      option.value = user.id;
      option.textContent = user.name;
      userSelect.appendChild(option);
    });

    if (users.length > 0) {
      userSelect.selectedIndex = 1; // Velg første bruker som standard
    }
    userSelect.disabled = false;
  } catch (err) {
    console.error('Feil ved lasting av brukere:', err);
  }
}

// 2. Hent tilgjengelige oppgaver fra databasen
async function loadChores() {
  try {
    const res = await fetch(`${API_URL}/api/chores`);
    if (!res.ok) throw new Error('Kunne ikke hente oppgaver');
    const chores = await res.json();

    // Fyll dropdown i skjemaet
    choreSelect.innerHTML = '<option value="">-- Velg oppgave --</option>';
    chores.forEach(chore => {
      const option = document.createElement('option');
      option.value = chore.id;
      option.textContent = `${chore.name} (+${chore.points} poeng)`;
      choreSelect.appendChild(option);
    });
    choreSelect.disabled = false;
    registerBtn.disabled = false;

    // Fyll listen over tilgjengelige oppgaver
    choreList.innerHTML = '';
    if (chores.length === 0) {
      choreList.innerHTML = '<li>Ingen oppgaver tilgjengelig ennå.</li>';
    } else {
      chores.forEach(chore => {
        const li = document.createElement('li');
        li.className = 'chore-item';
        li.innerHTML = `
          <div>
            <strong>${chore.name}</strong>
            ${chore.description ? `<span class="chore-desc">${chore.description}</span>` : ''}
          </div>
          <span class="point-badge">+${chore.points} p</span>
        `;
        choreList.appendChild(li);
      });
    }

    if (serverStatusEl) {
      serverStatusEl.innerHTML = '🟢 Koblet til databasen';
      serverStatusEl.className = 'status-connected';
    }
  } catch (err) {
    console.error('Feil ved lasting av oppgaver:', err);
    if (serverStatusEl) {
      serverStatusEl.innerHTML = '🔴 Ikke koblet til serveren. Kjør <code>npm start</code> i terminalen og åpne <a href="http://localhost:3000">http://localhost:3000</a>.';
      serverStatusEl.className = 'status-error';
    }
  }
}

// 3. Hent poengstatistikk og oppdater poengoversikt / Leaderboard
async function loadPoints() {
  try {
    const res = await fetch(`${API_URL}/api/points`);
    if (!res.ok) throw new Error('Kunne ikke hente poeng');
    const data = await res.json();

    // Oppdater totalpoeng for husstanden
    if (totalPointsEl) {
      totalPointsEl.textContent = data.householdPoints || 0;
    }
    if (totalChoresCountEl) {
      totalChoresCountEl.textContent = data.totalCompleted || 0;
    }

    // Oppdater ledertavle
    leaderboardList.innerHTML = '';
    if (data.leaderboard && data.leaderboard.length > 0) {
      const medals = ['🥇', '🥈', '🥉'];
      data.leaderboard.forEach((user, index) => {
        const medal = medals[index] || `#${index + 1}`;
        const item = document.createElement('div');
        item.className = 'leaderboard-row';
        item.innerHTML = `
          <div class="user-info">
            <span class="medal">${medal}</span>
            <span class="username">${user.user_name}</span>
            <span class="task-count">(${user.completed_count} oppgaver)</span>
          </div>
          <div class="user-score">
            <strong>${user.total_points}</strong> <span class="pts-unit">poeng</span>
          </div>
        `;
        leaderboardList.appendChild(item);
      });
    } else {
      leaderboardList.innerHTML = '<p class="note">Ingen poeng opptjent ennå. Gjør en oppgave for å få poeng!</p>';
    }
  } catch (err) {
    console.error('Feil ved lasting av poeng:', err);
  }
}

// 4. Hent historikk over utførte oppgaver
async function loadCompletedChores() {
  try {
    const res = await fetch(`${API_URL}/api/completed`);
    if (!res.ok) throw new Error('Kunne ikke hente utførte oppgaver');
    const completed = await res.json();

    completedList.innerHTML = '';
    if (completed.length === 0) {
      completedList.innerHTML = '<p class="note">Ingen oppgaver er registrert ennå. Vær den første til å registrere!</p>';
    } else {
      const ul = document.createElement('ul');
      ul.className = 'completed-ul';
      completed.forEach(item => {
        const dateObj = new Date(item.completed_at);
        const formattedDate = dateObj.toLocaleDateString('no-NO', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit'
        });

        const li = document.createElement('li');
        li.className = 'completed-item';
        li.innerHTML = `
          <div class="completed-details">
            <span class="completed-who"><strong>${item.user_name}</strong></span> utførte 
            <span class="completed-what"><strong>${item.chore_name}</strong></span>
            <span class="completed-time">${formattedDate}</span>
          </div>
          <span class="point-badge earned">+${item.points} p</span>
        `;
        ul.appendChild(li);
      });
      completedList.appendChild(ul);
    }
  } catch (err) {
    console.error('Feil ved lasting av utførte oppgaver:', err);
  }
}

// 5. Registrer utført oppgave
async function handleRegisterChore() {
  const userId = userSelect.value;
  const choreId = choreSelect.value;

  if (!userId) {
    showFeedback('Vennligst velg hvem som utførte oppgaven.', 'error');
    return;
  }
  if (!choreId) {
    showFeedback('Vennligst velg hvilken oppgave som ble utført.', 'error');
    return;
  }

  registerBtn.disabled = true;
  registerBtn.textContent = 'Registrerer...';

  try {
    const res = await fetch(`${API_URL}/api/completed`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        user_id: Number(userId),
        chore_id: Number(choreId)
      })
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.error || 'Feil ved registrering');
    }

    showFeedback(result.message || 'Oppgave registrert!', 'success');

    // Last inn oppdatert data
    await Promise.all([
      loadPoints(),
      loadCompletedChores()
    ]);
  } catch (err) {
    showFeedback(err.message, 'error');
  } finally {
    registerBtn.disabled = false;
    registerBtn.textContent = 'Registrer oppgave';
  }
}

// 6. Legg til ny oppgave (valgfritt)
async function handleAddChore(e) {
  e.preventDefault();
  const name = newChoreName.value.trim();
  const points = Number(newChorePoints.value) || 10;
  const desc = newChoreDesc.value.trim();

  if (!name) {
    showFeedback('Oppgavenavn må fylles ut.', 'error');
    return;
  }

  try {
    const res = await fetch(`${API_URL}/api/chores`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        points,
        description: desc
      })
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Kunne ikke opprette oppgave');
    }

    showFeedback(`Oppgaven "${name}" med ${points} poeng ble lagt til!`, 'success');
    addChoreForm.reset();
    await loadChores();
  } catch (err) {
    showFeedback(err.message, 'error');
  }
}

// Hendelseslyttere
registerBtn.addEventListener('click', handleRegisterChore);
if (addChoreForm) {
  addChoreForm.addEventListener('submit', handleAddChore);
}

// Initialisering ved sidelasting
async function initApp() {
  await Promise.all([
    loadUsers(),
    loadChores(),
    loadPoints(),
    loadCompletedChores()
  ]);
}

window.addEventListener('DOMContentLoaded', initApp);
