const POL_PARTIES = [
  {
    id: 'zukunftsnetz',
    name: 'Zukunftsnetz',
    icon: '🌱',
    leader: 'Mara Sonnenfeld',
    description: 'Sozialer Ausgleich, Klimaschutz und ein starkes Europa',
    profile: { wirtschaft: -1, klima: 2, wohnen: 1, europa: 2 }
  },
  {
    id: 'mitteforum',
    name: 'Mitteforum',
    icon: '⚖️',
    leader: 'Jonas Feldmann',
    description: 'Pragmatische Lösungen, stabile Mitte und Zusammenarbeit',
    profile: { wirtschaft: 0, klima: 0, wohnen: 1, europa: 1 }
  },
  {
    id: 'freiheitsliste',
    name: 'Freiheitsliste',
    icon: '🗝️',
    leader: 'Livia Morgen',
    description: 'Eigenverantwortung, Unternehmertum und offene Märkte',
    profile: { wirtschaft: 2, klima: 0, wohnen: 0, europa: 2 }
  },
  {
    id: 'heimatbund',
    name: 'Heimatbund',
    icon: '🏡',
    leader: 'Tobias Eichen',
    description: 'Regionen stärken, Tradition bewahren und Wandel begrenzen',
    profile: { wirtschaft: 1, klima: -1, wohnen: -1, europa: -1 }
  }
];

const POL_TOPICS = [
  { id: 'wirtschaft', name: 'Arbeit & Wirtschaft' },
  { id: 'klima', name: 'Klima & Mobilität' },
  { id: 'wohnen', name: 'Wohnen & Zusammenhalt' },
  { id: 'europa', name: 'Europäische Zusammenarbeit' }
];

const POL_VOTERS = [
  { id: 'familien', name: 'Familien', weight: 20, preferences: { wirtschaft: 0, klima: 0, wohnen: 2, europa: 0 } },
  { id: 'junge', name: 'Junge Erwachsene', weight: 16, preferences: { wirtschaft: 0, klima: 2, wohnen: 1, europa: 1 } },
  { id: 'beschaeftigte', name: 'Beschäftigte', weight: 22, preferences: { wirtschaft: 1, klima: 0, wohnen: 0, europa: 0 } },
  { id: 'regionen', name: 'Ländliche Regionen', weight: 14, preferences: { wirtschaft: 1, klima: -1, wohnen: -1, europa: 0 } },
  { id: 'soziales', name: 'Sozial Engagierte', weight: 16, preferences: { wirtschaft: -2, klima: 0, wohnen: 1, europa: 0 } },
  { id: 'europa', name: 'Europa-Engagierte', weight: 12, preferences: { wirtschaft: -1, klima: 1, wohnen: 0, europa: 2 } }
];

const POL_TACTICS = [
  { id: 'gespraeche', name: 'Bürgergespräche', cost: 0, trust: 2.5, impact: 1.8, help: 'Kostenlos, stärkt den direkten Austausch.' },
  { id: 'rathaus', name: 'Offene Bürgerversammlung', cost: 120, trust: 3.5, impact: 2.5, help: 'Eine Versammlung mit Fragen aus der Bevölkerung.' },
  { id: 'debatte', name: 'Öffentliche Debatte', cost: 300, trust: 4, impact: 2, help: 'Eine gut vorbereitete Debatte erreicht viele Gruppen.' }
];

const POL_STAGES = {
  council: { name: 'Stadtrat', threshold: 38, next: null, voter: 'Stadt' },
  state: { name: 'Landtag', threshold: 40, next: 'federal', voter: 'Bundesland' },
  federal: { name: 'Bundestag', threshold: 42, next: 'complete', voter: 'Deutschland' },
  eu: { name: 'Europaparlament', threshold: 41, next: 'complete', voter: 'Europäische Union' }
};

