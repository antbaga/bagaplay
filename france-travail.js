import {cast, cases, officeRules, interruptions} from './france-travail-cases.js';
import {deskAudio} from './france-travail-audio.js';

const SHIFT_SIZE = 5;
const METER_LABELS = {people:'Entraide', agency:'Stats', chaos:'Chaos'};

function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function read(key) {
  try { return JSON.parse(localStorage.getItem('ft-v2-' + key)); } catch { return null; }
}

function save(key, value) {
  try { localStorage.setItem('ft-v2-' + key, JSON.stringify(value)); } catch {}
}

export function franceTravail(c) {
  const root = document.createElement('section');
  root.className = 'ft-game ft-rework';
  root.innerHTML = `<header class="ft-strip">
      <b>GUICHET 08</b><span></span><button class="ft-sound" type="button" aria-label="Ambiance sonore" aria-pressed="false">🔇</button>
    </header>
    <div class="ft-meters"></div>
    <div class="ft-room" aria-label="Vue depuis le bureau du conseiller">
      <div class="ft-visitor" hidden></div><div class="ft-counter"></div>
      <div class="ft-ticket"></div><div class="ft-paper">VISÉ</div>
      <div class="ft-props" hidden>
        <button type="button" data-prop="fax">▤ Fax</button>
        <button type="button" data-prop="phone">☎ Standard</button>
        <button type="button" data-prop="coffee">☕ Café</button>
      </div>
    </div>
    <div class="ft-console">
      <div class="ft-bubble" aria-live="polite"><strong></strong><p></p></div>
      <div class="ft-actions"></div>
    </div>`;
  c.board.append(root);
  const el = selector => root.querySelector(selector);
  const allIds = cases.map((_, i) => i);
  let deck = read('deck');
  if (!Array.isArray(deck) || deck.some(n => !allIds.includes(n))) deck = [];
  if (deck.length < SHIFT_SIZE) deck.push(...shuffle(allIds.filter(n => !deck.includes(n))));
  const rule = shuffle(officeRules)[0];
  const incident = shuffle(interruptions)[0];
  const meters = {people:0, agency:0, chaos:0};
  const sound = deskAudio(c, rule[2]);
  let audioOverride = read('sound');
  let turn = 0, points = 0, started = false, faxUsed = false, coffeeUsed = false, phoneUsed = false;
  let appointment, previousVisitor, actions = [], pendingCallback;
  const gain = type => audioOverride === null ? c.volume(type) : audioOverride ? .7 : 0;
  const fx = name => sound.effect(name, gain('sfx'));
  const signed = n => n > 0 ? '+' + n : String(n);
  function showSound() {
    const enabled = !!(gain('music') || gain('sfx'));
    el('.ft-sound').textContent = enabled ? '🔊' : '🔇';
    el('.ft-sound').setAttribute('aria-pressed', enabled);
  }
  function animate(selector, frames, options) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = el(selector);
    target.getAnimations().forEach(a => a.cancel());
    target.animate(frames, options);
  }
  function panel(speaker, message, buttons, props = false) {
    el('.ft-bubble strong').textContent = speaker;
    el('.ft-bubble p').textContent = message;
    el('.ft-actions').replaceChildren();
    actions = buttons.map(([label, fn, kind], i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      if (kind) button.className = kind;
      button.dataset.action = i;
      el('.ft-actions').append(button);
      return fn;
    });
    el('.ft-console').scrollTop = 0;
    el('.ft-props').hidden = !props;
    el('[data-prop="fax"]').disabled = faxUsed;
    el('[data-prop="coffee"]').disabled = coffeeUsed;
    el('[data-prop="phone"]').disabled = phoneUsed;
    el('.ft-room').classList.toggle('ft-chaotic', meters.chaos >= 8);
    el('.ft-strip span').textContent = turn ? 'Ticket ' + turn + '/' + SHIFT_SIZE : 'Prise de poste';
    el('.ft-meters').textContent = Object.entries(meters).map(([k,v]) => METER_LABELS[k] + ' ' + signed(v)).join('  ·  ');
    animate('.ft-bubble', [{opacity:.65,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:135});
  }
  function apply(people, agency, chaos) {
    meters.people += people;
    meters.agency += agency;
    meters.chaos += chaos;
    points += Math.max(0, people, agency, chaos) * 25;
    c.score(points, false);
  }
  function next() {
    turn++;
    const alternative = deck.findIndex(id => cases[id][0] !== previousVisitor);
    const [visitor, line, choices] = cases[deck.splice(Math.max(0, alternative), 1)[0]];
    previousVisitor = visitor;
    save('deck', deck);
    appointment = {name:cast[visitor], line, choices:shuffle(choices)};
    const sprite = el('.ft-visitor');
    sprite.style.backgroundImage = 'url(ft-visitor-' + visitor + '.png)';
    sprite.hidden = false;
    el('.ft-ticket').textContent = String(7 + turn).padStart(2, '0');
    animate('.ft-visitor', [{opacity:0,translate:'32% 5%'},{opacity:1,translate:'-3% 0',offset:.8},{opacity:1,translate:'0 0'}],{duration:300,easing:'ease-out'});
    fx('door');
    interview();
  }
  function interview() {
    panel(appointment.name, appointment.line, appointment.choices.map(choice => [choice[0], () => decide(choice)]), true);
  }
  function decide([label, reaction, people, agency, chaos]) {
    apply(people, agency, chaos);
    fx('stamp');
    const stamp = el('.ft-paper');
    stamp.textContent = chaos ? 'HORS PROCÉDURE' : agency > 0 ? 'ARCHIVÉ' : 'ACCORDÉ';
    animate('.ft-paper', [{opacity:0,scale:2},{opacity:1,scale:1,offset:.21},{opacity:1,scale:1,offset:.65},{opacity:0,scale:1}],{duration:830});
    animate('.ft-visitor', [{translate:'0 0'},{translate:chaos ? '5% -5%' : '0 -2%'},{translate:'0 0'}],{duration:240});
    if (chaos >= 2 && !pendingCallback) pendingCallback = {label, after: turn + 1};
    const continuation = turn === SHIFT_SIZE ? finish : next;
    const callbackDue = pendingCallback && pendingCallback.after <= turn;
    const ringDue = turn === 3 && !phoneUsed;
    panel(appointment.name, reaction, [[callbackDue ? 'Lire le message de la cheffe' : ringDue ? 'Décrocher le standard' : turn === SHIFT_SIZE ? 'Fermer le guichet' : 'Appeler le ticket suivant',
      callbackDue ? () => callback(ringDue ? () => phone(next) : continuation) : ringDue ? () => phone(next) : continuation, 'ft-primary']]);
    if (ringDue && !callbackDue) fx('ring');
  }
  function callback(continuation) {
    const {label} = pendingCallback;
    pendingCallback = null;
    const replies = [
      ['Assumer par écrit', 'Merci. Votre mail a été transféré à « Tout le monde sauf vous ».',0,-1,1],
      ['Mettre la cheffe en copie', 'Ah. Visiblement, c’était moi à l’origine du projet. Beau travail, donc.',0,1,0]
    ];
    fx('fax');
    panel('Message de la cheffe', 'Je retrouve « ' + label + ' » dans le journal d’activité. Qui a autorisé ça ? Répondez avant que le siège demande à qui je l’ai demandé.', replies.map(([text, answer, p, a, x]) => [text, () => {
      apply(p,a,x);
      panel('Message de la cheffe',answer,[['Continuer',continuation,'ft-primary']]);
    }]));
  }
  function phone(continuation) {
    phoneUsed = true;
    fx('ring');
    const [speaker, line, choices] = incident;
    panel(speaker, line, shuffle(choices).map(([label, reply, p, a, x]) => [label, () => {
      apply(p,a,x);
      fx('talk');
      panel(speaker, reply, [['Raccrocher', continuation, 'ft-primary']]);
    }]));
  }
  function fax() {
    faxUsed = true;
    fx('fax');
    panel('Fax de la direction', 'La consigne du jour a été envoyée en 47 exemplaires. « ' + rule[1] + ' »', [
      ['Déchirer les 46 copies', () => { apply(0,0,1); interview(); }],
      ['Classer le tout sous « urgent »', () => { apply(0,1,0); interview(); }]
    ]);
  }
  function coffee() {
    coffeeUsed = true;
    fx('coffee');
    animate('.ft-room', [{filter:'none'},{filter:'sepia(.75) brightness(1.2)'},{filter:'none'}],{duration:470});
    panel('Distributeur', 'Café tiède. Gobelet déjà signé. Tu trouves une pièce au fond : le distributeur verse enfin une prime.',
      [['Mettre la pièce dans la caisse', () => { apply(0,1,0); interview(); }],
       ['L’offrir à la salle d’attente', () => { apply(1,0,0); interview(); }]]);
  }
  function finish() {
    const hit = meters[rule[2]] >= rule[3];
    if (hit) points += 100;
    fx('end');
    const ending = meters.chaos >= 8 ? 'La direction condamne le bâtiment et promeut le parking.'
      : meters.people >= 6 ? 'Des gens te remercient. La direction ouvre une enquête pour comprendre pourquoi.'
      : meters.agency >= 5 ? 'Tu es promue responsable des chiffres. On te retire l’accès aux chiffres.'
      : 'Demain, le même bureau. Quelqu’un a laissé une fiche de poste sous ta chaise.';
    c.finish(hit, points, ending + '\n' + (hit ? 'Objectif du jour atteint (+100).' : 'Objectif du jour raté.') + ' ' + points + ' pts.');
  }
  c.listen(root, 'click', e => {
    const button = e.target.closest('button');
    if (!button || !root.contains(button)) return;
    if (button === el('.ft-sound')) {
      audioOverride = !(gain('music') || gain('sfx'));
      save('sound',audioOverride);
      sound.stop();
      showSound();
      fx('talk');
      return;
    }
    if (button.dataset.action !== undefined) {
      fx('talk');
      actions[Number(button.dataset.action)]?.();
    }
    if (button.dataset.prop === 'fax' && !faxUsed) fax();
    if (button.dataset.prop === 'coffee' && !coffeeUsed) coffee();
    if (button.dataset.prop === 'phone' && !phoneUsed) phone(interview);
  });
  showSound();
  panel(rule[0], rule[1] + ' Cinq rendez-vous. Tu peux aussi toucher les objets du bureau.', [
    ['Ouvrir le guichet', () => { started = true; next(); },'ft-primary']
  ]);
  return {
    update: dt => { if (started) sound.tick(dt, meters.chaos, gain('music')); },
    pause: () => sound.stop(),
    destroy: () => { sound.stop(); root.remove(); }
  };
}
