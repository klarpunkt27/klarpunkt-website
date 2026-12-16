const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navigation');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Anfrage über die KlarPunkt-Website');
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nE-Mail: ${data.get('reply')}\n\nNachricht:\n${data.get('message')}`
  );
  window.location.href = `mailto:office@klarpunkt-nachhilfe.at?subject=${subject}&body=${body}`;
});