const POL_OFFICES = [
  { id: 'ministerpraesident', name: 'Ministerpräsident:in', seat: 'state', wage: 12, bonus: 1200, icon: '🏛️' },
  { id: 'landesminister', name: 'Landesminister:in', seat: 'state', wage: 8, bonus: 800, icon: '📋' },
  { id: 'bundesminister', name: 'Bundesminister:in', seat: 'federal', wage: 24, bonus: 2500, icon: '🇩🇪' },
  { id: 'bundestagspraesident', name: 'Bundestagspräsident:in', seat: 'federal', wage: 18, bonus: 1800, icon: '🔔' },
  { id: 'kanzler', name: 'Bundeskanzler:in', seat: 'federal', wage: 40, bonus: 5000, icon: '⭐' },
  { id: 'europaparlamentspraesident', name: 'Präsident:in des Europaparlaments', seat: 'eu', wage: 20, bonus: 2200, icon: '🇪🇺' },
  { id: 'kommissionspraesident', name: 'Präsident:in der Kommission', seat: 'eu', wage: 38, bonus: 4500, icon: '🌐' }
];

const polDefault = () => ({
  party: null,
  route: null,
  stage: 'council',
  won: [],
  offices: [],
  actions: 0,
  trust: 0,
  topicImpact: {},
  groupImpact: {},
  selectedTopic: 'wohnen',
  selectedGroup: 'all',
  tactic: 'gespraeche',
  coalition: 0,
  coalitionTalks: 0,
  summits: 0,
  history: []
});

const polSaved = s.politics && typeof s.politics === 'object' ? s.politics : {};
s.politics = { ...polDefault(), ...polSaved };
s.politics.won = Array.isArray(s.politics.won) ? s.politics.won : [];
s.politics.offices = Array.isArray(s.politics.offices) ? s.politics.offices : [];
s.politics.history = Array.isArray(s.politics.history) ? s.politics.history : [];
s.politics.topicImpact = s.politics.topicImpact && typeof s.politics.topicImpact === 'object' ? s.politics.topicImpact : {};
s.politics.groupImpact = s.politics.groupImpact && typeof s.politics.groupImpact === 'object' ? s.politics.groupImpact : {};

const polStage = () => POL_STAGES[s.politics.stage];
const polParty = () => POL_PARTIES.find(p => p.id === s.politics.party);
const polHasSeat = id => s.politics.won.includes(id);
const polHasOffice = id => s.politics.offices.includes(id);
const polGroupName = id => POL_VOTERS.find(g => g.id === id)?.name || 'Alle Wählergruppen';
const polClamp = (value, min, max) => Math.max(min, Math.min(max, value));

function polGroupSupport(group, party) {
  const alignment = POL_TOPICS.reduce((sum, topic) => {
    const gap = Math.abs(group.preferences[topic.id] - party.profile[topic.id]);
    return sum + 1 - gap / 4;
  }, 0) / POL_TOPICS.length;
  const focusedTopic = s.politics.topicImpact;
  const topicLift = POL_TOPICS.reduce((sum, topic) => {
    const relevance = 1 - Math.abs(group.preferences[topic.id] - party.profile[topic.id]) / 5;
    return sum + (focusedTopic[topic.id] || 0) * relevance;
  }, 0);
  const groupLift = s.politics.groupImpact[group.id] || 0;
  return polClamp(31 + alignment * 19 + Math.min(8, topicLift * 0.7) + Math.min(7, groupLift) + Math.min(7, s.politics.trust * 0.3), 15, 82);
}

function polVoterAI() {
  const party = polParty();
  if (!party) return { total: 0, groups: [] };
  const groups = POL_VOTERS.map(group => ({
    ...group,
    support: polGroupSupport(group, party)
  }));
  const total = groups.reduce((sum, group) => sum + group.support * group.weight, 0) /
    groups.reduce((sum, group) => sum + group.weight, 0);
  return { total, groups };
}

function polHistory(text) {
  s.politics.history.unshift(text);
  if (s.politics.history.length > 8) s.politics.history.length = 8;
}

function polRender() {
  save();
  if (tab === 2) rJc();
}

