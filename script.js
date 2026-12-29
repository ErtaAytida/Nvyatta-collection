const searchInput = document.getElementById('productSearch');
const cards = [...document.querySelectorAll('.product-card')];
const filterButtons = [...document.querySelectorAll('.filter')];
const noResults = document.getElementById('noResults');
let activeFilter = 'all';
function filterCollection(){
  const term = searchInput.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach(card => {
    const matchesType = activeFilter === 'all' || card.dataset.type === activeFilter;
    const matchesText = !term || `${card.dataset.search} ${card.innerText}`.toLowerCase().includes(term);
    const visible = matchesType && matchesText;
    card.hidden = !visible;
    if(visible) shown++;
  });
  noResults.hidden = shown !== 0;
}
searchInput.addEventListener('input', filterCollection);
filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  filterCollection();
}));
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('enquiryForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const interest = document.getElementById('interest').value;
  const message = document.getElementById('message').value.trim();
  const enquiry = `Hello Nvyatta Collections,\n\nMy name is ${name}.\nI am interested in: ${interest}.\n${message ? `Additional details: ${message}\n` : ''}Please share available designs and details. Thank you.`;
  try {
    await navigator.clipboard.writeText(enquiry);
    status.textContent = 'Your enquiry has been copied. Paste it into WhatsApp or your preferred messaging app to contact Nvyatta Collections.';
  } catch {
    status.textContent = 'Your enquiry is ready. Copy the message below and share it with Nvyatta Collections: ' + enquiry;
  }
});