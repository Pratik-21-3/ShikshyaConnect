/* =========================================================
   ShikshyaConnect — app logic
   The HTML file holds the pages. This file only handles logic.

   1  Constants & options
   2  Data (saved in the browser with localStorage)
   3  Small helpers
   4  Matching
   5  Engagements
   6  Showing data on the screen (render functions)
   7  Forms
   8  Button clicks
   9  Page navigation (router) & startup
   ========================================================= */


/* ---------------------------------------------------------
   1. CONSTANTS & OPTIONS
   --------------------------------------------------------- */
const STORAGE_KEY = 'shikshyaconnect_v2';

// How much each factor is worth in a match (total = 100)
const WEIGHTS = { subject: 40, qualification: 20, experience: 20, location: 10, skills: 10 };

const LOCATIONS = ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara', 'Chitwan', 'Biratnagar', 'Butwal', 'Other'];
const QUALIFICATIONS = ['SEE', '+2', 'Bachelor', 'Master', 'PhD']; // lowest → highest

// Used to fill every <select> that has a data-options attribute
const OPTIONS = {
  subjects: ['Mathematics', 'English', 'Science', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Accountancy', 'Economics', 'Nepali', 'Social Studies', 'Management'],
  qualifications: QUALIFICATIONS,
  locations: LOCATIONS,
  locationsAny: ['Any', ...LOCATIONS],
  instituteTypes: ['School', 'College', 'Training Center', 'University']
};

// Fields needed for a 100% complete profile
const REQUIRED_FIELDS = {
  teacher: ['name', 'phone', 'qualification', 'subjects', 'experience', 'skills', 'location', 'cv'],
  institute: ['name', 'type', 'location', 'phone', 'courses']
};

// Engagement stages after an offer is accepted
const STAGES = ['confirmed', 'upcoming', 'ongoing', 'completed'];


/* ---------------------------------------------------------
   2. DATA
   When you add a backend later, replace saveData() and the
   places that change `db` with calls to your server.
   --------------------------------------------------------- */
let db = loadData() || createSeedData();
saveData();

// What the user is currently looking at
let currentSection = 'profile';
let findTab = 'opportunities';
let engagementTab = 'offers';

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (error) {
    return null;
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

// Demo data so the app is not empty on first launch
function createSeedData() {
  const password = encodePassword('demo1234');

  function makeTeacher(email, name, subjects, qualification, experience, location, skills) {
    return {
      id: makeId('u'), role: 'teacher', email, password,
      profile: { name, phone: '9800000000', qualification, subjects, experience, location, skills, bio: '', cv: 'cv.pdf' }
    };
  }

  function makeInstitute(email, name, type, location, courses) {
    return {
      id: makeId('u'), role: 'institute', email, password,
      profile: { name, type, location, phone: '01-4000000', courses, departments: '', faculty: '' }
    };
  }

  function makeRequirement(institute, subject, qualification, experience, location, skills) {
    return { id: makeId('r'), instituteId: institute.id, subject, qualification, experience, location, skills, status: 'open' };
  }

  const sita = makeTeacher('sita@demo.np', 'Sita Sharma', ['Mathematics', 'Physics'], 'Master', 5, 'Kathmandu', 'problem solving, lesson planning');
  const ram = makeTeacher('ram@demo.np', 'Ram Thapa', ['English'], 'Bachelor', 2, 'Pokhara', 'communication, creative writing');
  const anita = makeTeacher('anita@demo.np', 'Anita Gurung', ['Computer Science', 'Mathematics'], 'Master', 7, 'Lalitpur', 'java, python, web development');

  const himalaya = makeInstitute('himalaya@demo.np', 'Himalaya Secondary School', 'School', 'Kathmandu', 'Grades 6–10, +2 Science');
  const pioneer = makeInstitute('pioneer@demo.np', 'Pioneer College', 'College', 'Lalitpur', 'BCA, BBS');

  return {
    users: [sita, ram, anita, himalaya, pioneer],
    requirements: [
      makeRequirement(himalaya, 'Mathematics', 'Bachelor', 2, 'Kathmandu', 'lesson planning'),
      makeRequirement(himalaya, 'English', 'Bachelor', 1, 'Kathmandu', ''),
      makeRequirement(pioneer, 'Computer Science', 'Master', 3, 'Lalitpur', 'java, python'),
      makeRequirement(pioneer, 'Mathematics', 'Master', 4, 'Any', '')
    ],
    engagements: [],
    session: null // id of the logged-in user
  };
}


/* ---------------------------------------------------------
   3. SMALL HELPERS
   --------------------------------------------------------- */
function $(selector) { return document.querySelector(selector); }
function $$(selector) { return document.querySelectorAll(selector); }

function makeId(prefix) {
  return prefix + Math.random().toString(36).slice(2, 9);
}

// Demo only — NOT secure. A real backend must hash passwords properly.
function encodePassword(password) {
  return btoa(password);
}

// Makes user text safe to put inside HTML
function esc(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text ?? '').replace(/[&<>"']/g, char => map[char]);
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function splitList(text) {
  return (text || '').split(',').map(item => item.trim()).filter(Boolean);
}

function getCurrentUser() {
  return db.users.find(user => user.id === db.session);
}

function getUser(id) {
  return db.users.find(user => user.id === id);
}

function getDisplayName(user) {
  return user.profile.name || user.email;
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function goTo(hash) {
  location.hash = hash;
}

// Reads a form into a simple object (skips files, checkboxes and unselected radios)
function readForm(form) {
  const data = {};
  for (const field of form.elements) {
    if (!field.name || field.type === 'file' || field.type === 'checkbox') continue;
    if (field.type === 'radio' && !field.checked) continue;
    data[field.name] = field.value.trim();
  }
  return data;
}

// Puts saved values into a form
function fillForm(form, data) {
  for (const field of form.elements) {
    if (!field.name || field.type === 'file' || field.type === 'checkbox') continue;
    field.value = data[field.name] ?? '';
  }
}

// Fills every <select data-options="..."> once at startup
function fillSelects() {
  $$('select[data-options]').forEach(select => {
    const blank = select.dataset.blank ? `<option value="">${select.dataset.blank}</option>` : '';
    const options = OPTIONS[select.dataset.options].map(option => {
      const selected = option === select.dataset.default ? 'selected' : '';
      return `<option ${selected}>${option}</option>`;
    });
    select.innerHTML = blank + options.join('');
  });
}

// Builds the subject checkboxes in the teacher form
function fillSubjectChips() {
  $('#subject-chips').innerHTML = OPTIONS.subjects.map(subject => `
    <label class="chip">
      <input type="checkbox" name="subjects" value="${subject}">
      <span>${subject}</span>
    </label>`).join('');
}

function getCheckedSubjects() {
  return [...$$('#subject-chips input:checked')].map(box => box.value);
}

function getCompleteness(user) {
  const profile = user.profile;
  const filled = REQUIRED_FIELDS[user.role].filter(field => {
    const value = profile[field];
    return Array.isArray(value) ? value.length > 0 : value !== '' && value != null;
  });
  return Math.round(filled.length / REQUIRED_FIELDS[user.role].length * 100);
}

// Small HTML pieces used by several cards
function tagList(items, style = '') {
  return (items || []).map(item => `<span class="tag ${style}">${esc(item)}</span>`).join('');
}

function progressBar(percent) {
  return `<div class="bar"><i style="width:${percent}%"></i></div>`;
}


/* ---------------------------------------------------------
   4. MATCHING
   Compares one teacher profile with one institute requirement.
   Returns a score from 0 to 100 and the reasons for it.
   --------------------------------------------------------- */
function calculateMatch(teacher, requirement) {
  const reasons = [];
  let score = 0;

  // Subject is required: no subject match means no match at all
  if (!(teacher.subjects || []).includes(requirement.subject)) {
    return { score: 0, reasons };
  }
  score += WEIGHTS.subject;
  reasons.push('Subject: ' + requirement.subject);

  // Qualification: full points if equal or higher, half if one level below
  const teacherLevel = QUALIFICATIONS.indexOf(teacher.qualification);
  const neededLevel = QUALIFICATIONS.indexOf(requirement.qualification);
  if (teacherLevel >= 0 && teacherLevel >= neededLevel) {
    score += WEIGHTS.qualification;
    reasons.push('Qualification');
  } else if (teacherLevel >= 0 && teacherLevel === neededLevel - 1) {
    score += WEIGHTS.qualification / 2;
  }

  // Experience: proportional, up to the required years
  const years = Number(teacher.experience) || 0;
  const neededYears = Number(requirement.experience) || 0;
  score += neededYears ? WEIGHTS.experience * Math.min(years / neededYears, 1) : WEIGHTS.experience;
  if (years >= neededYears) reasons.push(years + ' yrs experience');

  // Location
  const anyLocation = !requirement.location || requirement.location === 'Any';
  if (anyLocation || requirement.location === teacher.location) {
    score += WEIGHTS.location;
    reasons.push('Location');
  }

  // Skills: share of required skills the teacher has
  const neededSkills = splitList(requirement.skills.toLowerCase());
  const teacherSkills = (teacher.skills || '').toLowerCase();
  const matchedSkills = neededSkills.filter(skill => teacherSkills.includes(skill));
  score += neededSkills.length ? WEIGHTS.skills * matchedSkills.length / neededSkills.length : WEIGHTS.skills;
  if (matchedSkills.length) reasons.push('Skills: ' + matchedSkills.join(', '));

  return { score: Math.round(score), reasons };
}


/* ---------------------------------------------------------
   5. ENGAGEMENTS (offers, applications and their status)
   sentBy is 'institute' (an offer) or 'teacher' (an application)
   --------------------------------------------------------- */
function createEngagement(teacherId, instituteId, requirementId, sentBy, message) {
  db.engagements.push({
    id: makeId('e'),
    teacherId,
    instituteId,
    requirementId: requirementId || null,
    sentBy,
    message: message || '',
    status: 'pending',
    log: [{ time: Date.now(), text: sentBy === 'institute' ? 'Offer sent' : 'Application sent' }]
  });
  saveData();
}

function getMyEngagements(user) {
  const key = user.role === 'teacher' ? 'teacherId' : 'instituteId';
  return db.engagements.filter(engagement => engagement[key] === user.id);
}

// Pending items that were sent TO this user (they need to accept or decline)
function getIncomingOffers(user) {
  return getMyEngagements(user).filter(e => e.status === 'pending' && e.sentBy !== user.role);
}

function hasEngagement(teacherId, instituteId, requirementId) {
  return db.engagements.some(e =>
    e.teacherId === teacherId &&
    e.instituteId === instituteId &&
    e.requirementId === (requirementId || null) &&
    e.status !== 'declined'
  );
}


/* ---------------------------------------------------------
   6. SHOWING DATA ON THE SCREEN
   --------------------------------------------------------- */

/* ----- Sidebar ----- */
function renderSidebar(user) {
  $('#user-name').textContent = getDisplayName(user);
  $('#user-role').textContent = user.role;
  $('#nav-find').textContent = user.role === 'teacher' ? 'Find Opportunities' : 'Find Teachers';

  const waiting = getIncomingOffers(user).length;
  $('#offer-badge').textContent = waiting;
  $('#offer-badge').hidden = waiting === 0;
}

/* ----- My Profile ----- */
function renderProfile(user) {
  const profile = user.profile;
  const percent = getCompleteness(user);

  $('#complete-percent').textContent = percent + '% complete';
  $('#complete-email').textContent = user.email;
  $('#complete-bar').style.width = percent + '%';

  const hasExperience = profile.experience !== undefined && profile.experience !== '';
  const rows = user.role === 'teacher'
    ? [
        ['Name', profile.name],
        ['Phone', profile.phone],
        ['Qualification', profile.qualification],
        ['Subjects', (profile.subjects || []).join(', ')],
        ['Experience', hasExperience ? profile.experience + ' years' : ''],
        ['Skills', profile.skills],
        ['Preferred location', profile.location],
        ['CV', profile.cv],
        ['About', profile.bio]
      ]
    : [
        ['Institute', profile.name],
        ['Type', profile.type],
        ['Location', profile.location],
        ['Telephone', profile.phone],
        ['Courses', profile.courses],
        ['Departments', profile.departments],
        ['Faculty', profile.faculty]
      ];

  $('#profile-details').innerHTML = rows.map(([label, value]) =>
    `<dt>${label}</dt><dd>${esc(value) || '<span class="muted">Not added yet</span>'}</dd>`
  ).join('');
}

/* ----- Build Profile ----- */
function renderBuild(user) {
  const isTeacher = user.role === 'teacher';

  $('#teacher-form').hidden = !isTeacher;
  $('#institute-form').hidden = isTeacher;
  $('#requirements-area').hidden = isTeacher;

  if (isTeacher) {
    fillForm($('#teacher-form'), user.profile);
    $$('#subject-chips input').forEach(box => {
      box.checked = (user.profile.subjects || []).includes(box.value);
    });
    $('#cv-current').textContent = user.profile.cv ? 'Current file: ' + user.profile.cv : '';
  } else {
    fillForm($('#institute-form'), user.profile);
    renderRequirementList(user);
  }
}

function renderRequirementList(user) {
  const requirements = db.requirements.filter(r => r.instituteId === user.id);

  if (requirements.length === 0) {
    $('#requirement-list').innerHTML = '<div class="empty">No requirements yet. Add one above to start matching.</div>';
    return;
  }

  $('#requirement-list').innerHTML = requirements.map(r => `
    <div class="card between">
      <div>
        <b>${esc(r.subject)}</b> <span class="status ${r.status === 'open' ? '' : 'pending'}">${r.status}</span>
        <p class="muted">${esc(r.qualification)}+ · ${r.experience}+ yrs · ${esc(r.location)}${r.skills ? ' · ' + esc(r.skills) : ''}</p>
      </div>
      <div>
        <button class="btn small" data-action="toggle-requirement" data-id="${r.id}">${r.status === 'open' ? 'Close' : 'Reopen'}</button>
        <button class="btn small outline" data-action="delete-requirement" data-id="${r.id}">Delete</button>
      </div>
    </div>`).join('');
}

/* ----- Cards used in Find and Matches ----- */
function requirementCard(requirement, match) {
  const user = getCurrentUser();
  const institute = getUser(requirement.instituteId);
  const applied = hasEngagement(user.id, institute.id, requirement.id);

  return `
    <div class="card">
      <div class="between">
        <h3>${esc(requirement.subject)}</h3>
        ${match ? `<span class="score">${match.score}%</span>` : ''}
      </div>
      ${match ? progressBar(match.score) : ''}
      <p class="muted">${esc(institute.profile.name)} · ${esc(requirement.location)}</p>
      ${match
        ? tagList(match.reasons, 'blue')
        : tagList([requirement.qualification + '+', requirement.experience + '+ yrs', ...splitList(requirement.skills)])}
      <button class="btn primary small" data-action="apply" data-id="${requirement.id}" ${applied ? 'disabled' : ''}>
        ${applied ? 'Applied' : 'Apply'}
      </button>
    </div>`;
}

function instituteCard(institute) {
  const openCount = db.requirements.filter(r => r.instituteId === institute.id && r.status === 'open').length;
  return `
    <div class="card">
      <h3>${esc(getDisplayName(institute))}</h3>
      <p class="muted">${esc(institute.profile.type)} · ${esc(institute.profile.location)}</p>
      <p class="muted">${esc(institute.profile.courses)}</p>
      <span class="tag blue">${openCount} open position${openCount === 1 ? '' : 's'}</span>
    </div>`;
}

function teacherCard(teacher, match, requirementId) {
  const profile = teacher.profile;
  const sent = hasEngagement(teacher.id, getCurrentUser().id, requirementId);

  return `
    <div class="card">
      <div class="between">
        <h3>${esc(getDisplayName(teacher))}</h3>
        ${match ? `<span class="score">${match.score}%</span>` : ''}
      </div>
      ${match ? progressBar(match.score) : ''}
      <p class="muted">${esc(profile.qualification)} · ${profile.experience ?? 0} yrs · ${esc(profile.location)}</p>
      ${tagList(profile.subjects, 'blue')}
      ${tagList(splitList(profile.skills))}
      <br>
      <button class="btn primary small" data-action="open-offer" data-id="${teacher.id}" data-req="${requirementId || ''}" ${sent ? 'disabled' : ''}>
        ${sent ? 'Offer sent' : 'Send offer'}
      </button>
    </div>`;
}

/* ----- Find Opportunities / Find Teachers ----- */
function renderFind(user) {
  const isTeacher = user.role === 'teacher';

  $('#find-title').textContent = isTeacher ? 'Find Opportunities' : 'Find Teachers';
  $('#find-tabs').hidden = !isTeacher;
  $('#filter-exp-wrap').hidden = isTeacher;
  $$('#find-tabs button').forEach(button => button.classList.toggle('active', button.dataset.tab === findTab));

  // Read the current filter values
  const search = $('#filter-q').value.trim().toLowerCase();
  const subject = $('#filter-subject').value;
  const location = $('#filter-location').value;
  const minYears = Number($('#filter-exp').value) || 0;

  let cards = [];

  if (isTeacher && findTab === 'opportunities') {
    cards = db.requirements
      .filter(r => r.status === 'open')
      .filter(r => !subject || r.subject === subject)
      .filter(r => !location || r.location === location || r.location === 'Any')
      .filter(r => !search || (getUser(r.instituteId).profile.name + r.subject + r.skills).toLowerCase().includes(search))
      .map(r => requirementCard(r));

  } else if (isTeacher) {
    cards = db.users
      .filter(u => u.role === 'institute')
      .filter(u => !location || u.profile.location === location)
      .filter(u => !search || (u.profile.name + u.profile.courses).toLowerCase().includes(search))
      .map(u => instituteCard(u));

  } else {
    cards = db.users
      .filter(u => u.role === 'teacher')
      .filter(u => !subject || (u.profile.subjects || []).includes(subject))
      .filter(u => !location || u.profile.location === location)
      .filter(u => (Number(u.profile.experience) || 0) >= minYears)
      .filter(u => !search || (u.profile.name + u.profile.skills).toLowerCase().includes(search))
      .map(u => teacherCard(u));
  }

  $('#find-results').innerHTML = cards.length
    ? `<div class="list">${cards.join('')}</div>`
    : '<div class="empty">No results. Try changing your filters.</div>';
}

/* ----- Find Matches ----- */
function renderMatches(user) {
  const box = $('#match-results');

  // Teacher: open requirements ranked by how well this teacher fits
  if (user.role === 'teacher') {
    const matches = db.requirements
      .filter(r => r.status === 'open')
      .map(r => ({ requirement: r, match: calculateMatch(user.profile, r) }))
      .filter(item => item.match.score > 0)
      .sort((a, b) => b.match.score - a.match.score);

    box.innerHTML = matches.length
      ? `<div class="list">${matches.map(item => requirementCard(item.requirement, item.match)).join('')}</div>`
      : '<div class="empty">No matches yet. Add your subjects, qualification and experience in Build Profile.</div>';
    return;
  }

  // Institute: for each open requirement, teachers ranked by fit
  const requirements = db.requirements.filter(r => r.instituteId === user.id && r.status === 'open');

  if (requirements.length === 0) {
    box.innerHTML = '<div class="empty">Add a teaching requirement in Build Profile to see matches.</div>';
    return;
  }

  box.innerHTML = requirements.map(requirement => {
    const matches = db.users
      .filter(u => u.role === 'teacher')
      .map(teacher => ({ teacher, match: calculateMatch(teacher.profile, requirement) }))
      .filter(item => item.match.score > 0)
      .sort((a, b) => b.match.score - a.match.score);

    const heading = `<h2>${esc(requirement.subject)} <span class="muted">· ${esc(requirement.qualification)}+ · ${requirement.experience}+ yrs · ${esc(requirement.location)}</span></h2>`;
    const list = matches.length
      ? `<div class="list">${matches.map(item => teacherCard(item.teacher, item.match, requirement.id)).join('')}</div>`
      : '<div class="empty">No matching teachers yet.</div>';

    return heading + list;
  }).join('');
}

/* ----- My Engagements ----- */
function engagementCard(engagement, user) {
  const other = getUser(user.role === 'teacher' ? engagement.instituteId : engagement.teacherId);
  const requirement = db.requirements.find(r => r.id === engagement.requirementId);
  const sentByMe = engagement.sentBy === user.role;
  const needsMyAnswer = engagement.status === 'pending' && !sentByMe;
  const nextStage = STAGES[STAGES.indexOf(engagement.status) + 1];

  const buttons = [];
  if (needsMyAnswer) {
    buttons.push(`<button class="btn primary small" data-action="accept" data-id="${engagement.id}">Accept</button>`);
    buttons.push(`<button class="btn outline small" data-action="decline" data-id="${engagement.id}">Decline</button>`);
  }
  if (engagement.status === 'pending' && sentByMe) {
    buttons.push('<span class="muted">Awaiting response</span>');
  }
  if (nextStage) {
    buttons.push(`<button class="btn small" data-action="advance" data-id="${engagement.id}">Mark as ${nextStage}</button>`);
  }

  const history = engagement.log.map(item => `${new Date(item.time).toLocaleDateString()} — ${esc(item.text)}`).join('<br>');

  return `
    <div class="card">
      <div class="between">
        <div>
          <h3>${esc(getDisplayName(other))}</h3>
          <p class="muted">${requirement ? esc(requirement.subject) + ' · ' : ''}${engagement.sentBy === 'institute' ? 'Offer' : 'Application'} ${sentByMe ? 'sent' : 'received'}</p>
        </div>
        <span class="status ${engagement.status}">${engagement.status}</span>
      </div>
      ${engagement.message ? `<p class="message">“${esc(engagement.message)}”</p>` : ''}
      <div>${buttons.join(' ')}</div>
      <div class="log">${history}</div>
    </div>`;
}

function renderEngagements(user) {
  const all = getMyEngagements(user);
  const groups = {
    offers: all.filter(e => e.status === 'pending'),
    active: all.filter(e => ['confirmed', 'upcoming', 'ongoing'].includes(e.status)),
    history: all.filter(e => ['completed', 'declined'].includes(e.status))
  };

  for (const name in groups) {
    $('#count-' + name).textContent = '(' + groups[name].length + ')';
  }
  $$('#engagement-tabs button').forEach(button => button.classList.toggle('active', button.dataset.tab === engagementTab));

  const waiting = getIncomingOffers(user).length;
  $('#engagement-note').textContent = waiting ? `You have ${waiting} item(s) waiting for your response.` : '';

  const list = groups[engagementTab];
  $('#engagement-list').innerHTML = list.length
    ? list.map(engagement => engagementCard(engagement, user)).join('')
    : '<div class="empty">Nothing here yet.</div>';
}

/* ----- Redraw helpers ----- */
const renderers = {
  profile: renderProfile,
  build: renderBuild,
  find: renderFind,
  matches: renderMatches,
  engagements: renderEngagements
};

function showSection(name) {
  currentSection = renderers[name] ? name : 'profile';
  $$('.section').forEach(section => section.hidden = section.id !== 'section-' + currentSection);
  $$('#side-nav a').forEach(link => link.classList.toggle('active', link.dataset.section === currentSection));
  refresh();
}

// Redraw the sidebar and the section currently open
function refresh() {
  const user = getCurrentUser();
  renderSidebar(user);
  renderers[currentSection](user);
}


/* ---------------------------------------------------------
   7. FORMS
   --------------------------------------------------------- */
$('#join-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = readForm(event.target);
  const email = data.email.toLowerCase();

  if (data.password !== data.confirm) return showError('#join-error', 'Passwords do not match.');
  if (db.users.some(user => user.email === email)) return showError('#join-error', 'This email is already registered.');

  const user = {
    id: makeId('u'),
    role: data.role,
    email,
    password: encodePassword(data.password),
    profile: data.role === 'teacher' ? { subjects: [] } : {}
  };
  db.users.push(user);
  db.session = user.id;
  saveData();

  event.target.reset();
  goTo('#/app/build');
  showToast('Account created. Now build your profile.');
});

$('#login-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = readForm(event.target);
  const user = db.users.find(u => u.email === data.email.toLowerCase() && u.password === encodePassword(data.password));

  if (!user) return showError('#login-error', 'Incorrect email or password.');

  db.session = user.id;
  saveData();
  event.target.reset();
  goTo('#/app/profile');
});

function showError(selector, message) {
  const box = $(selector);
  box.textContent = message;
  box.hidden = false;
}

// Teacher profile
$('#teacher-form').addEventListener('submit', event => {
  event.preventDefault();
  const user = getCurrentUser();
  const data = readForm(event.target);

  Object.assign(user.profile, data);
  user.profile.subjects = getCheckedSubjects();
  user.profile.experience = data.experience === '' ? '' : Number(data.experience);

  // Only the file name is saved here. A real upload needs a backend.
  const file = event.target.elements.cv.files[0];
  if (file) user.profile.cv = file.name;

  saveData();
  showToast('Profile saved');
  goTo('#/app/profile');
});

// Institute profile
$('#institute-form').addEventListener('submit', event => {
  event.preventDefault();
  const user = getCurrentUser();

  Object.assign(user.profile, readForm(event.target));
  saveData();
  showToast('Profile saved');
  goTo('#/app/profile');
});

// New teaching requirement
$('#requirement-form').addEventListener('submit', event => {
  event.preventDefault();
  const user = getCurrentUser();
  const data = readForm(event.target);

  db.requirements.push({
    id: makeId('r'),
    instituteId: user.id,
    subject: data.subject,
    qualification: data.qualification,
    experience: Number(data.experience) || 0,
    location: data.location,
    skills: data.skills,
    status: 'open'
  });
  saveData();

  event.target.reset();
  renderRequirementList(user);
  showToast('Requirement added');
});

// Send offer (from the popup)
$('#offer-form').addEventListener('submit', event => {
  event.preventDefault();
  const user = getCurrentUser();

  createEngagement($('#offer-teacher').value, user.id, $('#offer-requirement').value, 'institute', $('#offer-message').value.trim());
  closeOfferModal();
  showToast('Offer sent');
  refresh();
});

// Live filtering on the Find page
$('#filters').addEventListener('input', () => renderFind(getCurrentUser()));


/* ---------------------------------------------------------
   8. BUTTON CLICKS
   Every button in the app has a data-action name.
   --------------------------------------------------------- */
document.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;

  const { action, id, tab, req } = button.dataset;
  const user = getCurrentUser();

  switch (action) {
    case 'find-tab':
      findTab = tab;
      refresh();
      break;

    case 'engagement-tab':
      engagementTab = tab;
      refresh();
      break;

    case 'toggle-requirement': {
      const requirement = db.requirements.find(r => r.id === id);
      requirement.status = requirement.status === 'open' ? 'closed' : 'open';
      saveData();
      renderRequirementList(user);
      break;
    }

    case 'delete-requirement':
      db.requirements = db.requirements.filter(r => r.id !== id);
      saveData();
      renderRequirementList(user);
      break;

    case 'apply': {
      const requirement = db.requirements.find(r => r.id === id);
      createEngagement(user.id, requirement.instituteId, requirement.id, 'teacher', '');
      showToast('Application sent');
      refresh();
      break;
    }

    case 'open-offer':
      openOfferModal(id, req);
      break;

    case 'close-modal':
      // Clicking the dark background closes it; clicks inside the box do not
      if (event.target === button || button.tagName === 'BUTTON') closeOfferModal();
      break;

    case 'accept':
    case 'decline':
      answerEngagement(id, action === 'accept');
      break;

    case 'advance':
      moveToNextStage(id);
      break;
  }
});

function openOfferModal(teacherId, requirementId) {
  const user = getCurrentUser();
  const teacher = getUser(teacherId);
  const requirements = db.requirements.filter(r => r.instituteId === user.id && r.status === 'open');

  $('#offer-title').textContent = 'Send offer to ' + getDisplayName(teacher);
  $('#offer-teacher').value = teacherId;
  $('#offer-message').value = '';
  $('#offer-requirement').innerHTML =
    '<option value="">General invitation</option>' +
    requirements.map(r => `<option value="${r.id}" ${r.id === requirementId ? 'selected' : ''}>${esc(r.subject)} (${esc(r.qualification)}+, ${r.experience}+ yrs)</option>`).join('');

  $('#offer-modal').hidden = false;
}

function closeOfferModal() {
  $('#offer-modal').hidden = true;
}

function answerEngagement(id, accepted) {
  const engagement = db.engagements.find(e => e.id === id);
  engagement.status = accepted ? 'confirmed' : 'declined';
  engagement.log.push({ time: Date.now(), text: accepted ? 'Accepted' : 'Declined' });
  saveData();
  showToast(accepted ? 'Engagement confirmed' : 'Declined');
  refresh();
}

function moveToNextStage(id) {
  const engagement = db.engagements.find(e => e.id === id);
  const next = STAGES[STAGES.indexOf(engagement.status) + 1];
  engagement.status = next;
  engagement.log.push({ time: Date.now(), text: 'Status changed to ' + capitalize(next) });
  saveData();
  refresh();
}

$('#logout-btn').addEventListener('click', () => {
  db.session = null;
  saveData();
  goTo('#/');
  showToast('Logged out');
});


/* ---------------------------------------------------------
   9. PAGE NAVIGATION (router) & STARTUP
   Addresses look like:  #/  #/join  #/login  #/app/profile
   --------------------------------------------------------- */
function showPage(name) {
  $$('.page').forEach(page => page.hidden = page.id !== 'page-' + name);
  $('#top-nav').hidden = name === 'app';
  $('#site-footer').hidden = name === 'app';
}

function route() {
  const [page, section] = location.hash.replace('#/', '').replace('#', '').split('/');
  const user = getCurrentUser();

  closeOfferModal();
  $('#nav-guest').hidden = !!user;
  $('#nav-user').hidden = !user;
  $('#join-error').hidden = true;
  $('#login-error').hidden = true;

  if (page === 'app') {
    if (!user) return goTo('#/login');   // dashboard needs a login
    showPage('app');
    showSection(section);
  } else if (page === 'join' || page === 'login') {
    showPage(page);
    window.scrollTo(0, 0);
  } else {
    showPage('landing');
    if (page !== 'how') window.scrollTo(0, 0);
  }
}

window.addEventListener('hashchange', route);

fillSelects();
fillSubjectChips();
route();