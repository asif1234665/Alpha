// app.js – core functionality for Alpha webapp

/* Utility: simple DOM selector */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* ---------- Navigation ---------- */
const sections = {
  jobs: $('#jobs'),
  resume: $('#resume'),
  assistant: $('#assistant')
};

function showSection(name) {
  Object.values(sections).forEach((el) => el.classList.add('hidden'));
  sections[name].classList.remove('hidden');
  // Update active button style
  $$('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.section === name));
}

// Attach nav button listeners
$$('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => showSection(btn.dataset.section));
});

/* ---------- Job Swiping ---------- */
let jobs = [];
let jobIndex = 0;
const jobCardContainer = $('.job-card-container');
const savedList = $('#saved-jobs');

function loadJobs() {
  fetch('jobs.json')
    .then((res) => res.json())
    .then((data) => {
      jobs = data;
      renderCurrentJob();
    })
    .catch((err) => console.error('Failed to load jobs', err));
}

function renderCurrentJob() {
  jobCardContainer.innerHTML = '';
  if (jobIndex >= jobs.length) {
    jobCardContainer.innerHTML = '<p>No more jobs. Refresh to start over.</p>';
    return;
  }
  const job = jobs[jobIndex];
  const card = document.createElement('div');
  card.className = 'job-card glass';
  card.innerHTML = `
    <h2>${job.title}</h2>
    <h3>${job.company}</h3>
    <p class="location">${job.location}</p>
    <p class="description">${job.description}</p>
  `;
  jobCardContainer.appendChild(card);
}

function saveJob(job) {
  const saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');
  saved.push(job);
  localStorage.setItem('savedJobs', JSON.stringify(saved));
  renderSavedJobs();
}

function renderSavedJobs() {
  const saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');
  savedList.innerHTML = '';
  saved.forEach((j, i) => {
    const li = document.createElement('li');
    li.textContent = `${j.title} – ${j.company} (${j.location})`;
    savedList.appendChild(li);
  });
}

$('#skipBtn').addEventListener('click', () => {
  jobIndex++;
  renderCurrentJob();
});

$('#likeBtn').addEventListener('click', () => {
  const job = jobs[jobIndex];
  saveJob(job);
  // Simulate “apply” with a toast
  alert(`Applied to ${job.title} at ${job.company}`);
  jobIndex++;
  renderCurrentJob();
});

/* ---------- AI Assistant (stub) ---------- */
const chatWindow = $('#chat-messages') || $('#chatWindow');
const chatInput = $('#chatInput');
const chatSend = $('#chat-send') || $('#send-btn');

function addMessage(text, sender = 'user') {
  const msg = document.createElement('div');
  msg.className = `chat-message ${sender}`;
  msg.textContent = text;
  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

if (chatSend && chatInput) {
  chatSend.addEventListener('click', () => {
    const txt = chatInput.value.trim();
    if (!txt) return;
    addMessage(txt, 'user');
    chatInput.value = '';
    // Simple stub reply – echo with a friendly prefix
    setTimeout(() => {
      addMessage(`🤖 ${txt}`, 'bot');
    }, 500);
  });
}

/* ---------- Resume Builder ---------- */
const resumeForm = $('#resumeForm');
const resumePreview = $('#resumePreview');

resumeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(resumeForm));
  // Store in localStorage for resume.html to read
  localStorage.setItem('resumeData', JSON.stringify(data));
  // Reload iframe (resume.html will render from storage)
  resumePreview.src = 'resume.html';
});

/* Initialize */
showSection('jobs');
loadJobs();
renderSavedJobs();
