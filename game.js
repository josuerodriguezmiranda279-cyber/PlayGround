const SAVE_KEY = 'walls-life-v1';
const statMeta = {
  health: { label: 'HEALTH', color: '#789071' },
  strength: { label: 'STRENGTH', color: '#9a8063' },
  wits: { label: 'WITS', color: '#7d8b9b' },
  resolve: { label: 'RESOLVE', color: '#a57660' },
  bonds: { label: 'BONDS', color: '#9b8a6c' },
  reputation: { label: 'RENOWN', color: '#858a68' }
};
const chapters = [
  {
    age: 8, year: 843, chapter: 'CHILDHOOD · SHIGANSHINA', tag: 'A SMALL BEGINNING', title: 'The world is bigger than these walls.',
    description: 'You grow up beneath the shadow of Wall Maria, where the horizon is a promise and a warning. A curious boy named Armin tells you there is an ocean beyond the walls. You decide what to do with that idea.', cast: 'ARMIN ARLERT · MIKASA ACKERMAN', art: 'DISTRICT SHIGANSHINA · WALL MARIA',
    choices: [
      { icon: '⌖', title: 'Ask Armin to show you his forbidden book', hint: 'Follow your curiosity beyond the familiar.', fx: { wits: 8, bonds: 3 }, result: 'Armin trusts you with his book. The sketches of the outside world stay with you.' },
      { icon: '⚔', title: 'Practice with Mikasa in the hills', hint: 'Learn to protect the people beside you.', fx: { strength: 8, bonds: 3 }, result: 'Mikasa teaches you how to keep your footing. You return home bruised and smiling.' },
      { icon: '♡', title: 'Help your neighbors with their work', hint: 'A good life is built together.', fx: { bonds: 9, reputation: 3 }, result: 'The district feels a little more like home when everyone knows your name.' },
      { icon: '✦', title: 'Tell your family you want to join the Scouts', hint: 'Dream out loud, even if it frightens them.', fx: { resolve: 8, reputation: 2 }, result: 'Your family does not understand the dream—but they can see that it is yours.' }
    ]
  },
  {
    age: 10, year: 845, chapter: 'THE FALL OF WALL MARIA', tag: 'THE COLOSSAL TITAN', title: 'The day the sky broke open.',
    description: 'A colossal figure rises over the gate. Wall Maria is breached; Titans flood Shiganshina. In the chaos, Eren Yeager watches helplessly as his home is taken from him. There is no time for a perfect choice—only the next one.', cast: 'EREN YEAGER · MIKASA ACKERMAN · HANNES', art: 'SHIGANSHINA · THE BREACH',
    choices: [
      { icon: '→', title: 'Help Hannes get children to safety', hint: 'Use the evacuation route while it is open.', fx: { bonds: 6, resolve: 5, health: -5 }, result: 'You guide a handful of frightened children through the smoke. Hannes gets you to the boats.' },
      { icon: '⚔', title: 'Run back to find someone left behind', hint: 'Risk the streets for a chance to help.', fx: { resolve: 9, reputation: 5, health: -13 }, result: 'You find a neighbor trapped under fallen timber. The escape leaves you battered, but you make it.' },
      { icon: '⌂', title: 'Stay with your family and evacuate', hint: 'Survival is not the same as cowardice.', fx: { health: 3, bonds: 7 }, result: 'You hold on to your family as the boats pull away. Behind you, the home you knew disappears.' }
    ]
  },
  {
    age: 12, year: 847, chapter: 'A NEW LIFE IN TROST', tag: 'REFUGEE YEARS', title: 'There is no going back.',
    description: 'The survivors are resettled in Trost. Food is scarce, tempers are short, and the world feels smaller than ever. Eren, Mikasa, and Armin enlist in the 104th Cadet Corps. You have a decision to make about your own future.', cast: 'TROST · THE 104TH CADET CORPS', art: 'TROST · REFUGEE DISTRICT',
    choices: [
      { icon: '⚔', title: 'Enlist with the 104th Cadets', hint: 'Train to fight Titans alongside Eren and his friends.', fx: { strength: 5, resolve: 6, reputation: 3 }, path: '104th Cadet', result: 'You sign your name beside Eren, Mikasa, and Armin. The instructors promise there will be no easy days.' },
      { icon: '⌂', title: 'Join the Garrison to defend the walls', hint: 'Protect the people living behind the front line.', fx: { bonds: 6, wits: 4, health: 3 }, path: 'Garrison recruit', result: 'You choose the Garrison. Protecting a city takes courage, even when the fight is not glamorous.' },
      { icon: '◉', title: 'Take a civilian apprenticeship', hint: 'Build a life and help the displaced community.', fx: { wits: 6, bonds: 6, health: 4 }, path: 'Civilian apprentice', result: 'You find honest work and help rebuild. The uniform can wait—but history may not.' }
    ]
  },
  {
    age: 15, year: 850, chapter: 'THE 104TH CADET CORPS', tag: 'GRADUATION DAY', title: 'The strength to choose your own path.',
    description: 'Three years of drills, discipline, and hard lessons have changed you. The top cadets are choosing where to serve. Eren is determined to join the Scouts. Jean argues that the Military Police offer a safer life. You have earned the right to decide.', cast: 'EREN · JEAN · SASHA · CONNIE · ANNIE', art: 'CADET TRAINING GROUNDS · YEAR 850',
    choices: [
      { icon: '✦', title: 'Join the Scout Regiment', hint: 'Go beyond the walls and fight for a future.', fx: { resolve: 7, reputation: 6, health: -2 }, path: 'Scout Regiment', result: 'You choose the wings of freedom. The Scouts offer no promise of safety—only a chance to change the world.' },
      { icon: '⌖', title: 'Serve in the Garrison', hint: 'Stand between the people and the next breach.', fx: { strength: 4, bonds: 5, reputation: 2 }, path: 'Garrison', result: 'You take the Garrison oath. You will be on the walls when humanity needs you most.' },
      { icon: '♜', title: 'Earn a place in the Military Police', hint: 'Use your skills to influence the kingdom from within.', fx: { wits: 7, health: 3, reputation: 4 }, path: 'Military Police', result: 'You qualify for the Military Police. The interior has its own dangers—and its own secrets.' },
      { icon: '♡', title: 'Stay close to home and support the refugees', hint: 'Your people need more than soldiers.', fx: { bonds: 8, wits: 3, health: 4 }, path: 'Civilian volunteer', result: 'You choose to help the families rebuilding their lives. Your courage takes a different form.' }
    ]
  },
  {
    age: 15, year: 850, chapter: 'THE BATTLE OF TROST', tag: 'THE GATE FALLS AGAIN', title: 'A Titan in human form.',
    description: 'The Colossal Titan appears at Trost. Eren is swallowed—and then, impossibly, a Titan begins fighting other Titans. Panic turns to hope, then suspicion. Captain Levi asks for people who can keep their heads while the world changes.', cast: 'TROST · EREN YEAGER · CAPTAIN LEVI', art: 'TROST DISTRICT · BATTLE FOR THE GATE',
    choices: [
      { icon: '⚔', title: 'Join the supply run through the city', hint: 'Put your training to use under fire.', fx: { strength: 6, resolve: 5, health: -10, reputation: 4 }, result: 'You make it to the supply depot and help the cadets regroup. The city will remember who kept moving.' },
      { icon: '⌖', title: 'Help Armin make a plan for the Titan', hint: 'A clear head can save more lives than a blade.', fx: { wits: 8, bonds: 4, reputation: 3 }, result: 'You help Armin connect the pieces. His plan gives Eren a chance—and the city a fighting chance.' },
      { icon: '♡', title: 'Get civilians to the inner gate', hint: 'Keep people moving and out of the Titans’ path.', fx: { bonds: 7, resolve: 4, health: -4 }, result: 'The evacuation is messy, but you do not leave anyone behind. The gate holds long enough.' }
    ]
  },
  {
    age: 16, year: 850, chapter: 'THE 57TH EXPEDITION', tag: 'BEYOND THE WALL', title: 'The Female Titan is hunting.',
    description: 'On the first expedition beyond the walls since the fall, the formation is torn apart by a fast, intelligent Titan. The Scouts are following a plan they cannot share with every recruit. You spot movement in the forest of giant trees.', cast: 'SCOUT REGIMENT · THE 57TH EXTERIOR SCOUTING MISSION', art: 'GIANT TREE FOREST · OUTSIDE WALL MARIA',
    choices: [
      { icon: '→', title: 'Follow the signal flares and hold formation', hint: 'Trust the commander’s plan, even when it is frightening.', fx: { resolve: 6, health: 3, reputation: 4 }, result: 'You follow the signal through the chaos. Staying in formation keeps you alive long enough to learn the truth.' },
      { icon: '⚔', title: 'Draw the Female Titan away from the wounded', hint: 'Put yourself between danger and your squad.', fx: { strength: 5, resolve: 7, bonds: 3, health: -12 }, result: 'You buy the retreating soldiers a few precious seconds. The cost is written in bruises and a scar.' },
      { icon: '⌘', title: 'Study its movements and report what you see', hint: 'Look for a pattern before you commit.', fx: { wits: 8, reputation: 5 }, result: 'You notice the Titan is targeting someone. Your report reaches the officers before the forest closes in.' }
    ]
  },
  {
    age: 17, year: 850, chapter: 'THE ROYAL GOVERNMENT', tag: 'A DIFFERENT KIND OF ENEMY', title: 'The truth is guarded from within.',
    description: 'The Scouts uncover a conspiracy in the capital. The enemy wears uniforms and hides behind laws. Levi’s squad is on the run, Historia Reiss holds a key to the truth, and your old assumptions about the kingdom begin to crack.', cast: 'HISTORIA REISS · CAPTAIN LEVI · THE INTERIOR', art: 'MITRAS · THE ROYAL CAPITAL',
    choices: [
      { icon: '⌘', title: 'Help uncover the government’s secrets', hint: 'Follow the evidence, wherever it leads.', fx: { wits: 7, resolve: 4, reputation: 5 }, result: 'You help bring the coup into the open. The truth is dangerous, but it gives the people a chance.' },
      { icon: '♡', title: 'Stand by Historia and the people she trusts', hint: 'A just ruler matters more than a safe one.', fx: { bonds: 8, resolve: 5 }, result: 'You earn Historia’s trust. When she chooses her own name, you are among the people standing beside her.' },
      { icon: '⚔', title: 'Protect the squad during the rescue', hint: 'Keep your friends alive through the escape.', fx: { strength: 5, bonds: 5, health: -6, reputation: 3 }, result: 'You keep the escape route clear long enough for the Scouts to reach safety.' }
    ]
  },
  {
    age: 18, year: 850, chapter: 'RETURN TO SHIGANSHINA', tag: 'THE BASEMENT KEY', title: 'The home you lost is still there.',
    description: 'The Scouts return to the ruined district to reclaim Wall Maria. Titans surround the district, and the Beast Titan commands them from beyond the gate. Eren carries the key to a basement that may change everything.', cast: 'EREN · ARMIN · ERWIN SMITH · THE BEAST TITAN', art: 'SHIGANSHINA · OPERATION TO RETAKE WALL MARIA',
    choices: [
      { icon: '⚔', title: 'Join the charge against the Beast Titan', hint: 'Ride with Commander Erwin and the recruits.', fx: { resolve: 8, reputation: 7, health: -15 }, result: 'You ride into the smoke with the Scouts. The sacrifice is immense, but the survivors reach the basement.' },
      { icon: '♡', title: 'Stay with the wounded and protect the retreat', hint: 'Help the people who make it back alive.', fx: { bonds: 8, health: -5, resolve: 4 }, result: 'You organize the wounded and keep the retreat from becoming a rout. A life saved is not a small thing.' },
      { icon: '⌘', title: 'Support Armin’s plan against the Colossal Titan', hint: 'Use timing and nerve to turn the battle.', fx: { wits: 7, resolve: 5, bonds: 3, health: -9 }, result: 'You help create an opening for Armin’s desperate plan. When the smoke clears, the basement is within reach.' }
    ]
  },
  {
    age: 19, year: 851, chapter: 'THE WORLD BEYOND', tag: 'THE SEA', title: 'There are no enemies at the shore.',
    description: 'The basement reveals a history no one inside the walls could imagine. Humanity is not gone. Across the sea, another nation sees the people of Paradis as a threat. At the shore, Eren stares toward a new horizon.', cast: 'THE SCOUTS · THE SEA · A WORLD REVEALED', art: 'THE SHORE · BEYOND PARADIS',
    choices: [
      { icon: '⌖', title: 'Keep searching for a peaceful way forward', hint: 'Knowledge may open a door that force cannot.', fx: { wits: 8, bonds: 4, reputation: 3 }, result: 'You argue that the world is more than the enemy it has been made to be. A few people listen.' },
      { icon: '⚔', title: 'Prepare to defend the island at any cost', hint: 'If the world is hostile, be ready to answer.', fx: { strength: 4, resolve: 7, reputation: 5 }, result: 'You begin preparing for the worst. It is easier to train for a battle than to imagine another future.' },
      { icon: '♡', title: 'Stay with your friends at the water’s edge', hint: 'Make room for wonder before the next fight.', fx: { bonds: 8, health: 3, resolve: 3 }, result: 'For one evening, you let the sea be beautiful. Your friends share the silence.' }
    ]
  },
  {
    age: 21, year: 854, chapter: 'THE FINAL BATTLE', tag: 'THE RUMBLING', title: 'What does it mean to protect your home?',
    description: 'The Rumbling has begun. Colossal Titans march across the earth, and your friends are gathering for one last attempt to stop Eren. There is no clean answer left. Only the choice you can live with.', cast: 'THE ALLIANCE · EREN YEAGER · THE FATE OF THE WORLD', art: 'THE FINAL BATTLE · YEAR 854',
    choices: [
      { icon: '✦', title: 'Join the Alliance and stop the march', hint: 'Risk everything for people you may never meet.', fx: { resolve: 9, bonds: 6, reputation: 8, health: -10 }, ending: 'alliance', result: 'You stand with the Alliance. The final battle takes more than anyone should have to give, but the march is stopped. You helped leave a future for people who will never know your name.' },
      { icon: '♡', title: 'Focus on saving your squad and civilians', hint: 'Protect the lives within your reach.', fx: { bonds: 10, health: -4, reputation: 4 }, ending: 'guardian', result: 'You get your squad and a group of civilians to safety. You could not save everyone—but the people beside you are alive because you chose them.' },
      { icon: '⌘', title: 'Try one last time to reach Eren', hint: 'Believe there is still a person beneath the cause.', fx: { wits: 8, bonds: 7, resolve: 4, health: -6 }, ending: 'bridge', result: 'You try to reach Eren through the noise of history. Whatever he hears, your choice keeps your own humanity intact.' }
    ]
  }
];

