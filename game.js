const SAVE_KEY = 'walls-life-v1';
const statMeta = {
  health: { label: 'HEALTH', color: '#789071' }, strength: { label: 'STRENGTH', color: '#9a8063' },
  wits: { label: 'WITS', color: '#7d8b9b' }, resolve: { label: 'RESOLVE', color: '#a57660' },
  bonds: { label: 'BONDS', color: '#9b8a6c' }, reputation: { label: 'RENOWN', color: '#858a68' }
};
const $ = (id) => document.getElementById(id);
const clamp = (n) => Math.max(0, Math.min(100, n));
let state = null;

const actions = [
  { icon: '⚔', title: 'Train', hint: 'Build strength and discipline.', fx: { strength: 5, resolve: 3, health: -2 }, result: 'You put in the hours. Your form sharpens, and the effort leaves you tired but proud.' },
  { icon: '⌘', title: 'Study', hint: 'Learn, read, and sharpen your wits.', fx: { wits: 5, resolve: 1 }, result: 'You spend the month learning. New ideas make the world feel a little larger.' },
  { icon: '♡', title: 'Spend time with people', hint: 'Strengthen a friendship or meet someone new.', fx: { bonds: 5, health: 1 }, result: 'You make time for the people around you. Their company makes a difficult month easier.' },
  { icon: '◉', title: 'Work', hint: 'Earn money and build a reputation.', fx: { reputation: 3, resolve: 2, health: -1 }, result: 'You take on steady work. The pay helps, and people begin to know they can count on you.', work: true },
  { icon: '✦', title: 'Rest and recover', hint: 'Look after your body and mind.', fx: { health: 8, resolve: 1 }, result: 'You slow down, sleep properly, and give yourself room to recover.' },
  { icon: '➤', title: 'Serve beyond the walls', hint: 'Take a dangerous assignment for a cause.', fx: { strength: 3, resolve: 4, reputation: 4, health: -7 }, result: 'You volunteer for a dangerous expedition. You return with hard-earned experience—and a reminder of the cost.', service: true }
];

