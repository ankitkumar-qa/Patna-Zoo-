document.documentElement.classList.add('js');

// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});

// Site search
const index = [
  ['Home and visit planner', 'index.html', 'ticket timing hours price form monday'],
  ['About the zoo', 'about.html', 'history 1973 botanical'],
  ['Animals', 'animals.html', 'mammals birds reptiles'],
  ['Plants and gardens', 'plants.html', 'trees flowers'],
  ['Gallery', 'gallery.html', 'photos pictures elephant crocodile'],
  ['Contact us', 'contact.html', 'phone email address map'],
  ...['Indian one-horned rhinoceros', 'Tiger', 'Leopard', 'Clouded leopard', 'Giraffe', 'Zebra', 'Chimpanzee', 'Wolf', 'Indian peafowl', 'Gharial']
    .map(n => [n, 'animals.html#' + n.toLowerCase().replaceAll(' ', '-'), '']),
  ...['Medicinal Garden', 'Butterfly Garden', 'Rock Garden', 'Canna Garden', 'Cactus House', 'Orchid House']
    .map(n => [n, 'plants.html#' + n.toLowerCase().replaceAll(' ', '-'), ''])
];
const input = document.getElementById('search');
const results = document.getElementById('results');
let matches = [];
input.addEventListener('input', () => {
  const q = input.value.trim().toLowerCase();
  matches = q ? index.filter(([name, , words]) => (name + ' ' + words).toLowerCase().includes(q)).slice(0, 7) : [];
  results.innerHTML = matches.map(([name, url]) => `<li><a href="${url}">${name}</a></li>`).join('')
    || '<li class="none">No match. Try an animal name.</li>';
  results.hidden = !q;
});
input.form.addEventListener('submit', e => {
  e.preventDefault();
  if (matches.length) location.href = matches[0][1];
});
document.addEventListener('click', e => { if (!input.form.contains(e.target)) results.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') results.hidden = true; });

// Visit planner (demo: nothing leaves the browser)
const planner = document.getElementById('planner');
if (planner) {
  const date = planner.elements.date;
  const now = new Date();
  date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  date.addEventListener('input', () => {
    const monday = date.value && new Date(date.value + 'T00:00:00').getDay() === 1;
    date.setCustomValidity(monday ? 'The zoo is closed on Mondays. Pick another day.' : '');
    date.reportValidity();
  });
  planner.addEventListener('submit', e => {
    e.preventDefault();
    const f = planner.elements;
    const adults = Number(f.adults.value), children = Number(f.children.value);
    const out = planner.querySelector('output');
    if (adults + children === 0) { out.textContent = 'Add at least one visitor.'; return; }
    out.textContent = `${f.name.value}, here is your visit on ${f.date.value}.\n`
      + `Adults: ${adults}, children: ${children}\n`
      + `Estimated tickets: ₹${adults * 50 + children * 20}\n`
      + 'This is not a booking. Buy tickets from the zoo.';
  });
}

// Animal filters
const filters = document.querySelectorAll('.filters button');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  document.querySelectorAll('[data-group]').forEach(li => {
    li.hidden = btn.dataset.filter !== 'all' && li.dataset.group !== btn.dataset.filter;
  });
}));

// Gallery viewer
const viewer = document.getElementById('viewer');
if (viewer) document.querySelectorAll('.shot').forEach(btn => btn.addEventListener('click', () => {
  const big = viewer.querySelector('img');
  big.src = btn.querySelector('img').src;
  big.alt = btn.querySelector('img').alt;
  viewer.showModal();
}));

// Contact: hand the message to the visitor's email app
const message = document.getElementById('message');
if (message) message.addEventListener('submit', e => {
  e.preventDefault();
  const f = message.elements;
  location.href = 'mailto:patnazoobihar@gmail.com?subject=' + encodeURIComponent('Message from ' + f.name.value)
    + '&body=' + encodeURIComponent(f.message.value);
});