let state = null;
let selectedEvent = null;
const $ = (id) => document.getElementById(id);
const clamp = (n) => Math.max(0, Math.min(100, n));
function save() { if (state) localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
function load() {
  try { const raw = localStorage.getItem(SAVE_KEY); return raw ? JSON.parse(raw) : null; }
  catch { return null; }
}
function beginCreate() { $('welcome-overlay').classList.add('hidden'); $('create-overlay').classList.remove('hidden'); $('name-input').focus(); }
function newLife(name, origin, trait) {
  const base = { health: 78, strength: 21, wits: 24, resolve: 23, bonds: 20, reputation: 8 };
  if (origin === 'Shiganshina') { base.resolve += 5; base.strength += 3; }
  if (origin === 'Trost') { base.bonds += 6; base.health += 3; }
  if (origin === 'Underground') { base.wits += 7; base.strength += 4; base.health -= 4; }
  if (trait === 'Brave') base.resolve += 12;
  if (trait === 'Clever') base.wits += 12;
  if (trait === 'Kind') base.bonds += 12;
  state = { name, origin, trait, stats: base, age: 7, event: 0, path: 'Unassigned', log: [], alive: true, ended: false, ending: null, turns: 0 };
  $('create-overlay').classList.add('hidden');
  save(); render();
}
function renderStats() {
  $('stat-list').innerHTML = Object.entries(statMeta).map(([key, meta]) => {
    const val = clamp(state.stats[key]);
    return `<div class="stat-row"><span class="stat-name">${meta.label}</span><div class="stat-track"><div class="stat-fill" style="width:${val}%;background:${meta.color}"></div></div><span class="stat-value">${val}</span></div>`;
  }).join('');
}
function renderTimeline() {
  const list = $('timeline');
  $('chronicle-count').textContent = String(state.log.length).padStart(2, '0');
  if (!state.log.length) list.innerHTML = '<li class="timeline-empty">Your choices will leave a mark here.</li>';
  else list.innerHTML = state.log.slice().reverse().map(item => `<li><span class="timeline-year">${item.year} · AGE ${item.age}</span><strong class="timeline-event">${escapeHtml(item.title)}</strong><span class="timeline-note">${escapeHtml(item.note)}</span></li>`).join('');
}
function escapeHtml(text) { return String(text).replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch])); }
function currentChapter() { return chapters[state.event]; }
function render() {
  if (!state) return;
  const person = state.name;
  $('character-name').textContent = person;
  $('portrait-initial').textContent = person.trim().charAt(0).toUpperCase() || '?';
  $('character-meta').textContent = `${state.origin} · ${state.trait} nature`;
  $('file-number').textContent = `NO. ${String((person.length * 37 + state.event * 19) % 9000 + 1000)}`;
  $('character-role').textContent = state.path;
  $('age-value').textContent = state.ended ? '†' : state.age;
  $('status-label').textContent = state.ended ? 'LIFE RECORD // COMPLETE' : `LIFE RECORD // ${state.path.toUpperCase()}`;
  $('alive-status').innerHTML = state.ended ? '<i></i> STORY COMPLETE' : '<i></i> ACTIVE SERVICE';
  $('alive-status').parentElement.className = `file-footer ${state.ended ? 'alive' : 'alive'}`;
  $('field-note').textContent = state.ended ? endingMotto() : '“The world is cruel, but it is also very beautiful.”';
  renderStats(); renderTimeline();
  const chapter = currentChapter();
  if (state.ended || !chapter) { renderEnding(); return; }
  $('chapter-kicker').textContent = chapter.chapter;
  $('chapter-title').textContent = chapter.chapter.split(' · ')[0].toLowerCase().replace(/\b\w/g, x => x.toUpperCase());
  $('event-tag').textContent = chapter.tag;
  $('event-title').textContent = chapter.title;
  $('event-description').textContent = chapter.description;
  $('event-date').textContent = `YEAR ${chapter.year}`;
  $('cast-line').textContent = chapter.cast;
  $('art-caption').textContent = chapter.art;
  $('age-value').textContent = chapter.age;
  $('progress-fill').style.width = `${Math.min(100, (state.event / chapters.length) * 100)}%`;
  $('progress-label').textContent = `CHAPTER ${String(state.event + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')}`;
  $('choice-count').textContent = `${chapter.choices.length} CHOICES`;
  $('choices').innerHTML = chapter.choices.map((choice, i) => `<button class="choice-button" data-choice="${i}" type="button"><span class="choice-icon">${choice.icon}</span><span class="choice-text"><strong>${escapeHtml(choice.title)}</strong><small>${escapeHtml(choice.hint)}</small></span><span class="choice-arrow">›</span></button>`).join('');
  $('choices').classList.remove('hidden');
  $('outcome').classList.add('hidden');
  $('story-card').classList.remove('ending-card');
  selectedEvent = chapter;
  if (state.pending) {
    $('choices').classList.add('hidden');
    $('outcome-text').textContent = state.pending.text;
    $('outcome').classList.remove('hidden');
    $('choice-count').textContent = 'CHOICE RECORDED';
  }
}
function pickChoice(index) {
  if (!state || state.ended || state.pending) return;
  const chapter = currentChapter();
  const choice = chapter?.choices[index];
  if (!choice) return;
  Object.entries(choice.fx).forEach(([key, amount]) => { state.stats[key] = clamp((state.stats[key] || 0) + amount); });
  if (choice.path) state.path = choice.path;
  state.age = chapter.age;
  state.turns++;
  state.log.push({ year: chapter.year, age: chapter.age, title: chapter.tag, note: choice.result });
  state.pending = { text: choice.result, ending: choice.ending || null };
  save();
  renderStats(); renderTimeline();
  $('choices').classList.add('hidden');
  $('outcome-text').textContent = choice.result;
  $('outcome').classList.remove('hidden');
  $('choice-count').textContent = 'CHOICE RECORDED';
  document.querySelectorAll('.choice-button').forEach(button => button.disabled = true);
  $('continue-button').focus({ preventScroll: true });
}
function continueStory() {
  if (!state?.pending) return;
  const chosenEnding = state.pending.ending;
  delete state.pending;
  if (chosenEnding) {
    state.ended = true; state.ending = chosenEnding; state.age = 21;
  } else {
    state.event++;
    if (state.event >= chapters.length) { state.ended = true; state.ending = 'survivor'; }
    else state.age = chapters[state.event].age - (state.event === 1 ? 2 : 1);
  }
  save(); render();
  document.querySelector('.story-column')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function endingMotto() {
  if (state.ending === 'alliance') return '“Even if we lose, we have to keep moving forward.”';
  if (state.ending === 'guardian') return '“The people we save are the reason we keep fighting.”';
  if (state.ending === 'bridge') return '“There is still a world worth understanding.”';
  return '“You made it through. Now the next generation gets to choose.”';
}
function renderEnding() {
  $('chapter-kicker').textContent = 'THE END · YOUR LIFE, REMEMBERED';
  $('chapter-title').textContent = 'A life beyond the walls';
  $('progress-fill').style.width = '100%';
  $('progress-label').textContent = 'LIFE RECORD COMPLETE';
  $('event-tag').textContent = state.ending === 'alliance' ? 'THE ALLIANCE' : state.ending === 'guardian' ? 'THE GUARDIAN' : state.ending === 'bridge' ? 'THE LAST BRIDGE' : 'A NEW GENERATION';
  $('event-date').textContent = `YEAR 854 · AGE ${state.age}`;
  $('event-title').textContent = `${state.name}, you changed the story.`;
  $('event-description').textContent = state.ending === 'alliance'
    ? 'You stood with the Alliance and helped stop the Rumbling. The world is wounded, but it has a chance to begin again. Your name joins the long record of people who chose a future beyond fear.'
    : state.ending === 'guardian'
      ? 'You brought the people you could reach through the last battle. History will remember its commanders, but your friends remember the one who did not leave them behind.'
      : state.ending === 'bridge'
        ? 'You tried to reach the person behind the devastation. The world is changed forever, but you refused to let hatred be the only language left.'
        : 'You lived through a history no one should have had to endure. Your choices became part of the story the next generation will inherit.';
  $('cast-line').textContent = `LEGACY · ${state.path.toUpperCase()} · ${state.origin.toUpperCase()}`;
  $('art-caption').textContent = 'A NEW DAY · BEYOND THE WALLS';
  $('age-value').textContent = state.age;
  $('choices').innerHTML = '';
  $('choices').classList.add('hidden');
  $('choice-count').textContent = 'THE FINAL PAGE';
  $('outcome-text').textContent = 'Your story is complete. Begin a new life to see where different choices lead.';
  $('continue-button').innerHTML = 'START A NEW LIFE <span>↗</span>';
  $('outcome').classList.remove('hidden');
  $('continue-button').onclick = restart;
  $('legacy-title').textContent = state.ending === 'alliance' ? 'A future reclaimed' : state.ending === 'guardian' ? 'The steadfast protector' : state.ending === 'bridge' ? 'A hand across the divide' : 'A life remembered';
  $('legacy-copy').textContent = `${state.name} · ${state.log.length} defining choices · ${state.path}`;
  $('story-card').classList.add('ending-card');
  $('story-art').style.background = 'linear-gradient(180deg,#bdc6b8,#ded6be 58%,#7d8976)';
}
function restart() {
  if (state && !state.ended && !window.confirm('Start a new life? Your current story will be replaced.')) return;
  localStorage.removeItem(SAVE_KEY); state = null; $('continue-button').onclick = continueStory;
  $('create-overlay').classList.add('hidden'); $('welcome-overlay').classList.remove('hidden');
  $('name-input').value = '';
}
$('begin-button').addEventListener('click', beginCreate);
$('close-create').addEventListener('click', () => { $('create-overlay').classList.add('hidden'); $('welcome-overlay').classList.remove('hidden'); });
$('create-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim().replace(/\s+/g, ' ');
  if (!name) return;
  newLife(name, form.get('origin') || 'Shiganshina', form.get('trait') || 'Brave');
});
$('choices').addEventListener('click', event => {
  const button = event.target.closest('[data-choice]');
  if (button) pickChoice(Number(button.dataset.choice));
});
$('continue-button').addEventListener('click', continueStory);
$('restart-button').addEventListener('click', restart);
document.querySelectorAll('.origin-option,.trait-option').forEach(label => {
  label.addEventListener('click', () => {
    const group = label.parentElement;
    group.querySelectorAll('label').forEach(item => item.classList.remove('selected'));
    label.classList.add('selected');
  });
});
const saved = load();
if (saved && saved.stats && saved.name) {
  state = saved;
  $('welcome-overlay').classList.add('hidden');
  $('create-overlay').classList.add('hidden');
  render();
} else {
  $('welcome-overlay').classList.remove('hidden');
}
