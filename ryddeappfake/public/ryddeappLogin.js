const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', login)

async function login(evt) {
    evt.preventDefault();

    const loginFeedback = document.getElementById('loginFeedback');

    try {
        const formData = new FormData(loginForm);

        const response = await fetch('/login', {
            method: 'POST',
            body: new URLSearchParams(formData)
        });

        const user = await response.json();

        if (response.ok && user.success) {
            window.location.href = '/app';
        } else {
            loginFeedback.textContent = user.message || 'Feil brukernavn eller passord';
        }

    } catch (error) {
        console.error(error);
        loginFeedback.textContent = 'Det oppstod en feil ved innlogging';
    }
}
    
      