import {visitors} from './france-travail-cases.js';

function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Keep each visitor's three stories in rotation between shifts.
function nextStory(index) {
  const key = 'ft-guichet-' + index;
  let queue;
  try { queue = JSON.parse(localStorage.getItem(key)); } catch {}
  if (!Array.isArray(queue) || !queue.length || !queue.every(n => [0,1,2].includes(n))) queue = shuffle([0,1,2]);
  const next = queue.pop();
  try { localStorage.setItem(key, JSON.stringify(queue)); } catch {}
  return next;
}

export function franceTravail(c) {
  const root = document.createElement('section');
  root.className = 'ft-game';
  root.innerHTML = `<header class="ft-strip"><b>GUICHET 08</b><span></span></header>
    <div class="ft-room" aria-label="Vue depuis le bureau du conseiller">
      <div class="ft-visitor"></div><div class="ft-counter"></div>
    </div>
    <div class="ft-console"><div class="ft-bubble" aria-live="polite"><strong></strong><p></p></div>
    <div class="ft-actions"></div></div>`;
  c.board.append(root);
  const el = selector => root.querySelector(selector);
  const queue = shuffle(visitors.map((_, i) => i)).slice(0,5);
  let turn = -1, points = 0, calls = 2, streak = 0, matched = 0;
  let person, story, answer, choices, used, clue, routing;
  let actions = [];
  function panel(speaker, message, buttons) {
    el('.ft-bubble strong').textContent = speaker;
    el('.ft-bubble p').textContent = message;
    el('.ft-actions').replaceChildren();
    actions = buttons.map(([label, fn, kind], i) => {
      const b = document.createElement('button');
      b.textContent = label;
      if (kind) b.className = kind;
      b.dataset.action = i;
      el('.ft-actions').append(b);
      return fn;
    });
    el('.ft-console').scrollTop = 0;
    el('.ft-strip span').textContent = (turn < 0 ? 'Prise de poste' : 'Ticket ' + (turn + 1) + '/5') + '  ·  ' + points + ' pts';
  }
  c.listen(root, 'click', e => {
    const button = e.target.closest('button[data-action]');
    if (button && root.contains(button)) actions[Number(button.dataset.action)]?.();
  });
  function next() {
    turn++;
    const index = queue[turn];
    person = visitors[index];
    answer = nextStory(index);
    story = person.briefs[answer];
    choices = shuffle([0,1,2]);
    used = new Set();
    clue = '';
    const sprite = el('.ft-visitor');
    sprite.hidden = false;
    sprite.style.backgroundImage = 'url(ft-visitor-' + index + '.png)';
    sprite.getAnimations().forEach(a => a.cancel());
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      sprite.animate([{opacity:0,translate:'12% 0'},{opacity:1,translate:'0 0'}],{duration:240});
    interview();
  }
  function inspect(type) {
    used.add(type);
    if (type === 'call') calls--;
    clue = story[type === 'call' ? 2 : 1];
    panel(type === 'call' ? '☎ Ancien employeur' : '▤ Extrait du CV', clue, [['Revenir au rendez-vous', interview]]);
  }
  function interview() {
    const buttons = [['Ouvrir les offres  ›', offers, 'ft-primary']];
    if (!used.has('cv')) buttons.push(['▤  Lire le CV', () => inspect('cv')]);
    if (calls && !used.has('call')) buttons.push(['☎  Appeler (' + calls + ')', () => inspect('call')]);
    panel(person.name + ' · ' + person.role, story[0], buttons);
  }
  function offers() {
    panel('Bourse aux emplois', clue || 'Trois postes vacants. Où envoyez-vous ' + person.name + ' ?', [
      ...choices.map(n => [person.jobs[n], () => decide(n)]), ['‹  Retour au bureau', interview, 'ft-link']
    ]);
  }
  function decide(n) {
    const success = n === answer;
    streak = success ? streak + 1 : 0;
    const gain = success ? 100 + (used.size ? 0 : 25) + (streak - 1) * 10 : 0;
    if (success) matched++;
    points += gain;
    c.score(points, false);
    c.tone(success);
    const text = success ? person.reactions[n] : '« ' + person.jobs[n] + ' ? Je venais pour le poste de ' + person.jobs[answer].toLowerCase() + '… »';
    const done = turn === queue.length - 1;
    panel((success ? 'PLACEMENT VALIDÉ  +' + gain : 'DOSSIER RETOURNÉ') + ' · ' + person.name, text,
      [[done ? 'Fermer le guichet' : turn === 1 ? '☎  Décrocher le standard' : turn === 3 ? '▤  Vider la bannette' : 'Appeler le ticket suivant  ›',
        done ? finish : turn === 1 ? phone : turn === 3 ? stamp : next, 'ft-primary']]);
  }
  function incidentResult(ok, text) {
    if (ok) points += 40;
    c.score(points, false);
    c.tone(ok);
    panel(ok ? 'SERVICE RENDU  +40' : 'NOTE DE SERVICE', text, [['Appeler le ticket suivant  ›', next, 'ft-primary']]);
  }
  function phone() {
    el('.ft-visitor').hidden = true;
    const services = shuffle(['Solde des congés', 'Maintenance', 'Objets trouvés']);
    const requests = {'Solde des congés':'Mon jour de RTT a lui-même posé un RTT. Je parle à qui ?',Maintenance:'Le distributeur rend la monnaie en rondelles de carotte. Envoyez quelqu’un.', 'Objets trouvés':'Quelqu’un a laissé une jambe de mannequin dans la salle d’attente. Elle a pris un ticket.'};
    const lines = shuffle([12,24,36]);
    routing = Math.floor(Math.random()*services.length);
    panel('☎ Standard · appel entrant', requests[services[routing]], [['Consulter l’annuaire', () => {
      panel('Annuaire du standard', services.map((s,i) => s + ' → ' + lines[i]).join('   /   '), [['Composer le poste', () => {
        panel('Transfert d’appel', requests[services[routing]], lines.map((line,i) => ['Poste ' + line, () => incidentResult(i === routing, i === routing ? 'Transfert réussi. Votre correspondant est premier dans une file de un.' : 'Le standard vous a retransféré votre propre appel. Belle boucle.')]));
      }]]);
    }]]);
  }
  function stamp() {
    el('.ft-visitor').hidden = true;
    const slips = [
      ['Un dossier complet arrive en deux exemplaires. « Un original suffit », précise la note.', 'Doublon', 'Le deuxième exemplaire peut enfin partir à la retraite.'],
      ['Le formulaire de présence porte une signature à l’encre invisible. La note exige une trace lisible.', 'À compléter', 'Le stylo invisible vient de recevoir un avertissement oral.'],
      ['Toutes les cases sont cochées, même « Je confirme avoir vu cette case ». Un seul exemplaire.', 'Validé', 'Le dossier est complet. Le service informatique enquête sur cette anomalie.']
    ];
    const [memo, target, reply] = shuffle(slips)[0];
    panel('Bannette urgente · choisir un tampon', memo, shuffle(['Doublon','À compléter','Validé']).map(label => [label, () => incidentResult(label === target, label === target ? reply : 'Le service qualité a ajouté un formulaire pour annuler votre tampon.')]));
  }
  function finish() {
    const rank = matched === 5 ? 'Légende du guichet' : matched >= 3 ? 'Titulaire du tampon' : 'Stagiaire du mois';
    c.finish(matched >= 3, points, rank + ' ! ' + matched + '/5 placements réussis · ' + points + ' points.');
  }
  el('.ft-visitor').hidden = true;
  panel('Note de la cheffe', 'Cinq tickets à traiter avant la fermeture. Trouvez un poste à chacun. Vous avez leurs CV et deux coups de fil. Placer sans indice rapporte 25 points de plus.',
    [['Ouvrir le guichet  ›', next, 'ft-primary']]);
  return {destroy: () => root.remove()};
}
