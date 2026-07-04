const API_URL = 'http://localhost:3000';

const welcomeMsg = document.getElementById('welcome-msg');
const form = document.getElementById('sum-form');
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultDiv = document.getElementById('result');
const resultValue = document.getElementById('result-value');
const errorDiv = document.getElementById('error');

async function fetchWelcome() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        welcomeMsg.textContent = data.title;
    } catch {
        welcomeMsg.textContent = 'No se pudo conectar al servidor';
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');

    const num1 = num1Input.value;
    const num2 = num2Input.value;

    if (num1 === '' || num2 === '') {
        showError('Por favor ingresa ambos números');
        return;
    }

    try {
        const res = await fetch(`${API_URL}/sumar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ num1, num2 }),
        });

        const data = await res.json();

        if (!res.ok) {
            showError(data.error || 'Error al realizar la suma');
            return;
        }

        resultValue.textContent = data.resultado;
        resultDiv.classList.remove('hidden');
    } catch {
        showError('Error de conexión con el servidor');
    }
});

function showError(msg) {
    errorDiv.textContent = msg;
    errorDiv.classList.remove('hidden');
}

fetchWelcome();