const lifeEvents = {
  child: [
    { tag: 'A CHILDHOOD CHANCE', title: 'A friend shares a forbidden book.', description: 'The pages describe a world beyond the walls. Adults call it dangerous nonsense, but the idea stays with you.', choices: [
      { icon: '⌘', title: 'Read it together', hint: 'Curiosity is worth the risk.', fx: { wits: 5, bonds: 2 }, result: 'You and your friend read by lamplight. The drawings stay with you for years.' },
      { icon: '♡', title: 'Keep it safe for your friend', hint: 'Protect the trust between you.', fx: { bonds: 5, resolve: 2 }, result: 'You hide the book and keep your friend’s secret. Trust grows between you.' },
      { icon: '✦', title: 'Ask an adult what it means', hint: 'Seek a safer way to understand.', fx: { wits: 2, bonds: 1 }, result: 'The answer is incomplete, but you learn that some questions make people afraid.' }
    ] },
    { tag: 'A DAY IN THE DISTRICT', title: 'A neighbor needs a helping hand.', description: 'A family nearby is struggling after a hard winter. You have a little time and energy to spare.', choices: [
      { icon: '♡', title: 'Help repair their home', hint: 'Small kindnesses matter.', fx: { bonds: 4, reputation: 2 }, result: 'You help patch the roof. The family remembers your kindness.' },
      { icon: '⌘', title: 'Organize other kids to help', hint: 'Make a bigger difference together.', fx: { wits: 3, bonds: 3, reputation: 2 }, result: 'A few friends join in. The work goes faster, and you discover you are good at bringing people together.' },
      { icon: '⚔', title: 'Practice first; someone else can help', hint: 'Focus on your own goals.', fx: { strength: 3, resolve: 2 }, result: 'You keep to your training. The neighbor finds help elsewhere, while your skills improve.' }
    ] }
  ],
  youth: [
    { tag: 'CADET CORPS', title: 'The instructors announce a trial.', description: 'A difficult exercise will decide who gets a place in the next training group. Your friends each have a different idea about how to prepare.', choices: [
      { icon: '⚔', title: 'Push yourself through extra drills', hint: 'Earn confidence through practice.', fx: { strength: 4, resolve: 3, health: -2 }, result: 'You finish the drills exhausted, but the instructors notice your determination.' },
      { icon: '⌘', title: 'Study the course and plan a route', hint: 'Preparation can beat raw strength.', fx: { wits: 4, resolve: 2 }, result: 'You find a smarter route through the trial and help your group finish strong.' },
      { icon: '♡', title: 'Help a nervous friend prepare', hint: 'Nobody has to face it alone.', fx: { bonds: 4, reputation: 2 }, result: 'Your friend steadies their nerves. You both do better because you prepared together.' }
    ] },
    { tag: 'A TURNING POINT', title: 'Your future is no longer abstract.', description: 'People your age are choosing between military service, skilled work, and helping rebuild the districts. The choice does not have to define your whole life—but it is a beginning.', choices: [
      { icon: '✦', title: 'Enlist with the Scouts', hint: 'Risk the unknown beyond the walls.', fx: { resolve: 4, reputation: 3, health: -1 }, path: 'Scout recruit', result: 'You sign up for Scout training. The world beyond the walls is dangerous, but you want to understand it.' },
      { icon: '⌂', title: 'Join the Garrison', hint: 'Protect the people living behind the walls.', fx: { bonds: 3, strength: 2, reputation: 2 }, path: 'Garrison recruit', result: 'You choose to defend the districts. It is not a quiet life, but it is a useful one.' },
      { icon: '⌘', title: 'Choose a civilian apprenticeship', hint: 'Build something lasting at home.', fx: { wits: 3, bonds: 2 }, path: 'Apprentice', result: 'You begin learning a trade. Rebuilding takes patience, and your community needs skilled hands.' }
    ] }
  ],
  adult: [
    { tag: 'A CHANCE TO ADVANCE', title: 'A new opportunity opens up.', description: 'A senior officer, craftsperson, or community organizer has noticed your work. Their offer could change the direction of your life.', choices: [
      { icon: '✦', title: 'Take on the responsibility', hint: 'Step forward and lead.', fx: { resolve: 3, reputation: 5, health: -2 }, promotion: true, result: 'You accept the challenge. The extra responsibility is demanding, but your work begins to matter on a larger scale.' },
      { icon: '⌘', title: 'Learn before you commit', hint: 'Ask questions and plan carefully.', fx: { wits: 4, reputation: 2 }, result: 'You take time to learn the work before making a promise. You are better prepared for whatever comes next.' },
      { icon: '♡', title: 'Make room for someone else', hint: 'Support your team, not just your own rise.', fx: { bonds: 4, reputation: 2 }, result: 'You recommend a colleague and offer your support. The team grows stronger, and people remember your generosity.' }
    ] },
    { tag: 'PEOPLE WHO MATTER', title: 'Someone close to you needs support.', description: 'A friend or family member is facing a hard season. You cannot solve everything for them, but how you show up will matter.', choices: [
      { icon: '♡', title: 'Be there and listen', hint: 'Give them your time.', fx: { bonds: 5, resolve: 1 }, result: 'You stay beside them without pretending to have every answer. Your bond deepens.' },
      { icon: '⌘', title: 'Help make a practical plan', hint: 'Turn worry into next steps.', fx: { wits: 3, bonds: 3 }, result: 'Together you make a plan. The problem is not gone, but it feels possible to face.' },
      { icon: '⚔', title: 'Take on extra work for them', hint: 'Help directly, even at a cost.', fx: { bonds: 3, reputation: 2, health: -2 }, result: 'You take some of the burden off their shoulders. It is tiring, but they are not alone.' }
    ] }
  ],
  elder: [
    { tag: 'A LIFE OF EXPERIENCE', title: 'The next generation asks for your advice.', description: 'Young people in the district have heard stories about your life. They want to know what is worth holding on to.', choices: [
      { icon: '♡', title: 'Tell them how people carried you', hint: 'Pass on the value of connection.', fx: { bonds: 4, reputation: 2 }, result: 'You tell them about the people who stood beside you. A few of them leave feeling less alone.' },
      { icon: '⌘', title: 'Teach them a skill', hint: 'Give them something practical.', fx: { wits: 2, reputation: 4 }, result: 'You share what experience taught you. The young ones are eager, and your knowledge lives on.' },
      { icon: '✦', title: 'Encourage them to choose for themselves', hint: 'Let their future belong to them.', fx: { resolve: 3, bonds: 2 }, result: 'You remind them that courage is not one single path. They leave with room to imagine their own.' }
    ] },
    { tag: 'A QUIET YEAR', title: 'You look back on the road behind you.', description: 'The district has changed, and so have you. There is still time to make a new memory or reconnect with an old one.', choices: [
      { icon: '♡', title: 'Visit an old friend', hint: 'Make time for the people you miss.', fx: { bonds: 4, health: 2 }, result: 'You share a meal and remember the years that brought you here. The visit lifts your spirits.' },
      { icon: '⌘', title: 'Write down your story', hint: 'Leave a record for those who come after.', fx: { wits: 3, reputation: 2 }, result: 'You put your memories on paper. The record is imperfect, but it is yours.' },
      { icon: '✦', title: 'Enjoy a day outside', hint: 'Be present for the life you have.', fx: { health: 3, resolve: 2 }, result: 'You take a slow walk and let the day be enough. It is a good year to be alive.' }
    ] }
  ]
};

