const form = document.querySelector('#rsvp-form');
const message = document.querySelector('.form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const guest = data.get('name').trim();
  const attending = data.get('reply') === 'yes';
  message.textContent = attending
    ? `HUZZAH, ${guest.toUpperCase()}! THY PLACE AT THE FEAST IS SECURED.`
    : `ALAS, ${guest.toUpperCase()}. THE MINSTRELS SHALL PLAY ONE FOR THEE.`;
  form.querySelector('button').textContent = 'Word sent ✓';
});
