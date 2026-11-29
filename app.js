const form = document.querySelector('#claim-form');
const nameInput = document.querySelector('#guest-name');
const message = document.querySelector('#form-message');

const CLAIM_KEY = 'birthday-gift-claimed-name';
const GAME_URL = 'https://samesky.pages.dev/';

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  if (name.length !== 5 || name.toLowerCase() !== 'ariba') {
    message.textContent = 'Please enter Ariba to claim your gift.';
    nameInput.focus();
    return;
  }

  try {
    window.sessionStorage.setItem(CLAIM_KEY, 'Ariba');
  } catch {
    message.textContent = 'Your browser could not save this step. Please try again.';
    return;
  }

  window.location.assign(GAME_URL);
});