function save() { if (state) localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
function load() {
  try { const raw = localStorage.getItem(SAVE_KEY); return raw ? JSON.parse(raw) : null; }
  catch { return null; }
}
function escapeHtml(text) { return String(text).replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch])); }
function ageYears(ageMonths) { return Math.floor(ageMonths / 12); }
function ageMonth(ageMonths) { return ageMonths % 12; }
function formatAge(ageMonths) { return `${ageYears(ageMonths)}y ${ageMonth(ageMonths)}m`; }
function yearForAge(ageMonths) { return 845 + Math.max(0, ageYears(ageMonths) - 7); }
function monthForAge(ageMonths) { return ageMonths % 12 + 1; }
function beginCreate() { $('welcome-overlay').classList.add('hidden'); $('create-overlay').classList.remove('hidden'); $('name-input').focus(); }
function newLife(name, origin, trait) {
  const stats = { health: 78, strength: 21, wits: 24, resolve: 23, bonds: 20, reputation: 8 };
  if (origin === 'Shiganshina') { stats.resolve += 5; stats.strength += 3; }
  if (origin === 'Trost') { stats.bonds += 6; stats.health += 3; }
  if (origin === 'Underground') { stats.wits += 7; stats.strength += 4; stats.health -= 4; }
  if (trait === 'Brave') stats.resolve += 12;
  if (trait === 'Clever') stats.wits += 12;
  if (trait === 'Kind') stats.bonds += 12;
  state = { name, origin, trait, stats, ageMonths: 7 * 12, path: 'Unassigned', log: [], alive: true, ended: false, ending: null, turns: 0, mode: 'event', actionsLeft: 1, money: 0, relationships: [], currentEvent: null };
  state.currentEvent = chooseMonthlyEvent();
  $('create-overlay').classList.add('hidden'); save(); render();
}
function renderStats() {
  $('stat-list').innerHTML = Object.entries(statMeta).map(([key, meta]) => {
    const val = clamp(state.stats[key] || 0);
    return `<div class="stat-row"><span class="stat-name">${meta.label}</span><div class="stat-track"><div class="stat-fill" style="width:${val}%;background:${meta.color}"></div></div><span class="stat-value">${Math.round(val)}</span></div>`;
  }).join('');
}
function renderTimeline() {
  const list = $('timeline');
  $('chronicle-count').textContent = String(state.log.length).padStart(2, '0');
  list.innerHTML = state.log.length ? state.log.slice().reverse().slice(0, 30).map(item => `<li><span class="timeline-year">${item.year} · AGE ${escapeHtml(item.age)}</span><strong class="timeline-event">${escapeHtml(item.title)}</strong><span class="timeline-note">${escapeHtml(item.note)}</span></li>`).join('') : '<li class="timeline-empty">Your choices will leave a mark here.</li>';
}
function chooseMonthlyEvent() {
  const years = ageYears(state.ageMonths);
  const group = years < 13 ? lifeEvents.child : years < 18 ? lifeEvents.youth : years < 60 ? lifeEvents.adult : lifeEvents.elder;
  return group[Math.floor(Math.random() * group.length)];
}
function actionList() {
  return actions.filter(action => {
    if (action.service) return ageYears(state.ageMonths) >= 16 && (state.path.toLowerCase().includes('scout') || state.path.toLowerCase().includes('garrison'));
    if (action.work) return ageYears(state.ageMonths) >= 13;
    return true;
  });
}
function render() {
  if (!state) return;
  const person = state.name;
  $('character-name').textContent = person;
  $('portrait-initial').textContent = person.trim().charAt(0).toUpperCase() || '?';
  const years = ageYears(state.ageMonths);
  const ageText = formatAge(state.ageMonths);
  $('character-meta').textContent = `${state.origin} · ${state.trait} nature · ${ageText} old`;
  $('file-number').textContent = `NO. ${String((person.length * 37 + state.ageMonths * 19) % 9000 + 1000)}`;
  $('character-role').textContent = state.path;
  $('age-value').textContent = state.ended ? '†' : ageText;
  $('status-label').textContent = state.ended ? 'LIFE RECORD // COMPLETE' : `LIFE RECORD // AGE ${ageText.toUpperCase()}`;
  $('alive-status').innerHTML = state.ended ? '<i></i> LIFE COMPLETE' : '<i></i> ACTIVE LIFE';
  $('field-note').textContent = state.ended ? endingMotto() : `“${state.relationships.length ? `Close to ${state.relationships[state.relationships.length - 1]}.` : 'The world is cruel, but it is also very beautiful.'}”`;
  renderStats(); renderTimeline();
  $('legacy-title').textContent = state.ended ? (state.stats.bonds >= 65 ? 'A life that brought people together' : 'A life remembered') : state.path === 'Unassigned' ? 'Still unwritten' : state.path;
  $('legacy-copy').textContent = `${state.name} · age ${ageText} · ${state.log.length} moments remembered`;
  if (state.ended) { renderEnding(); return; }
  $('story-card').classList.remove('ending-card');
  $('chapter-kicker').textContent = state.mode === 'event' ? 'A NEW MONTH IN YOUR LIFE' : 'YOUR LIFE, YOUR CHOICE';
  $('chapter-title').textContent = years < 13 ? 'Growing up behind the walls' : years < 18 ? 'Finding your own path' : years < 60 ? 'A life of your own making' : 'The years you have lived';
  $('age-value').textContent = ageText;
  $('progress-fill').style.width = `${Math.min(100, state.ageMonths / (90 * 12) * 100)}%`;
  $('progress-label').textContent = state.mode === 'event' ? `YEAR ${yearForAge(state.ageMonths)} · MONTH ${monthForAge(state.ageMonths)} · AGE ${ageText.toUpperCase()}` : `${state.actionsLeft} ACTION${state.actionsLeft === 1 ? '' : 'S'} LEFT THIS MONTH`;
  $('event-date').textContent = `YEAR ${yearForAge(state.ageMonths)} · MONTH ${monthForAge(state.ageMonths)} · AGE ${ageText.toUpperCase()}`;
  $('art-caption').textContent = `${state.origin.toUpperCase()} · YEAR ${yearForAge(state.ageMonths)}`;
  $('cast-line').textContent = `PATH · ${state.path.toUpperCase()} · ${state.money ? `FUNDS ${state.money} CROWN${state.money === 1 ? '' : 'S'}` : 'A NEW CHAPTER'}`;
  $('choices').classList.remove('hidden'); $('outcome').classList.add('hidden'); $('continue-button').onclick = continueStory;
  if (state.mode === 'event') {
    const ev = state.currentEvent || chooseMonthlyEvent(); state.currentEvent = ev;
    $('event-tag').textContent = ev.tag; $('event-title').textContent = ev.title; $('event-description').textContent = ev.description;
    $('choice-count').textContent = `${ev.choices.length} RESPONSES`;
    $('choices').innerHTML = ev.choices.map((choice, i) => choiceButton(choice, i)).join('');
    $('choice-heading').querySelector('.eyebrow').textContent = 'HOW WILL YOU RESPOND?';
    $('choice-heading').querySelector('.choice-hint').textContent = 'Life brings a new moment each month.';
  } else {
    $('event-tag').textContent = 'MAKE THIS MONTH YOURS';
    $('event-title').textContent = `What will you do at age ${ageText}?`;
    $('event-description').textContent = 'Choose one focus for this month. Build your skills, care for your relationships, or make a little money before the next month begins.';
    $('choice-count').textContent = `${state.actionsLeft} ACTION${state.actionsLeft === 1 ? '' : 'S'} LEFT`;
    $('choice-heading').querySelector('.eyebrow').textContent = 'THIS MONTH’S ACTION';
    $('choice-heading').querySelector('.choice-hint').textContent = 'Choose an action, then move ahead one month.';
    const list = actionList();
    $('choices').innerHTML = list.map((action, i) => choiceButton(action, i)).join('') + `<button class="age-up-button" type="button" data-age-up>NEXT MONTH · AGE ${formatAge(state.ageMonths + 1)} <span>→</span></button>`;
  }
  if (state.pending) showPending();
}
function choiceButton(choice, index) {
  return `<button class="choice-button" data-choice="${index}" type="button"><span class="choice-icon">${choice.icon}</span><span class="choice-text"><strong>${escapeHtml(choice.title)}</strong><small>${escapeHtml(choice.hint)}</small></span><span class="choice-arrow">›</span></button>`;
}
function showPending() {
  $('choices').classList.add('hidden'); $('outcome-text').textContent = state.pending.text;
  $('outcome').classList.remove('hidden'); $('choice-count').textContent = 'LIFE UPDATE';
  $('continue-button').innerHTML = 'CONTINUE <span>→</span>';
  $('continue-button').onclick = continueStory;
}
function applyEffects(fx = {}) {
  Object.entries(fx).forEach(([key, amount]) => { if (key in statMeta) state.stats[key] = clamp((state.stats[key] || 0) + amount / 6); });
}
function addLog(title, note) {
  state.log.push({ year: yearForAge(state.ageMonths), age: formatAge(state.ageMonths), title, note });
  if (state.log.length > 120) state.log.shift();
}
function pickChoice(index) {
  if (!state || state.ended || state.pending) return;
  if (state.mode === 'event') {
    const event = state.currentEvent; const choice = event?.choices[index]; if (!choice) return;
    applyEffects(choice.fx); if (choice.path) state.path = choice.path;
    if (choice.promotion) state.path = state.path === 'Unassigned' ? 'Community leader' : `${state.path} · senior`;
    const text = choice.result;
    addLog(event.tag, text); state.mode = 'actions'; state.actionsLeft = 1; state.currentEvent = null;
    state.pending = { text, resume: 'actions' };
  } else {
    const action = actionList()[index]; if (!action || state.actionsLeft < 1) return;
    applyEffects(action.fx); state.actionsLeft--;
    if (action.work) state.money += 2 + Math.floor(state.stats.reputation / 35);
    let text = action.result;
    if (action.service && Math.random() < 1 - Math.pow(1 - 0.18, 1 / 12)) {
      const injury = Math.random() < 0.65;
      if (injury) { state.stats.health = clamp(state.stats.health - 10); text += ' A close call leaves you with an injury that takes time to heal.'; }
      else { state.stats.reputation = clamp(state.stats.reputation + 5); text += ' Your steady judgment earns a commendation.'; }
    }
    if (action.title === 'Spend time with people') {
      const names = ['Mara', 'Tomas', 'Kaya', 'Lio', 'Niko', 'Sera', 'Ruth'];
      const friend = names[Math.floor(Math.random() * names.length)];
      if (!state.relationships.includes(friend) && Math.random() < 1 - Math.pow(0.5, 1 / 12)) { state.relationships.push(friend); text += ` You grow closer to ${friend}.`; }
    }
    if (action.title === 'Work' && ageYears(state.ageMonths) >= 16 && state.path === 'Unassigned') state.path = 'Civilian worker';
    addLog(action.title.toUpperCase(), text);
    state.pending = { text, resume: 'actions' };
  }
  save(); renderStats(); renderTimeline(); showPending(); $('continue-button').focus({ preventScroll: true });
}
function ageUp() {
  if (!state || state.ended || state.pending || state.mode !== 'actions') return;
  state.ageMonths++;
  const years = ageYears(state.ageMonths);
  const annualRisk = years >= 75
    ? 0.16 + (100 - state.stats.health) / 300
    : years >= 60 ? (100 - state.stats.health) / 900 : 0;
  const monthlyRisk = 1 - Math.pow(1 - Math.max(0, Math.min(0.99, annualRisk)), 1 / 12);
  if (state.ageMonths >= 90 * 12 || Math.random() < monthlyRisk) {
    state.ended = true; state.alive = false; state.ending = 'natural';
    addLog('THE FINAL PAGE', `${state.name} lived to age ${formatAge(state.ageMonths)}. Their choices remain in the lives they touched.`);
    save(); render(); return;
  }
  state.mode = 'event'; state.actionsLeft = 1; state.currentEvent = chooseMonthlyEvent();
  if (state.ageMonths >= 65 * 12) state.stats.health = clamp(state.stats.health - 1 / 12);
  save(); render(); document.querySelector('.story-column')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function continueStory() {
  if (!state?.pending) return;
  delete state.pending;
  save(); render();
  document.querySelector('.story-column')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function endingMotto() { return state.stats.bonds >= 65 ? '“A life is measured by the people who carry it forward.”' : '“You kept moving forward, one month at a time.”'; }
function renderEnding() {
  $('chapter-kicker').textContent = 'THE END · YOUR LIFE, REMEMBERED';
  $('chapter-title').textContent = 'A life beyond the walls';
  $('progress-fill').style.width = '100%'; $('progress-label').textContent = 'LIFE RECORD COMPLETE';
  const ageText = formatAge(state.ageMonths);
  $('event-tag').textContent = 'A LIFE REMEMBERED'; $('event-date').textContent = `YEAR ${yearForAge(state.ageMonths)} · MONTH ${monthForAge(state.ageMonths)} · AGE ${ageText.toUpperCase()}`;
  $('event-title').textContent = `${state.name}, your story lives on.`;
  $('event-description').textContent = `You lived to age ${ageText}, making a life through hundreds of small decisions and the people you chose to stand beside. The next generation inherits the world you helped shape.`;
  $('cast-line').textContent = `LEGACY · ${state.path.toUpperCase()} · ${state.origin.toUpperCase()}`;
  $('art-caption').textContent = 'A NEW DAY · BEYOND THE WALLS'; $('choices').innerHTML = ''; $('choices').classList.add('hidden');
  $('choice-count').textContent = 'THE FINAL PAGE'; $('outcome-text').textContent = 'Your story is complete. Begin a new life to see where different choices lead.';
  $('continue-button').innerHTML = 'START A NEW LIFE <span>↗</span>'; $('outcome').classList.remove('hidden'); $('continue-button').onclick = restart;
  $('story-card').classList.add('ending-card'); $('story-art').style.background = 'linear-gradient(180deg,#bdc6b8,#ded6be 58%,#7d8976)';
}
function restart() {
  if (state && !state.ended && !window.confirm('Start a new life? Your current story will be replaced.')) return;
  localStorage.removeItem(SAVE_KEY); state = null; $('continue-button').onclick = continueStory;
  $('create-overlay').classList.add('hidden'); $('welcome-overlay').classList.remove('hidden'); $('name-input').value = '';
}
$('begin-button').addEventListener('click', beginCreate);
$('close-create').addEventListener('click', () => { $('create-overlay').classList.add('hidden'); $('welcome-overlay').classList.remove('hidden'); });
$('create-form').addEventListener('submit', event => {
  event.preventDefault(); const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim().replace(/\s+/g, ' '); if (!name) return;
  newLife(name, form.get('origin') || 'Shiganshina', form.get('trait') || 'Brave');
});
$('choices').addEventListener('click', event => {
  const ageButton = event.target.closest('[data-age-up]'); if (ageButton) { ageUp(); return; }
  const button = event.target.closest('[data-choice]'); if (button) pickChoice(Number(button.dataset.choice));
});
$('continue-button').addEventListener('click', continueStory);
$('restart-button').addEventListener('click', restart);
document.querySelectorAll('.origin-option,.trait-option').forEach(label => label.addEventListener('click', () => {
  const group = label.parentElement; group.querySelectorAll('label').forEach(item => item.classList.remove('selected')); label.classList.add('selected');
}));
let saved = load();
if (saved && saved.stats && saved.name) {
  if (!Number.isFinite(Number(saved.ageMonths))) {
    const legacyAge = Number(saved.age);
    saved.ageMonths = Math.max(7, Number.isFinite(legacyAge) ? legacyAge : 7) * 12;
  }
  delete saved.age;
  if (!saved.mode) {
    saved.mode = 'event'; saved.actionsLeft = 1; saved.money = 0;
    saved.relationships = []; saved.currentEvent = null; delete saved.pending; saved.ended = false; saved.ending = null;
  }
  saved.actionsLeft = saved.mode === 'actions' ? Math.min(1, Math.max(0, Number(saved.actionsLeft) || 0)) : 1;
  saved.path ||= 'Unassigned'; saved.log ||= []; saved.relationships ||= []; saved.money ||= 0;
  state = saved;
  if (!state.ended && !state.currentEvent && state.mode === 'event') state.currentEvent = chooseMonthlyEvent();
  save();
  $('welcome-overlay').classList.add('hidden'); $('create-overlay').classList.add('hidden'); render();
} else {
  $('welcome-overlay').classList.remove('hidden');
}
