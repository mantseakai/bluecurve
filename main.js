// Drawing <-> service list
const svg = document.querySelector('.drawing svg');
const items = [...document.querySelectorAll('.list li')];

function highlight(n) {
  svg.querySelectorAll('[data-s]').forEach(el => el.classList.toggle('on', el.dataset.s === n));
}

items.forEach(li => {
  const details = li.querySelector('details');
  details.addEventListener('toggle', () => {
    if (!details.open) {
      if (!items.some(i => i.querySelector('details').open)) highlight(null);
      return;
    }
    // for browsers without exclusive <details name>
    items.forEach(i => { if (i !== li) i.querySelector('details').open = false; });
    highlight(li.dataset.s);
  });
});

svg.querySelectorAll('.tags [data-s]').forEach(tag => {
  const li = items.find(i => i.dataset.s === tag.dataset.s);
  const open = () => {
    li.querySelector('details').open = true;
    highlight(tag.dataset.s);
    // on narrow screens the list sits below the drawing
    if (matchMedia('(max-width: 960px)').matches) li.scrollIntoView({ block: 'center' });
  };
  tag.setAttribute('tabindex', '0');
  tag.setAttribute('role', 'button');
  tag.setAttribute('aria-label', li.querySelector('summary').textContent.replace(/^\d+/, ''));
  tag.addEventListener('click', open);
  tag.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
});

highlight('1');

// Client filter
const filters = document.querySelector('.filters');
const rows = [...document.querySelectorAll('tbody tr')];
const count = document.querySelector('.count');
filters.hidden = false;

filters.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  const f = button.dataset.f;
  filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === button));
  rows.forEach(r => { r.hidden = f !== 'all' && !r.dataset.t.split(' ').includes(f); });
  const shown = rows.filter(r => !r.hidden).length;
  count.textContent = f === 'all' ? '' : `Showing ${shown} of ${rows.length}`;
});

// Enquiry -> email draft
document.getElementById('enquiry').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = `Enquiry from ${d.get('name')}`;
  const body = `${d.get('job')}\n\nProperty location: ${d.get('place') || 'not given'}\nName: ${d.get('name')}\nPhone: ${d.get('phone')}`;
  location.href = `mailto:bluecurve2000@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.getElementById('year').textContent = new Date().getFullYear();

// Header is transparent while it sits over the hero
const top_ = document.querySelector('.top');
const setTop = () => top_.classList.toggle('over', scrollY < 24);
addEventListener('scroll', setTop, { passive: true });
setTop();

// Hero shortcuts open the matching service
document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', () => {
  items.find(i => i.dataset.s === a.dataset.open).querySelector('details').open = true;
  highlight(a.dataset.open);
}));

// Photo viewer
const viewer = document.querySelector('.viewer');
document.querySelectorAll('.zoom').forEach(button => button.addEventListener('click', () => {
  const img = button.querySelector('img');
  viewer.querySelector('img').src = img.src;
  viewer.querySelector('img').alt = img.alt;
  viewer.querySelector('p').textContent = button.parentElement.querySelector('b').textContent;
  viewer.showModal();
}));
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
