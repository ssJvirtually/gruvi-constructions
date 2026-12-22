const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#enquiry-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const enquiry = [
    `Hello Gruvi Constructions, my name is ${data.get('name')}.`,
    `You can reach me at ${data.get('contact')}.`,
    data.get('project') ? `Here is a little about my project: ${data.get('project')}` : ''
  ].filter(Boolean).join('\n\n');
  const whatsappUrl = `https://wa.me/919075457523?text=${encodeURIComponent(enquiry)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  document.querySelector('#form-note').textContent = 'WhatsApp opened with your enquiry. Review it and tap Send.';
});