function polChooseParty(id) {
  if (s.politics.won.length) return;
  if (!POL_PARTIES.some(p => p.id === id)) return;
  s.politics.party = id;
  polHistory('Partei gegründet: ' + polParty().name);
  polRender();
}

function polChooseRoute(route) {
  if (!polHasSeat('council') || s.politics.route) return;
  if (route !== 'germany' && route !== 'europe') return;
  s.politics.route = route;
  s.politics.stage = route === 'germany' ? 'state' : 'eu';
  polHistory(route === 'germany' ? 'Kandidatur für den Landtag angekündigt' : 'Kandidatur für das Europaparlament angekündigt');
  polRender();
}

function polSetTopic(value) {
  if (POL_TOPICS.some(topic => topic.id === value)) s.politics.selectedTopic = value;
}

function polSetGroup(value) {
  if (value === 'all' || POL_VOTERS.some(group => group.id === value)) s.politics.selectedGroup = value;
}

function polSetTactic(value) {
  if (POL_TACTICS.some(tactic => tactic.id === value)) s.politics.tactic = value;
}

function polCampaign() {
  const stage = polStage();
  const party = polParty();
  const tactic = POL_TACTICS.find(item => item.id === s.politics.tactic);
  if (!stage || !party || !tactic || s.politics.actions >= 3) return;
  if (s.m < tactic.cost) return toast('Für diese Aktion fehlt Wahlkampfbudget. Bürgergespräche sind kostenlos.');
  s.m -= tactic.cost;
  s.sp += tactic.cost;
  s.politics.trust = Math.min(30, s.politics.trust + tactic.trust);
  s.politics.topicImpact[s.politics.selectedTopic] =
    (s.politics.topicImpact[s.politics.selectedTopic] || 0) + tactic.impact;
  if (s.politics.selectedGroup !== 'all') {
    s.politics.groupImpact[s.politics.selectedGroup] =
      (s.politics.groupImpact[s.politics.selectedGroup] || 0) + tactic.impact;
  }
  s.politics.actions++;
  const focus = POL_TOPICS.find(item => item.id === s.politics.selectedTopic)?.name || 'Themen';
  const group = s.politics.selectedGroup === 'all' ? 'alle Wählergruppen' : polGroupName(s.politics.selectedGroup);
  polHistory(tactic.name + ': ' + focus + ' · ' + group);
  toast('🗳️ Wahlkampf: ' + focus + ' · ' + s.politics.actions + '/3 Aktionen');
  polRender();
}

function polElection() {
  const stage = polStage();
  if (!stage || s.politics.actions < 3) return;
  const result = polClamp(polVoterAI().total + (Math.random() * 8 - 4), 10, 85);
  const won = result >= stage.threshold;
  const resultText = Math.round(result) + '% der Stimmen';
  if (won) {
    const seat = s.politics.stage;
    s.politics.won.push(seat);
    s.politics.coalition = Math.round(result * 0.55);
    s.politics.coalitionTalks = 0;
    s.politics.trust = Math.min(30, s.politics.trust + 2);
    s.politics.actions = 0;
    const seatName = stage.name;
    const income = seat === 'council' ? 2 : seat === 'state' ? 8 : seat === 'federal' ? 22 : 18;
    s.pb += income;
    const bonus = seat === 'council' ? 250 : seat === 'state' ? 1000 : seat === 'federal' ? 2500 : 2000;
    add(bonus);
    gx(seat === 'council' ? 100 : 250);
    polHistory('Gewählt: ' + seatName + ' (' + resultText + ')');
    s.politics.stage = stage.next || 'route';
    const nextText = seat === 'council'
      ? 'Du sitzt im Stadtrat. Wähle nun den Weg in den Landtag oder ins Europaparlament.'
      : seat === 'state'
        ? 'Du ziehst in den Landtag ein. Als Nächstes steht die Bundestagswahl an.'
        : seat === 'federal'
          ? 'Du bist Mitglied des Bundestags. Jetzt kannst du Mehrheiten für Spitzenämter bilden.'
          : 'Du bist Mitglied des Europaparlaments. Jetzt kannst du für Präsidium oder Kommissionsspitze antreten.';
    log('Politische Wahl gewonnen: ' + seatName);
    save();
    modal(`<h2>🎉 Wahlsieg!</h2><p>Deine Partei erhält <b>${resultText}</b> und zieht in den ${seatName} ein.</p><p>${nextText}</p><p>💶 Wahlbonus: ${f(bonus)} · ⏱️ Politisches Einkommen: +${f(income)}/s</p>`);
  } else {
    s.politics.actions = 0;
    s.politics.trust = Math.min(30, s.politics.trust + 1);
    polHistory('Wahl verloren: ' + stage.name + ' (' + resultText + ')');
    log('Politische Wahl verloren: ' + stage.name);
    save();
    modal(`<h2>🗳️ Knapp daneben</h2><p>Deine Partei erreicht <b>${resultText}</b>; für den Einzug waren ${stage.threshold}% nötig.</p><p>Die Wähler-KI hat deine Kampagne ausgewertet. Passe Thema oder Wählergruppe an und versuche es erneut.</p>`);
  }
  if (tab === 2) rJc();
}

