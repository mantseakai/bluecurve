// House drawing and service list
const jobs = [...document.querySelectorAll('.job')];
const tags = [...document.querySelectorAll('.tag')];
const spot = document.getElementById('spot');
const photo = document.getElementById('job-photo');
const tourButton = document.getElementById('tour');
const POS = [[500,128],[335,368],[455,262],[645,215],[172,78],[912,384],[236,386],[808,160],[752,372],[94,312],[640,398],[830,392],[500,590]];
let current = 2;
let timer = null;

function show(i) {
  current = (i + jobs.length) % jobs.length;
  const job = jobs[current];
  jobs.forEach((b, n) => {
    const on = n === current;
    b.setAttribute('aria-pressed', on);
    b.style.background = on ? '#38BDF2' : 'transparent';
    b.style.color = on ? '#0B1545' : '#FFFFFF';
  });
  tags.forEach((b, n) => {
    const on = n === current;
    b.setAttribute('aria-pressed', on);
    b.style.background = on ? '#38BDF2' : '#0B1545';
    b.style.color = on ? '#0B1545' : '#FFFFFF';
    b.style.boxShadow = on ? '0 0 0 7px rgba(56,189,242,0.35)' : 'none';
  });
  document.querySelectorAll('[data-z]').forEach(g => {
    const on = Number(g.dataset.z) === current + 1;
    g.setAttribute('stroke', on ? '#FFFFFF' : '#8E9BD6');
    g.setAttribute('stroke-width', on ? 3.2 : 1.8);
    g.setAttribute('opacity', on ? 1 : 0.6);
  });
  spot.setAttribute('cx', POS[current][0]);
  spot.setAttribute('cy', POS[current][1] + (current === 12 ? 0 : 40));
  const name = job.lastElementChild.textContent;
  document.getElementById('job-name').textContent = name;
  document.getElementById('job-text').textContent = job.dataset.text;
  photo.hidden = !job.dataset.photo;
  if (job.dataset.photo) { photo.src = job.dataset.photo; photo.alt = name; }
}

function stopTour() {
  clearInterval(timer);
  timer = null;
  tourButton.textContent = 'Play tour';
}
const pick = i => { stopTour(); show(i); };

[...jobs, ...tags].forEach(b => b.addEventListener('click', () => pick(Number(b.dataset.pick) - 1)));
document.getElementById('prev').addEventListener('click', () => pick(current - 1));
document.getElementById('next').addEventListener('click', () => pick(current + 1));
tourButton.addEventListener('click', () => {
  if (timer) return stopTour();
  tourButton.textContent = 'Pause tour';
  timer = setInterval(() => show(current + 1), 2600);
});

// Client filter
const filters = [...document.querySelectorAll('.filter')];
const clients = [...document.querySelectorAll('[data-t]')];
filters.forEach(button => button.addEventListener('click', () => {
  const f = button.dataset.f;
  filters.forEach(b => {
    const on = b === button;
    b.setAttribute('aria-pressed', on);
    b.style.background = on ? '#0B1545' : 'transparent';
    b.style.color = on ? '#FFFFFF' : '#0B1545';
  });
  clients.forEach(c => { c.hidden = f !== 'all' && !c.dataset.t.split(' ').includes(f); });
}));

// Photo viewer
const viewer = document.querySelector('.viewer');
document.querySelectorAll('.zoom').forEach(button => button.addEventListener('click', () => {
  const img = button.querySelector('img');
  const big = viewer.querySelector('img');
  big.src = img.src;
  big.alt = img.alt;
  viewer.querySelector('p').textContent = img.alt;
  viewer.showModal();
}));
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });

// Enquiry -> email draft
document.getElementById('enquiry').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = `Enquiry from ${d.get('name')}`;
  const body = `${d.get('job')}\n\nProperty location: ${d.get('place') || 'not given'}\nName: ${d.get('name')}\nPhone: ${d.get('phone')}`;
  location.href = `mailto:bluecurve2000@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
