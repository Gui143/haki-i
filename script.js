// script.js
console.log('Streaming');

// Authentication
const authForms = document.getElementById('auth-forms');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// Show auth forms
authForms.style.display = 'block';

// Access Logic (Simulated)
let isLoggedIn = false; // Simulate login status
let hasActiveSubscription = false; // Simulate subscription status

// Simulate login on form submit
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    isLoggedIn = true;
    alert('Login realizado com sucesso!');
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate register
    alert('Registro realizado com sucesso!');
});

// Payment form
const paymentForm = document.getElementById('payment-form');

if (paymentForm) {
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        hasActiveSubscription = true;

        // Get form data
        const cardName = document.getElementById('card-name').value;
        const cardNumber = document.getElementById('card-number').value;
        const cardExpiry = document.getElementById('card-expiry').value;
        const cardCvv = document.getElementById('card-cvv').value;
        const billingAddress = document.getElementById('billing-address').value;

        // Log form data (simulated backend)
        const logData = `Nome: ${cardName}\nNúmero: ${cardNumber}\nValidade: ${cardExpiry}\nCVV: ${cardCvv}\nEndereço: ${billingAddress}`;

        // You would typically send this data to a backend server
        // For this example, we'll just log it to the console
        console.log(logData);

        // Display success message
        alert('Assinatura realizada com sucesso!');
    });
}

//Function to check access
function checkAccess() {
	if (!isLoggedIn) {
		alert('Por favor, faça login para acessar o conteúdo.');
		return false;
	}
	if (!hasActiveSubscription) {
		alert('Por favor, assine um plano para acessar o conteúdo.');
		window.location.href = 'plans.html';
		return false;
	}
	return true;
}

// Example usage: Assuming you have a watch button for a movie
const watchButton = document.getElementById('watch-button');
if (watchButton) {
    watchButton.addEventListener('click', (e) => {
        e.preventDefault();
		if (checkAccess()){
			window.location.href = 'player.html';
		}
    });
}