function polNegotiate() {
  if (s.politics.coalitionTalks >= 3) return toast('Die Koalitionsgespräche sind ausgeschöpft.');
  s.politics.coalitionTalks++;
  s.politics.coalition = Math.min(60, s.politics.coalition + 8);
  s.politics.trust = Math.min(30, s.politics.trust + 0.5);
  polHistory('Koalitionsgespräch: Unterstützung jetzt ' + s.politics.coalition + '%');
  toast('🤝 Mehrheiten sondiert: ' + s.politics.coalition + '%');
  polRender();
}

function polAvailableOffices() {
  if (polHasSeat('federal')) return POL_OFFICES.filter(office => office.seat === 'federal');
  if (polHasSeat('state')) return POL_OFFICES.filter(office => office.seat === 'state');
  if (polHasSeat('eu')) return POL_OFFICES.filter(office => office.seat === 'eu');
  return [];
}

function polTakeOffice(id) {
  const office = polAvailableOffices().find(item => item.id === id);
  if (!office || polHasOffice(id)) return;
  if (s.politics.coalition < 50) return toast('Du brauchst mindestens 50% Unterstützung im Parlament. Bilde zuerst eine Mehrheit.');
  s.politics.offices.push(id);
  s.pb += office.wage;
  add(office.bonus);
  gx(500);
  polHistory('Amt übernommen: ' + office.name);
  log('Politisches Amt: ' + office.name);
  modal(`<h2>${office.icon} Neues Amt!</h2><p>Du wurdest <b>${office.name}</b>.</p><p>💶 Einstellungsbonus: ${f(office.bonus)} · ⏱️ Zusätzliches Einkommen: +${f(office.wage)}/s</p>`);
  polRender();
}

function polEuropeanCouncil() {
  if (!polHasOffice('kanzler') || s.politics.summits >= 1) return;
  const support = polClamp(Math.round(32 + s.politics.coalition * 0.28 + s.politics.trust * 0.35 + Math.random() * 24), 20, 90);
  s.politics.summits++;
  const agreement = support >= 55;
  s.politics.trust = Math.min(30, s.politics.trust + (agreement ? 2 : 0.5));
  polHistory('Europäischer Rat: ' + (agreement ? 'gemeinsame Erklärung beschlossen' : 'keine Einigung erzielt'));
  if (agreement) add(5000);
  save();
  modal(`<h2>🇪🇺 Sitzung des Europäischen Rates</h2><p>Als Bundeskanzler:in vertrittst du Deutschland bei den Staats- und Regierungschefs. Die Ratspräsidentschaft leitet die Sitzung.</p><p>${agreement ? '✅ Eine gemeinsame Erklärung wird beschlossen.' : '🗣️ Die Gespräche bleiben schwierig; eine Einigung kommt noch nicht zustande.'}</p><p>Zustimmung der Mitgliedstaaten: <b>${support}%</b>${agreement ? ' · Kooperationsbonus: ' + f(5000) : ''}</p>`);
  if (tab === 2) rJc();
}

