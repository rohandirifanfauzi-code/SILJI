(() => {
    const loginForm = document.getElementById('login-form');
    const errorBox = document.getElementById('error-box');
    const submitButton = document.getElementById('submit-button');

    if (!loginForm) {
        return;
    }

    const showError = (message) => {
        errorBox.textContent = message;
        errorBox.classList.remove('hidden');
    };

    const hideError = () => {
        errorBox.textContent = '';
        errorBox.classList.add('hidden');
    };

    if (localStorage.getItem('token')) {
        window.location.replace('/dashboard');
        return;
    }

    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        hideError();
        submitButton.disabled = true;
        submitButton.textContent = 'Memproses...';

        const payload = Object.fromEntries(new FormData(loginForm).entries());

        try {
            const response = await fetch('/api/v1/login', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json();

            if (!response.ok || result.success === false) {
                throw new Error(result.message || 'Login gagal.');
            }

            localStorage.setItem('token', result.data.token);
            window.location.replace('/dashboard');
        } catch (error) {
            showError(error.message || 'Terjadi kesalahan saat login.');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Masuk';
        }
    });
})();