function polOfficePanel(offices, majority) {
  let html = `<h3 style="margin-top:14px">Parlamentarische Mehrheiten</h3><p>Koalitionsunterstützung: <b>${s.politics.coalition}%</b> ${majority ? '✅ Mehrheit erreicht' : '· benötigt werden 50%'}</p>`;
  if (s.politics.coalitionTalks < 3 && !majority) html += `<button class="btn" onclick="polNegotiate()">🤝 Koalitionsgespräche führen (${s.politics.coalitionTalks}/3)</button>`;
  html += `<div class="grid" style="margin-top:10px">${offices.map(office => `<div class="st">${office.icon} ${office.name}<br><span class="m">${polHasOffice(office.id) ? '✅ Amt übernommen' : majority ? 'Mehrheit vorhanden' : '🔒 Parlamentsmehrheit nötig'}</span><button class="btn" style="width:100%;margin-top:8px" ${polHasOffice(office.id) || !majority ? 'disabled' : ''} onclick="polTakeOffice('${office.id}')">${polHasOffice(office.id) ? 'Im Amt' : 'Mehrheit gewinnen'}</button></div>`).join('')}</div>`;
  if (polHasOffice('kanzler')) html += `<div class="card"><h3>🇪🇺 Europäischer Rat</h3><p>Als Bundeskanzler:in vertrittst du Deutschland bei der Suche nach einer gemeinsamen Linie der Mitgliedstaaten.</p><button class="btn" ${s.politics.summits >= 1 ? 'disabled' : ''} onclick="polEuropeanCouncil()">${s.politics.summits >= 1 ? '✅ Sitzung besucht' : 'An einer Sitzung des Europäischen Rates teilnehmen'}</button></div>`;
  return html;
}

function polElectionPanel() {
  const party = polParty();
  const stage = polStage();
  if (!party) {
    return `<div class="card"><h3>🗳️ Politische Karriere</h3><p>Gründe eine fiktive Partei und starte deinen Wahlkampf für den Stadtrat.</p><div class="grid">${POL_PARTIES.map(item => `<button class="btn" style="min-height:110px" onclick="polChooseParty('${item.id}')">${item.icon} ${item.name}<br><small>Spitzenkandidat:in ${item.leader}<br>${item.description}</small></button>`).join('')}</div><p class="m">Parteien und Politiker:innen sind erfunden und an politische Strömungen angelehnt, aber keine Abbilder realer Personen.</p></div>`;
  }

  const ai = polVoterAI();
  const campaign = stage && s.politics.stage !== 'route' && s.politics.stage !== 'complete';
  const routeChoice = s.politics.stage === 'route';
  const majority = s.politics.coalition >= 50;
  const offices = polAvailableOffices();
  const routeText = s.politics.route === 'germany' ? 'Deutschland' : s.politics.route === 'europe' ? 'Europäische Union' : 'Weg noch offen';
  let html = `<div class="card"><h3>🗳️ Politische Karriere</h3><p><b>${party.icon} ${party.name}</b> · Spitzenkandidat:in ${party.leader} · Laufbahn: ${routeText}</p><p class="m">${party.description}</p>`;
  html += `<div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="st" style="min-width:0;overflow-wrap:anywhere">Aktueller Rang<b>${polHasOffice('kanzler') ? 'Bundeskanzler:in' : polHasOffice('kommissionspraesident') ? 'Kommissionspräsident:in' : polHasSeat('federal') ? 'Bundestag' : polHasSeat('eu') ? 'Europaparlament' : polHasSeat('state') ? 'Landtag' : polHasSeat('council') ? 'Stadtrat' : 'Kandidat:in'}</b></div><div class="st" style="min-width:0;overflow-wrap:anywhere">Wählerzustimmung<b>${Math.round(ai.total)}%</b></div></div>`;

  if (campaign) {
    html += `<h3 style="margin-top:14px">Wahlkampf: ${stage.name}</h3><p class="m">Die lokale Wähler-KI wertet Themen, Parteiprofil und bisherige Gespräche aus. Noch ${3 - s.politics.actions} von 3 Aktionen.</p>`;
    html += `<label class="m" for="polTopic">Wahlkampfthema</label><select id="polTopic" onchange="polSetTopic(this.value)" style="width:100%;margin:5px 0 10px;padding:10px;border-radius:10px">${POL_TOPICS.map(topic => `<option value="${topic.id}" ${s.politics.selectedTopic === topic.id ? 'selected' : ''}>${topic.name}</option>`).join('')}</select>`;
    html += `<label class="m" for="polGroup">Gesprächsfokus</label><select id="polGroup" onchange="polSetGroup(this.value)" style="width:100%;margin:5px 0 10px;padding:10px;border-radius:10px"><option value="all" ${s.politics.selectedGroup === 'all' ? 'selected' : ''}>Alle Wählergruppen</option>${POL_VOTERS.map(group => `<option value="${group.id}" ${s.politics.selectedGroup === group.id ? 'selected' : ''}>${group.name}</option>`).join('')}</select>`;
    html += `<div class="grid">${POL_TACTICS.map(tactic => `<button class="btn" style="min-height:78px" ${s.politics.actions >= 3 || s.m < tactic.cost ? 'disabled' : ''} onclick="polSetTactic('${tactic.id}');polCampaign()">${tactic.name}<br><small>${tactic.cost ? f(tactic.cost) : 'kostenlos'} · ${tactic.help}</small></button>`).join('')}</div>`;
    html += `<div class="bar" style="margin-top:12px"><i style="width:${s.politics.actions / 3 * 100}%"></i></div>`;
    if (s.politics.actions >= 3) html += `<button class="btn" style="width:100%;margin-top:10px" onclick="polElection()">🗳️ Wahlergebnis ermitteln</button>`;
    if (offices.length) html += polOfficePanel(offices, majority);
  } else if (routeChoice) {
    html += `<h3 style="margin-top:14px">Wähle deinen politischen Weg</h3><p>Im Stadtrat hast du ein Mandat gewonnen. Für den nächsten Wahlkampf entscheidest du dich zwischen Landes- und Europapolitik.</p><div class="grid"><button class="btn" onclick="polChooseRoute('germany')">🇩🇪 Landtag → Bundestag</button><button class="btn" onclick="polChooseRoute('europe')">🇪🇺 Europaparlament</button></div>`;
  } else if (offices.length) {
    html += polOfficePanel(offices, majority);
  } else {
    html += `<p>Deine politische Laufbahn ist vorerst abgeschlossen. Du kannst weiterhin auf deine Ämter und Wahlergebnisse zurückblicken.</p>`;
  }

  html += `<h3 style="margin-top:14px">Wähler-KI · ${stage?.voter || 'Parlament'}</h3><div class="grid">${ai.groups.map(group => `<div class="st">${group.name}<b>${Math.round(group.support)}%</b><span class="m">${group.weight}% Gewichtung</span></div>`).join('')}</div>`;
  if (s.politics.offices.length) {
    html += `<h3 style="margin-top:14px">Übernommene Ämter</h3><p>${s.politics.offices.map(id => POL_OFFICES.find(office => office.id === id)?.name).filter(Boolean).join(' · ')}</p>`;
  }
  html += `<h3 style="margin-top:14px">Politische Laufbahn</h3><p class="m">${s.politics.history.length ? s.politics.history.map(item => `• ${item}`).join('<br>') : 'Starte mit deiner ersten Kandidatur im Stadtrat.'}</p></div>`;
  return html;
}

const polOriginalCareerRender = rJc;
rJc = function () {
  polOriginalCareerRender();
  const panel = document.createElement('div');
  panel.id = 'politicalCareer';
  panel.innerHTML = polElectionPanel();
  $('t2').appendChild(panel);
};

save();
