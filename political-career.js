const POL_PARTIES = [
  {
    id: 'zukunftsnetz',
    name: 'Die Grünen',
    icon: '🌱',
    leader: 'Mara Sonnenfeld',
    description: 'Sozialer Ausgleich, Klimaschutz und ein starkes Europa',
    profile: { wirtschaft: -1, klima: 2, wohnen: 1, europa: 2, bildung: 2, gesundheit: 2, steuern: 1 }
  },
  {
    id: 'mitteforum',
    name: 'Die Konservativen',
    icon: '⚖️',
    leader: 'Jonas Feldmann',
    description: 'Pragmatische Lösungen, stabile Mitte und Zusammenarbeit',
    profile: { wirtschaft: 0, klima: 0, wohnen: 1, europa: 1, bildung: 1, gesundheit: 1, steuern: 0 }
  },
  {
    id: 'freiheitsliste',
    name: 'Die Liberalen Demokraten',
    icon: '🗝️',
    leader: 'Livia Morgen',
    description: 'Eigenverantwortung, Unternehmertum und offene Märkte',
    profile: { wirtschaft: 2, klima: 0, wohnen: 0, europa: 2, bildung: 0, gesundheit: -1, steuern: -2 }
  },
  {
    id: 'heimatbund',
    name: 'Die Alternativisten',
    icon: '🏡',
    leader: 'Tobias Eichen',
    description: 'Regionen stärken, Tradition bewahren und Wandel begrenzen',
    profile: { wirtschaft: 1, klima: -1, wohnen: -1, europa: -1, bildung: 0, gesundheit: 0, steuern: -1 }
  },
  {
    id: 'Die Linken',
    name: 'Sozialpakt',
    icon: '🤝',
    leader: 'Amira Winter',
    description: 'Gute Arbeit, soziale Sicherheit und bezahlbares Wohnen',
    profile: { wirtschaft: -2, klima: 0, wohnen: 2, europa: 0, bildung: 2, gesundheit: 2, steuern: 2 }
  },
  {
    id: 'klimabund',
    name: '',
    icon: '🌍',
    leader: 'Noah Berg',
    description: 'Erneuerbare Energie, moderner Verkehr und Klimaschutz',
    profile: { wirtschaft: -1, klima: 2, wohnen: 0, europa: 1, bildung: 1, gesundheit: 1, steuern: 1 }
  },
  {
    id: 'marktkraft',
    name: 'Die Sozialdemokraten',
    icon: '📈',
    leader: 'Elian Hartmann',
    description: 'Innovation, faire Chancen und ein dynamischer Mittelstand',
    profile: { wirtschaft: 2, klima: 0, wohnen: -1, europa: 1, bildung: 0, gesundheit: -1, steuern: -2 }
  },
  {
    id: 'regionalforum',
    name: 'Die Freien',
    icon: '🌾',
    leader: 'Mila Eber',
    description: 'Starke Gemeinden, gute Infrastruktur und lebendige Regionen',
    profile: { wirtschaft: 1, klima: -1, wohnen: 1, europa: -1, bildung: 0, gesundheit: 1, steuern: 0 }
  }
];

const POL_TOPICS = [
  { id: 'wirtschaft', name: 'Arbeit & Wirtschaft' },
  { id: 'klima', name: 'Klima & Mobilität' },
  { id: 'wohnen', name: 'Wohnen & Zusammenhalt' },
  { id: 'europa', name: 'Europäische Zusammenarbeit' },
  { id: 'bildung', name: 'Bildung' },
  { id: 'gesundheit', name: 'Gesundheit & Pflege' },
  { id: 'steuern', name: 'Steuern & Finanzen' }
];

const POL_VOTERS = [
  { id: 'familien', name: 'Familien', weight: 20, preferences: { wirtschaft: 0, klima: 0, wohnen: 2, europa: 0, bildung: 2, gesundheit: 1, steuern: 0 } },
  { id: 'junge', name: 'Junge Erwachsene', weight: 16, preferences: { wirtschaft: 0, klima: 2, wohnen: 1, europa: 1, bildung: 2, gesundheit: 0, steuern: 0 } },
  { id: 'beschaeftigte', name: 'Beschäftigte', weight: 22, preferences: { wirtschaft: 1, klima: 0, wohnen: 0, europa: 0, bildung: 1, gesundheit: 1, steuern: -1 } },
  { id: 'regionen', name: 'Ländliche Regionen', weight: 14, preferences: { wirtschaft: 1, klima: -1, wohnen: -1, europa: 0, bildung: 0, gesundheit: 1, steuern: -1 } },
  { id: 'soziales', name: 'Sozial Engagierte', weight: 16, preferences: { wirtschaft: -2, klima: 0, wohnen: 1, europa: 0, bildung: 1, gesundheit: 2, steuern: 1 } },
  { id: 'europa', name: 'Europa-Engagierte', weight: 12, preferences: { wirtschaft: -1, klima: 1, wohnen: 0, europa: 2, bildung: 1, gesundheit: 1, steuern: 0 } }
];

const POL_TEXT_THEMES = {
  wirtschaft: ['arbeit', 'arbeitsplatz', 'wirtschaft', 'unternehmen', 'mittelstand', 'lohn', 'gehalt', 'beruf', 'job', 'investition'],
  klima: ['klima', 'mobilitaet', 'mobilität', 'verkehr', 'bus', 'bahn', 'fahrrad', 'energie', 'erneuerbar', 'solar', 'windkraft', 'emission'],
  wohnen: ['wohnen', 'wohnung', 'miete', 'mietpreis', 'wohnungsbau', 'obdachlos', 'nachbarschaft'],
  europa: ['europa', 'europaeisch', 'europäisch', 'eu', 'grenzueberschreitend', 'grenzüberschreitend', 'union', 'zusammenarbeit'],
  bildung: ['bildung', 'schule', 'schueler', 'schüler', 'lehrer', 'lehrerin', 'kita', 'ausbildung', 'hochschule', 'studium', 'unterricht'],
  gesundheit: ['gesundheit', 'gesund', 'arzt', 'ärzt', 'pflege', 'krankenhaus', 'klinik', 'patient', 'krankenkasse', 'medizin'],
  steuern: ['steuer', 'steuern', 'steuerlast', 'abgabe', 'finanzamt', 'mehrwertsteuer', 'lohnsteuer', 'vermögenssteuer', 'haushalt', 'finanzierung']
};
const POL_TEXT_GROUPS = {
  familien: ['familie', 'familien', 'eltern', 'kinder', 'kind', 'kita'],
  junge: ['jugend', 'jugendliche', 'studierende', 'studenten', 'studentinnen', 'azubi', 'auszubildende'],
  beschaeftigte: ['arbeitnehmer', 'arbeitnehmerinnen', 'beschaeftigte', 'beschäftigte', 'arbeitsplatz', 'lohn', 'gehalt', 'tarif'],
  regionen: ['laendlich', 'ländlich', 'dorf', 'doerfer', 'dörfer', 'region', 'laendliche', 'ländliche'],
  soziales: ['sozial', 'armut', 'pflege', 'inklusion', 'gleichheit', 'solidaritaet', 'solidarität'],
  europa: ['europa', 'europaeisch', 'europäisch', 'eu', 'grenzueberschreitend', 'grenzüberschreitend']
};
const POL_TEXT_EXPANSION = ['mehr', 'ausbau', 'ausbauen', 'erhoehen', 'erhöhen', 'foerdern', 'fördern', 'staerken', 'stärken', 'investieren', 'verbessern', 'erweitern', 'schaffen', 'einfuehren', 'einführen'];
const POL_TEXT_REDUCTION = ['weniger', 'kuerzen', 'kürzen', 'abbau', 'abbauen', 'senken', 'streichen', 'abschaffen', 'einsparen', 'begrenzen', 'reduzieren', 'entlasten'];

const POL_DUTIES = POL_TOPICS.map(topic => ({
  topic: topic.id,
  title: 'Jahresreform: ' + topic.name,
  description: 'Reiche innerhalb dieses Spieljahres einen eigenen Gesetzesvorschlag zu diesem Thema ein.'
}));

const POL_TRIP_DESTINATIONS = [
  { id: 'frankreich', name: 'Frankreich', topic: 'europa', direction: 1, cost: 250, description: 'Europäische Zusammenarbeit und gemeinsame Energiepolitik' },
  { id: 'polen', name: 'Polen', topic: 'wirtschaft', direction: 1, cost: 200, description: 'Grenzüberschreitende Wirtschaft und regionale Infrastruktur' },
  { id: 'japan', name: 'Japan', topic: 'bildung', direction: 1, cost: 400, description: 'Forschung, Bildung und technologische Zusammenarbeit' },
  { id: 'kanada', name: 'Kanada', topic: 'gesundheit', direction: 1, cost: 350, description: 'Gesundheitsforschung und nachhaltige Innovation' }
];

const POL_TACTICS = [
  { id: 'gespraeche', name: 'Bürgergespräche', cost: 0, trust: 2.5, impact: 1.8, help: 'Kostenlos, stärkt den direkten Austausch.' },
  { id: 'rathaus', name: 'Offene Bürgerversammlung', cost: 120, trust: 3.5, impact: 2.5, help: 'Eine Versammlung mit Fragen aus der Bevölkerung.' },
  { id: 'debatte', name: 'Öffentliche Debatte', cost: 300, trust: 4, impact: 2, help: 'Eine gut vorbereitete Debatte erreicht viele Gruppen.' }
];

const POL_BILLS = [
  { id: 'klimaschutz', name: 'Kommunale Energiewende fördern', topic: 'klima', direction: 1, description: 'Fördermittel für erneuerbare Energie und klimafreundliche Mobilität.' },
  { id: 'wohnen', name: 'Bezahlbares Wohnen stärken', topic: 'wohnen', direction: 1, description: 'Mehr Unterstützung für sozialen Wohnungsbau.' },
  { id: 'wirtschaft', name: 'Mittelstand entlasten', topic: 'wirtschaft', direction: 1, description: 'Ein Investitionsprogramm für kleine und mittlere Betriebe.' },
  { id: 'europa', name: 'Europäische Forschungsinitiative', topic: 'europa', direction: 1, description: 'Gemeinsame Förderung grenzüberschreitender Forschung.' }
];

const POL_YEAR_SECONDS = 5 * 60;
const POL_TERM_SECONDS = 4 * POL_YEAR_SECONDS;
const POL_DUTY_DEADLINE_BUFFER = 60;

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
  { id: 'bundespraesident', name: 'Bundespräsident:in', seat: 'federal', wage: 28, bonus: 3000, icon: '🎖️' },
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
  partyProfile: {},
  selectedTopic: 'wohnen',
  selectedGroup: 'all',
  tactic: 'gespraeche',
  coalition: 0,
  coalitionTalks: 0,
  summits: 0,
  lastSummitAt: null,
  termEndsAt: null,
  reelectionPending: false,
  termResumeStage: 'complete',
  termNumber: 0,
  pendingBill: null,
  billVotes: [],
  billDraft: '',
  campaignDraft: '',
  lastCampaignAnalysis: null,
  reforms: {},
  nextDutyAt: null,
  dutiesAssigned: 0,
  pendingDuty: null,
  lastDuty: null,
  lastTripAt: null,
  trips: [],
  diplomacy: {},
  history: []
});

const polSaved = s.politics && typeof s.politics === 'object' ? s.politics : {};
s.politics = { ...polDefault(), ...polSaved };
s.politics.won = Array.isArray(s.politics.won) ? s.politics.won : [];
s.politics.offices = Array.isArray(s.politics.offices) ? s.politics.offices : [];
s.politics.history = Array.isArray(s.politics.history) ? s.politics.history : [];
s.politics.topicImpact = s.politics.topicImpact && typeof s.politics.topicImpact === 'object' ? s.politics.topicImpact : {};
s.politics.groupImpact = s.politics.groupImpact && typeof s.politics.groupImpact === 'object' ? s.politics.groupImpact : {};
s.politics.partyProfile = s.politics.partyProfile && typeof s.politics.partyProfile === 'object' ? s.politics.partyProfile : {};
s.politics.billVotes = Array.isArray(s.politics.billVotes)
  ? s.politics.billVotes.filter(vote => vote && typeof vote === 'object').slice(0, 20).map(vote => ({
    id: typeof vote.id === 'string' ? vote.id.slice(0, 100) : '',
    name: typeof vote.name === 'string' ? vote.name.slice(0, 400) : '',
    topic: POL_TOPICS.some(topic => topic.id === vote.topic) ? vote.topic : null,
    term: Number.isInteger(vote.term) && vote.term >= 0 ? vote.term : 0,
    passed: Boolean(vote.passed),
    support: Number.isFinite(vote.support) ? Math.max(0, Math.min(100, vote.support)) : 0,
    groups: Array.isArray(vote.groups) ? vote.groups.filter(group => group && typeof group === 'object').slice(0, POL_PARTIES.length).map(group => ({
      name: typeof group.name === 'string' ? group.name.slice(0, 80) : 'Fraktion',
      yes: typeof group.yes === 'boolean' ? group.yes : undefined,
      support: Number.isFinite(group.support) ? Math.max(0, Math.min(100, group.support)) : 0,
      seats: Number.isFinite(group.seats) ? Math.max(0, Math.min(100, group.seats)) : 0
    })) : []
  }))
  : [];
s.politics.billDraft = typeof s.politics.billDraft === 'string' ? s.politics.billDraft.slice(0, 400) : '';
s.politics.campaignDraft = typeof s.politics.campaignDraft === 'string' ? s.politics.campaignDraft.slice(0, 400) : '';
s.politics.lastCampaignAnalysis = s.politics.lastCampaignAnalysis && typeof s.politics.lastCampaignAnalysis === 'object'
  ? {
    text: typeof s.politics.lastCampaignAnalysis.text === 'string' ? s.politics.lastCampaignAnalysis.text.slice(0, 400) : '',
    topics: Array.isArray(s.politics.lastCampaignAnalysis.topics) ? s.politics.lastCampaignAnalysis.topics.filter(id => POL_TOPICS.some(topic => topic.id === id)) : [],
    groups: Array.isArray(s.politics.lastCampaignAnalysis.groups) ? s.politics.lastCampaignAnalysis.groups.filter(id => POL_VOTERS.some(group => group.id === id)) : [],
    stance: [-1, 0, 1].includes(s.politics.lastCampaignAnalysis.stance) ? s.politics.lastCampaignAnalysis.stance : 0,
    confidence: ['mittel', 'niedrig', 'keine'].includes(s.politics.lastCampaignAnalysis.confidence) ? s.politics.lastCampaignAnalysis.confidence : 'keine',
    voterSupport: Number.isFinite(s.politics.lastCampaignAnalysis.voterSupport) ? Math.max(0, Math.min(100, s.politics.lastCampaignAnalysis.voterSupport)) : 0,
    impact: Number.isFinite(s.politics.lastCampaignAnalysis.impact) ? Math.max(0, Math.min(10, s.politics.lastCampaignAnalysis.impact)) : 0,
    voterReactions: Array.isArray(s.politics.lastCampaignAnalysis.voterReactions)
      ? s.politics.lastCampaignAnalysis.voterReactions.filter(group => group && POL_VOTERS.some(voter => voter.id === group.id)).map(group => ({
        id: group.id,
        name: POL_VOTERS.find(voter => voter.id === group.id).name,
        support: Number.isFinite(group.support) ? Math.max(0, Math.min(100, group.support)) : 0
      }))
      : []
  }
  : null;
s.politics.reforms = s.politics.reforms && typeof s.politics.reforms === 'object'
  ? Object.fromEntries(POL_TOPICS.filter(topic => Number.isFinite(s.politics.reforms[topic.id])).map(topic => [
    topic.id,
    Math.max(-5, Math.min(5, s.politics.reforms[topic.id]))
  ]))
  : {};
s.politics.pendingDuty = s.politics.pendingDuty && typeof s.politics.pendingDuty === 'object' &&
  POL_TOPICS.some(topic => topic.id === s.politics.pendingDuty.topic) &&
  Number.isFinite(s.politics.pendingDuty.dueAt)
  ? s.politics.pendingDuty
  : null;
s.politics.lastDuty = s.politics.lastDuty && typeof s.politics.lastDuty === 'object' ? s.politics.lastDuty : null;
s.politics.nextDutyAt = Number.isFinite(s.politics.nextDutyAt) ? s.politics.nextDutyAt : null;
s.politics.dutiesAssigned = Number.isInteger(s.politics.dutiesAssigned) && s.politics.dutiesAssigned >= 0 ? s.politics.dutiesAssigned : 0;
s.politics.lastTripAt = Number.isFinite(s.politics.lastTripAt) ? s.politics.lastTripAt : null;
s.politics.trips = Array.isArray(s.politics.trips)
  ? s.politics.trips.filter(trip => trip && typeof trip === 'object' && typeof trip.destination === 'string').slice(0, 12).map(trip => ({
    destination: trip.destination.slice(0, 80),
    agreement: Boolean(trip.agreement),
    support: Number.isFinite(trip.support) ? Math.max(0, Math.min(100, trip.support)) : 0,
    play: Number.isFinite(trip.play) ? Math.max(0, trip.play) : 0
  }))
  : [];
s.politics.diplomacy = s.politics.diplomacy && typeof s.politics.diplomacy === 'object'
  ? Object.fromEntries(POL_TRIP_DESTINATIONS.filter(place => Number.isFinite(s.politics.diplomacy[place.id])).map(place => [
    place.id,
    Math.max(0, Math.min(100, s.politics.diplomacy[place.id]))
  ]))
  : {};
s.politics.termNumber = Number.isInteger(s.politics.termNumber) && s.politics.termNumber >= 0 ? s.politics.termNumber : 0;
s.politics.termEndsAt = Number.isFinite(s.politics.termEndsAt) ? s.politics.termEndsAt : null;
s.politics.lastSummitAt = Number.isFinite(s.politics.lastSummitAt) ? s.politics.lastSummitAt : null;
s.politics.reelectionPending = Boolean(s.politics.reelectionPending);
s.politics.termResumeStage = ['council', 'state', 'federal', 'eu', 'route', 'complete'].includes(s.politics.termResumeStage)
  ? s.politics.termResumeStage
  : 'complete';
s.politics.pendingBill = typeof s.politics.pendingBill === 'string'
  ? (POL_BILLS.find(bill => bill.id === s.politics.pendingBill)
    ? { ...POL_BILLS.find(bill => bill.id === s.politics.pendingBill), topics: [POL_BILLS.find(bill => bill.id === s.politics.pendingBill).topic], groups: [], confidence: 'niedrig', custom: false }
    : null)
  : s.politics.pendingBill && typeof s.politics.pendingBill === 'object' &&
    POL_TOPICS.some(topic => topic.id === s.politics.pendingBill.topic) &&
    typeof s.politics.pendingBill.name === 'string'
    ? {
      ...s.politics.pendingBill,
      name: s.politics.pendingBill.name.slice(0, 400),
      description: typeof s.politics.pendingBill.description === 'string' ? s.politics.pendingBill.description.slice(0, 400) : s.politics.pendingBill.name.slice(0, 400),
      topics: Array.isArray(s.politics.pendingBill.topics) ? s.politics.pendingBill.topics.filter(id => POL_TOPICS.some(topic => topic.id === id)) : [s.politics.pendingBill.topic],
      groups: Array.isArray(s.politics.pendingBill.groups) ? s.politics.pendingBill.groups.filter(id => POL_VOTERS.some(group => group.id === id)) : [],
      direction: [-1, 0, 1].includes(s.politics.pendingBill.direction) ? s.politics.pendingBill.direction : 0,
      confidence: ['mittel', 'niedrig', 'keine'].includes(s.politics.pendingBill.confidence) ? s.politics.pendingBill.confidence : 'niedrig',
      custom: Boolean(s.politics.pendingBill.custom)
    }
    : null;
s.politics.offices = [...new Set(s.politics.offices.filter(id => POL_OFFICES.some(office => office.id === id)))];
if (s.politics.offices.length > 1) {
  const kept = s.politics.offices[0];
  const removedWages = s.politics.offices.slice(1).reduce((sum, id) => sum + POL_OFFICES.find(office => office.id === id).wage, 0);
  s.politics.offices = [kept];
  s.pb = Math.max(0, s.pb - removedWages);
}
if (s.politics.termEndsAt === null && s.politics.won.length) {
  s.politics.termEndsAt = s.play + POL_TERM_SECONDS;
}
if (s.politics.nextDutyAt === null && s.politics.won.length) {
  s.politics.nextDutyAt = s.play + POL_YEAR_SECONDS;
}

const polStage = () => POL_STAGES[s.politics.stage];
const polParty = () => {
  const party = POL_PARTIES.find(item => item.id === s.politics.party);
  if (!party) return null;
  const profile = { ...party.profile };
  POL_TOPICS.forEach(topic => {
    const position = s.politics.partyProfile[topic.id];
    if (Number.isInteger(position) && position >= -2 && position <= 2) profile[topic.id] = position;
  });
  return { ...party, profile };
};
const polHasSeat = id => s.politics.won.includes(id);
const polHasOffice = id => s.politics.offices.includes(id);
const polGroupName = id => POL_VOTERS.find(g => g.id === id)?.name || 'Alle Wählergruppen';
const polClamp = (value, min, max) => Math.max(min, Math.min(max, value));

function polEscapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function polTermCount(text, terms) {
  return terms.filter(term => {
    if (term.length > 3) return text.includes(term);
    return new RegExp(`(?:^|[^a-zäöüß])${term}[a-zäöüß]*`, 'u').test(text);
  }).length;
}

function polDirectionalCount(text, terms) {
  return terms.reduce((sum, term) => {
    const index = text.indexOf(term);
    if (index < 0) return sum;
    const before = text.slice(Math.max(0, index - 40), index);
    const after = text.slice(index + term.length, index + term.length + 36);
    const negatedBefore = /(?:kein(?:e|en|em|er)?|nicht|nie)(?:\s+[\p{L}]+){0,2}\s*$/u.test(before);
    const negatedAfter = /^\s+(?:[\p{L}]+\s+){0,2}(?:kein(?:e|en|em|er)?|nicht|nie)(?:\s|$)/u.test(after);
    const negated = negatedBefore || negatedAfter;
    return sum + (negated ? -1 : 1);
  }, 0);
}

function polAnalyzeText(value) {
  const text = String(value || '').trim().toLocaleLowerCase('de-DE');
  const topicMatches = Object.entries(POL_TEXT_THEMES)
    .map(([id, terms]) => ({ id, count: polTermCount(text, terms) }))
    .filter(item => item.count)
    .sort((a, b) => b.count - a.count);
  const groupMatches = Object.entries(POL_TEXT_GROUPS)
    .map(([id, terms]) => ({ id, count: polTermCount(text, terms) }))
    .filter(item => item.count)
    .sort((a, b) => b.count - a.count);
  const expansion = polDirectionalCount(text, POL_TEXT_EXPANSION);
  const reduction = polDirectionalCount(text, POL_TEXT_REDUCTION);
  return {
    topics: topicMatches.map(item => item.id),
    groups: groupMatches.map(item => item.id),
    stance: expansion === reduction ? 0 : expansion > reduction ? 1 : -1,
    expansion,
    reduction,
    confidence: topicMatches.length > 1 || topicMatches.some(item => item.count > 1) ? 'mittel' : topicMatches.length ? 'niedrig' : 'keine'
  };
}

function polAnalysisText(analysis) {
  const topics = (Array.isArray(analysis.topics) ? analysis.topics : []).map(id => POL_TOPICS.find(item => item.id === id)?.name).filter(Boolean);
  const groups = (Array.isArray(analysis.groups) ? analysis.groups : []).map(polGroupName);
  const stance = analysis.stance > 0 ? 'Ausbau/Förderung erkannt' : analysis.stance < 0 ? 'Kürzung/Entlastung erkannt' : 'keine eindeutige Richtung erkannt';
  const confidence = ['mittel', 'niedrig', 'keine'].includes(analysis.confidence) ? analysis.confidence : 'keine';
  return `Themen: ${topics.length ? topics.join(', ') : 'keines erkannt'} · Haltung: ${stance} · Wählergruppen: ${groups.length ? groups.join(', ') : 'keine gezielt erkannt'} · Erkennungssicherheit: ${confidence}`;
}

function polSetTextDraft(field, value) {
  if (!['billDraft', 'campaignDraft'].includes(field)) return;
  s.politics[field] = String(value || '').slice(0, 400);
  save();
}

function polTextSentiment(text, group, analysis) {
  const focusTopics = analysis.topics.length ? analysis.topics : [s.politics.selectedTopic];
  const alignment = focusTopics.reduce((sum, id) => {
    const preference = group.preferences[id] || 0;
    return sum + (analysis.stance ? 1 - Math.abs(preference - analysis.stance) / 4 : 0.5);
  }, 0) / focusTopics.length;
  const matches = analysis.groups.includes(group.id) || s.politics.selectedGroup === group.id;
  return polClamp(45 + alignment * 20 + (matches ? 9 : 0) + Math.min(7, text.length / 45), 15, 85);
}

function polGroupSupport(group, party) {
  const alignment = POL_TOPICS.reduce((sum, topic) => {
    const gap = Math.abs((group.preferences[topic.id] || 0) - (party.profile[topic.id] || 0));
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

function polRender(force = false) {
  save();
  if (tab !== 2) return;
  if (!force && document.activeElement?.closest('#politicalCareer select, #politicalCareer textarea, #politicalCareer input')) return;
  const panel = $('politicalCareer');
  if (panel) panel.innerHTML = polElectionPanel();
  else rJc();
}

function polChooseParty(id) {
  if (s.politics.won.length) return;
  if (!POL_PARTIES.some(p => p.id === id)) return;
  s.politics.party = id;
  s.politics.partyProfile = {};
  polHistory('Partei gegründet: ' + polParty().name);
  polRender();
}

function polSetPosition(topic, value) {
  if (!POL_TOPICS.some(item => item.id === topic)) return;
  const position = Number(value);
  if (!Number.isInteger(position) || position < -2 || position > 2) return;
  s.politics.partyProfile[topic] = position;
  polHistory('Parteiprogramm angepasst: ' + POL_TOPICS.find(item => item.id === topic).name);
  polRender(true);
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
  const field = $('polCampaignDraft');
  if (field) polSetTextDraft('campaignDraft', field.value);
  const text = s.politics.campaignDraft.trim();
  if (text.length < 20) return toast('Schreibe mindestens 20 Zeichen, damit die Spiel-KI deine Wahlkampfbotschaft auswerten kann.');
  const analysis = polAnalyzeText(text);
  if (!analysis.topics.length) return toast('Die Spiel-KI erkennt noch kein Politikthema. Nenne zum Beispiel Bildung, Gesundheit, Steuern, Klima oder Wohnen.');
  if (s.m < tactic.cost) return toast('Für diese Aktion fehlt Wahlkampfbudget. Bürgergespräche sind kostenlos.');
  const voterReactions = polVoterAI().groups.map(group => ({
    id: group.id,
    name: group.name,
    support: Math.round(polTextSentiment(text, group, analysis))
  }));
  const voterSupport = voterReactions.reduce((sum, group) =>
    sum + group.support * (POL_VOTERS.find(item => item.id === group.id)?.weight || 0), 0) /
    POL_VOTERS.reduce((sum, group) => sum + group.weight, 0);
  const detectedGroups = [...new Set([
    ...analysis.groups,
    ...(s.politics.selectedGroup === 'all' ? [] : [s.politics.selectedGroup])
  ])];
  const impact = tactic.impact * polClamp(0.65 + voterSupport / 100, 0.8, 1.5);
  s.m -= tactic.cost;
  s.sp += tactic.cost;
  s.politics.trust = Math.min(30, s.politics.trust + tactic.trust * (0.6 + voterSupport / 250));
  analysis.topics.forEach(topic => {
    s.politics.topicImpact[topic] = (s.politics.topicImpact[topic] || 0) + impact / analysis.topics.length;
  });
  detectedGroups.forEach(group => {
    s.politics.groupImpact[group] = (s.politics.groupImpact[group] || 0) + impact;
  });
  s.politics.actions++;
  const focus = analysis.topics.map(id => POL_TOPICS.find(item => item.id === id)?.name).filter(Boolean).join(', ');
  s.politics.lastCampaignAnalysis = {
    text: text.slice(0, 400),
    topics: analysis.topics,
    groups: detectedGroups,
    stance: analysis.stance,
    confidence: analysis.confidence,
    voterSupport: Math.round(voterSupport),
    impact: Number(impact.toFixed(1)),
    voterReactions
  };
  polHistory(tactic.name + ': ' + focus + ' · KI-Zustimmung ' + Math.round(voterSupport) + '%');
  toast('🗳️ Spiel-KI: ' + Math.round(voterSupport) + '% Resonanz · ' + s.politics.actions + '/3 Aktionen');
  polRender();
}

function polElection() {
  const stage = polStage();
  if (!stage || s.politics.actions < 3) return;
  const result = polClamp(polVoterAI().total + (Math.random() * 8 - 4), 10, 85);
  const won = result >= stage.threshold;
  const reelection = s.politics.reelectionPending;
  const resultText = Math.round(result) + '% der Stimmen';
  if (won) {
    const seat = s.politics.stage;
    if (!reelection && !polHasSeat(seat)) s.politics.won.push(seat);
    s.politics.coalition = Math.round(result * 0.55);
    s.politics.coalitionTalks = 0;
    s.politics.trust = Math.min(30, s.politics.trust + 2);
    s.politics.actions = 0;
    s.politics.termNumber++;
    s.politics.termEndsAt = s.play + POL_TERM_SECONDS;
    s.politics.nextDutyAt = s.play + POL_YEAR_SECONDS;
    s.politics.dutiesAssigned = 0;
    s.politics.pendingDuty = null;
    s.politics.reelectionPending = false;
    s.politics.pendingBill = null;
    s.politics.billVotes = [];
    polAssignDuty(s.play + POL_YEAR_SECONDS - POL_DUTY_DEADLINE_BUFFER);
    const seatName = stage.name;
    const income = seat === 'council' ? 2 : seat === 'state' ? 8 : seat === 'federal' ? 22 : 18;
    if (!reelection) s.pb += income;
    const bonus = seat === 'council' ? 250 : seat === 'state' ? 1000 : seat === 'federal' ? 2500 : 2000;
    if (!reelection) add(bonus);
    gx(seat === 'council' ? 100 : 250);
    polHistory((reelection ? 'Wiedergewählt: ' : 'Gewählt: ') + seatName + ' (' + resultText + ')');
    s.politics.stage = reelection ? s.politics.termResumeStage : stage.next || 'route';
    const nextText = reelection
      ? 'Du hast dein Mandat erneuert. Die nächste Amtszeit dauert vier Spieljahre.'
      : seat === 'council'
      ? 'Du sitzt im Stadtrat. Wähle nun den Weg in den Landtag oder ins Europaparlament.'
      : seat === 'state'
        ? 'Du ziehst in den Landtag ein. Als Nächstes steht die Bundestagswahl an.'
        : seat === 'federal'
          ? 'Du bist Mitglied des Bundestags. Jetzt kannst du Mehrheiten für Spitzenämter bilden.'
          : 'Du bist Mitglied des Europaparlaments. Jetzt kannst du für Präsidium oder Kommissionsspitze antreten.';
    log((reelection ? 'Politische Wiederwahl gewonnen: ' : 'Politische Wahl gewonnen: ') + seatName);
    save();
    modal(`<h2>${reelection ? '🔄 Wiedergewählt!' : '🎉 Wahlsieg!'}</h2><p>Deine Partei erhält <b>${resultText}</b>${reelection ? ' und erneuert das Mandat im' : ' und zieht in den'} ${seatName} ein.</p><p>${nextText}</p><p>${reelection ? '⏱️ Neue Amtszeit: vier Spieljahre' : '💶 Wahlbonus: ' + f(bonus) + ' · ⏱️ Politisches Einkommen: +' + f(income) + '/s'}</p>`);
  } else {
    s.politics.actions = 0;
    s.politics.trust = Math.min(30, s.politics.trust + 1);
    polHistory((reelection ? 'Wiederwahl verloren: ' : 'Wahl verloren: ') + stage.name + ' (' + resultText + ')');
    log((reelection ? 'Politische Wiederwahl verloren: ' : 'Politische Wahl verloren: ') + stage.name);
    save();
    modal(`<h2>🗳️ Knapp daneben</h2><p>Deine Partei erreicht <b>${resultText}</b>; für den Einzug waren ${stage.threshold}% nötig.</p><p>Die Wähler-KI hat deine Kampagne ausgewertet. Passe Thema oder Wählergruppe an und versuche es erneut.</p>`);
  }
  polRender();
}

function polCurrentSeat() {
  return ['federal', 'eu', 'state', 'council'].find(polHasSeat) || null;
}

function polCheckTerm() {
  if (!Number.isFinite(s.politics.termEndsAt) || s.play < s.politics.termEndsAt || s.politics.reelectionPending) return;
  const seat = polCurrentSeat();
  if (!seat) return;
  const currentStage = s.politics.stage;
  const removedWages = s.politics.offices.reduce((sum, id) => {
    const office = POL_OFFICES.find(item => item.id === id);
    return sum + (office?.wage || 0);
  }, 0);
  s.pb = Math.max(0, s.pb - removedWages);
  s.politics.offices = [];
  s.politics.coalition = 0;
  s.politics.coalitionTalks = 0;
  s.politics.actions = 0;
  s.politics.termEndsAt = null;
  s.politics.nextDutyAt = null;
  s.politics.dutiesAssigned = 0;
  s.politics.pendingDuty = null;
  s.politics.termResumeStage = currentStage === 'route' ? 'route' : currentStage === 'complete' ? 'complete' : currentStage;
  s.politics.reelectionPending = true;
  s.politics.stage = seat;
  s.politics.pendingBill = null;
  s.politics.billVotes = [];
  polHistory('Amtszeit abgelaufen: Neuwahl für ' + POL_STAGES[seat].name + ' erforderlich');
  toast('🗳️ Deine Amtszeit ist abgelaufen. Starte den Wahlkampf für die Neuwahl.');
  polRender();
}

function polCheckDuty() {
  if (!polCurrentSeat() || !Number.isFinite(s.politics.termEndsAt) || s.politics.reelectionPending) return;
  let changed = false;
  if (s.politics.pendingDuty && s.play >= s.politics.pendingDuty.dueAt) {
    const missed = s.politics.pendingDuty;
    s.politics.trust = Math.max(0, s.politics.trust - 3);
    s.politics.coalition = Math.max(0, s.politics.coalition - 2);
    s.politics.lastDuty = { title: missed.title, completed: false, outcome: 'Pflicht versäumt · Vertrauen −3 · Koalitionsunterstützung −2' };
    s.politics.pendingDuty = null;
    polHistory('Pflicht versäumt: ' + missed.title);
    toast('⚠️ Pflicht versäumt: Vertrauen und Koalitionsunterstützung sinken.');
    changed = true;
  }
  if (!s.politics.pendingDuty && Number.isFinite(s.politics.nextDutyAt) && s.play >= s.politics.nextDutyAt) {
    polAssignDuty(s.politics.nextDutyAt + POL_YEAR_SECONDS - POL_DUTY_DEADLINE_BUFFER);
    s.politics.nextDutyAt += POL_YEAR_SECONDS;
    changed = true;
  }
  if (!changed) return;
  save();
  polRender();
}

function polAssignDuty(dueAt) {
  const duty = POL_DUTIES[(s.politics.termNumber + s.politics.dutiesAssigned) % POL_DUTIES.length];
  s.politics.pendingDuty = {
    id: `duty-${s.politics.termNumber}-${s.politics.dutiesAssigned}`,
    topic: duty.topic,
    title: duty.title,
    description: duty.description,
    dueAt
  };
  s.politics.dutiesAssigned++;
  polHistory('Jährliche Pflicht: ' + duty.title);
  toast('📋 Neue jährliche Amtspflicht: ' + duty.title);
}

function polDutyPanel() {
  if (!polCurrentSeat() || !Number.isFinite(s.politics.termEndsAt) || s.politics.reelectionPending) return '';
  let html = `<div class="card"><h3>📋 Jährliche Regierungspflicht</h3><p class="m">Jedes Spieljahr musst du einen eigenen Gesetzesvorschlag einbringen. Wenn die Frist verstreicht, sinken Vertrauen und Koalitionsunterstützung.</p>`;
  if (s.politics.pendingDuty) {
    const remaining = Math.max(0, Math.ceil((s.politics.pendingDuty.dueAt - s.play) / 60));
    const topic = POL_TOPICS.find(item => item.id === s.politics.pendingDuty.topic);
    html += `<p><b>${polEscapeHtml(s.politics.pendingDuty.title)}</b> · ${polEscapeHtml(s.politics.pendingDuty.description)}</p><p class="m">Pflichtthema: ${topic?.name || 'Politik'} · Frist: ${remaining} Spielminuten. Die Vorlage muss vor der Abstimmung eingereicht werden.</p><button class="btn" onclick="polFocusBillDraft()">✍️ Gesetzesvorschlag schreiben</button>`;
  } else {
    html += `<p>Nächste Pflichtaufgabe in ${Number.isFinite(s.politics.nextDutyAt) ? Math.max(0, Math.ceil((s.politics.nextDutyAt - s.play) / 60)) : 0} Spielminuten.</p>`;
  }
  if (s.politics.lastDuty) html += `<p class="m">Zuletzt: ${s.politics.lastDuty.completed ? '✅ Erledigt' : '⚠️ Versäumt'} · ${polEscapeHtml(s.politics.lastDuty.title)} · ${polEscapeHtml(s.politics.lastDuty.outcome)}</p>`;
  html += `</div>`;
  return html;
}

function polFocusBillDraft() {
  const field = $('polBillDraft');
  if (!field) return toast('Gesetzesvorschläge kannst du nach deinem Einzug ins Parlament einbringen.');
  field.focus();
  field.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function polCanTravel() {
  return (polHasOffice('kanzler') || polHasOffice('bundespraesident')) &&
    !s.politics.reelectionPending &&
    (!Number.isFinite(s.politics.lastTripAt) || s.play - s.politics.lastTripAt >= POL_YEAR_SECONDS);
}

function polForeignTrip(destinationId) {
  const destination = POL_TRIP_DESTINATIONS.find(item => item.id === destinationId);
  if (!destination || !(polHasOffice('kanzler') || polHasOffice('bundespraesident')) || s.politics.reelectionPending) return;
  if (Number.isFinite(s.politics.lastTripAt) && s.play - s.politics.lastTripAt < POL_YEAR_SECONDS) {
    return toast('Eine weitere Auslandsreise ist erst im nächsten Spieljahr möglich.');
  }
  if (s.m < destination.cost) return toast(`Für die Reise fehlen ${f(destination.cost - s.m)}.`);
  const party = polParty();
  if (!party) return;
  const alignment = (party.profile[destination.topic] || 0) * destination.direction;
  const support = polClamp(Math.round(52 + s.politics.coalition * 0.18 + s.politics.trust * 0.25 + alignment * 7 + Math.random() * 24 - 12), 10, 90);
  const agreement = support >= 55;
  s.m -= destination.cost;
  s.sp += destination.cost;
  s.politics.lastTripAt = s.play;
  s.politics.diplomacy[destinationId] = polClamp((s.politics.diplomacy[destinationId] || 0) + (agreement ? 10 : 2), 0, 100);
  s.politics.trust = polClamp(s.politics.trust + (agreement ? 1.5 : 0.5), 0, 30);
  if (agreement) s.politics.topicImpact[destination.topic] = (s.politics.topicImpact[destination.topic] || 0) + 1;
  s.politics.trips.unshift({ destination: destination.name, agreement, support, play: s.play });
  if (s.politics.trips.length > 12) s.politics.trips.length = 12;
  polHistory(`Auslandsreise nach ${destination.name}: ${agreement ? 'Abkommen erzielt' : 'Gespräche fortgesetzt'} (${support}%)`);
  save();
  modal(`<h2>✈️ Staatsbesuch in ${polEscapeHtml(destination.name)}</h2><p>${polEscapeHtml(destination.description)}.</p><p>${agreement ? '🤝 Die Gespräche führen zu einer gemeinsamen Absichtserklärung.' : '🗣️ Die Gespräche verlaufen konstruktiv, ein Abkommen wird später weiterverhandelt.'}</p><p>Diplomatische Zustimmung: <b>${support}%</b> · Beziehungen zu ${polEscapeHtml(destination.name)}: ${s.politics.diplomacy[destinationId]}.</p>`);
  polRender();
}

function polTravelPanel() {
  if (!polHasOffice('kanzler') && !polHasOffice('bundespraesident')) return '';
  const wait = Number.isFinite(s.politics.lastTripAt) ? Math.max(0, POL_YEAR_SECONDS - (s.play - s.politics.lastTripAt)) : 0;
  let html = `<div class="card"><h3>✈️ Diplomatische Auslandsreisen</h3><p>Als ${polHasOffice('bundespraesident') ? 'Bundespräsident:in' : 'Bundeskanzler:in'} kannst du freiwillig einmal pro Spieljahr auf Staatsbesuch reisen. Jede Reise kostet Spielbudget und kann Beziehungen stärken.</p>`;
  if (polCanTravel()) {
    html += `<div class="grid">${POL_TRIP_DESTINATIONS.map(destination => `<button class="btn" onclick="polForeignTrip('${destination.id}')">${destination.name}<br><small>${destination.description} · Kosten: ${f(destination.cost)}</small></button>`).join('')}</div>`;
  } else {
    html += `<p class="m">Nächste Reise in ${Math.ceil(wait / 60)} Spielminuten möglich.</p>`;
  }
  if (s.politics.trips.length) html += `<p class="m">Letzte Reisen: ${s.politics.trips.slice(0, 4).map(trip => `${polEscapeHtml(trip.destination)} (${trip.agreement ? 'Abkommen' : 'Gespräche'})`).join(' · ')}</p>`;
  html += `</div>`;
  return html;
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
  if (s.politics.reelectionPending) return toast('Führe zuerst die fällige Neuwahl durch.');
  const office = polAvailableOffices().find(item => item.id === id);
  if (!office || polHasOffice(id)) return;
  if (s.politics.coalition < 50) return toast('Du brauchst mindestens 50% Unterstützung im Parlament. Bilde zuerst eine Mehrheit.');
  if (s.politics.offices.length) return toast('Du kannst immer nur ein politisches Amt gleichzeitig bekleiden.');
  s.politics.offices.push(id);
  s.pb += office.wage;
  add(office.bonus);
  gx(500);
  polHistory('Amt übernommen: ' + office.name);
  log('Politisches Amt: ' + office.name);
  modal(`<h2>${office.icon} Neues Amt!</h2><p>Du wurdest <b>${office.name}</b>.</p><p>💶 Einstellungsbonus: ${f(office.bonus)} · ⏱️ Zusätzliches Einkommen: +${f(office.wage)}/s</p>`);
  polRender();
}

function polLeaveOffice() {
  const id = s.politics.offices[0];
  const office = POL_OFFICES.find(item => item.id === id);
  if (!office) return;
  s.politics.offices = [];
  s.pb = Math.max(0, s.pb - office.wage);
  s.politics.trust = Math.max(0, s.politics.trust - 1);
  polHistory('Amt niedergelegt: ' + office.name);
  polRender();
}

function polSummitWait() {
  if (!Number.isFinite(s.politics.lastSummitAt)) return 0;
  return Math.max(0, POL_YEAR_SECONDS - (s.play - s.politics.lastSummitAt));
}

function polCanAttendSummit() {
  return polHasOffice('kanzler') && polSummitWait() === 0;
}

function polEuropeanCouncil() {
  if (!polHasOffice('kanzler')) return;
  if (!polCanAttendSummit()) return toast('Die nächste Sitzung ist im kommenden Spieljahr möglich.');
  const support = polClamp(Math.round(32 + s.politics.coalition * 0.28 + s.politics.trust * 0.35 + Math.random() * 24), 20, 90);
  s.politics.summits++;
  s.politics.lastSummitAt = s.play;
  const agreement = support >= 55;
  s.politics.trust = Math.min(30, s.politics.trust + (agreement ? 2 : 0.5));
  polHistory('Europäischer Rat: ' + (agreement ? 'gemeinsame Erklärung beschlossen' : 'keine Einigung erzielt'));
  if (agreement) add(5000);
  save();
  modal(`<h2>🇪🇺 Sitzung des Europäischen Rates</h2><p>Als Bundeskanzler:in vertrittst du Deutschland bei den Staats- und Regierungschefs. Die Ratspräsidentschaft leitet die Sitzung.</p><p>${agreement ? '✅ Eine gemeinsame Erklärung wird beschlossen.' : '🗣️ Die Gespräche bleiben schwierig; eine Einigung kommt noch nicht zustande.'}</p><p>Zustimmung der Mitgliedstaaten: <b>${support}%</b>${agreement ? ' · Kooperationsbonus: ' + f(5000) : ''}</p>`);
  polRender();
}

function polProposeBill(id) {
  const sample = POL_BILLS.find(item => item.id === id);
  if (s.politics.pendingBill || s.politics.reelectionPending) return;
  if (!['council', 'state', 'federal', 'eu'].some(polHasSeat)) return;
  const field = $('polBillDraft');
  if (field) polSetTextDraft('billDraft', field.value);
  const text = (sample?.description || s.politics.billDraft).trim();
  if (text.length < 20) return toast('Schreibe mindestens 20 Zeichen für einen Gesetzesvorschlag.');
  const analysis = polAnalyzeText(text);
  if (!analysis.topics.length) return toast('Die Spiel-KI erkennt noch kein Politikthema. Nenne zum Beispiel Bildung, Gesundheit, Steuern, Klima oder Wohnen.');
  const duty = s.politics.pendingDuty;
  if (duty && !analysis.topics.includes(duty.topic)) {
    return toast(`Deine Jahrespflicht verlangt einen Vorschlag zu ${POL_TOPICS.find(item => item.id === duty.topic)?.name || 'diesem Thema'}.`);
  }
  const topic = duty?.topic || analysis.topics[0];
  const billId = sample?.id || `custom-${s.politics.termNumber}-${s.play}-${s.politics.billVotes.length}`;
  if (s.politics.billVotes.some(vote => vote.id === billId && vote.term === s.politics.termNumber)) {
    return toast('Über diesen Vorschlag wurde in dieser Amtszeit bereits abgestimmt.');
  }
  s.politics.pendingBill = {
    id: billId,
    name: sample?.name || text,
    description: text,
    topic,
    direction: analysis.stance,
    topics: analysis.topics,
    groups: analysis.groups,
    confidence: analysis.confidence,
    custom: !sample
  };
  polHistory('Gesetzesvorschlag eingebracht: ' + (sample?.name || text.slice(0, 60)));
  if (duty) {
    s.politics.lastDuty = {
      title: duty.title,
      completed: true,
      outcome: 'Eigener Gesetzesvorschlag fristgerecht zur KI-Abstimmung eingereicht'
    };
    s.politics.pendingDuty = null;
    s.politics.trust = Math.min(30, s.politics.trust + 0.5);
    polHistory('Jahrespflicht erfüllt: Gesetzesvorschlag zu ' + POL_TOPICS.find(item => item.id === duty.topic).name);
  }
  polRender();
}

function polVoteBill() {
  const bill = s.politics.pendingBill;
  const party = polParty();
  if (!bill || !party || !POL_TOPICS.some(topic => topic.id === bill.topic)) return;
  const seatShares = [20, 17, 15, 13, 11, 9, 8, 7];
  const factions = POL_PARTIES.map((faction, index) => {
    const alignment = (faction.profile[bill.topic] || 0) * bill.direction;
    const governmentBonus = faction.id === party.id ? 20 : 0;
    const supportChance = polClamp(
      50 + alignment * 12 + governmentBonus + (s.politics.coalition - 50) * 0.18 + s.politics.trust * 0.1,
      5,
      95
    );
    const yes = Math.random() * 100 < supportChance;
    return { id: faction.id, name: faction.name, support: Math.round(supportChance), yes, seats: seatShares[index] };
  });
  const support = factions.reduce((sum, faction) => sum + (faction.yes ? faction.seats : 0), 0);
  const passed = support >= 50;
  s.politics.billVotes.unshift({
    id: bill.id,
    name: bill.name,
    topic: bill.topic,
    direction: bill.direction,
    term: s.politics.termNumber,
    passed,
    support,
    groups: factions
  });
  if (s.politics.billVotes.length > 20) s.politics.billVotes.length = 20;
  if (passed) {
    s.politics.reforms[bill.topic] = polClamp((s.politics.reforms[bill.topic] || 0) + bill.direction, -5, 5);
    s.politics.topicImpact[bill.topic] = (s.politics.topicImpact[bill.topic] || 0) + Math.max(0.5, 1 + bill.direction * 0.5);
    s.politics.trust = Math.min(30, s.politics.trust + 1);
  } else {
    s.politics.trust = Math.max(0, s.politics.trust - 0.5);
  }
  s.politics.pendingBill = null;
  polHistory('KI-Abstimmung: ' + bill.name.slice(0, 60) + ' ' + (passed ? 'angenommen' : 'abgelehnt') + ' (' + support + '%)');
  save();
  const topicName = POL_TOPICS.find(item => item.id === bill.topic)?.name || bill.topic;
  const rollCall = factions.map(faction => `${faction.name}: ${faction.yes ? 'Ja' : 'Nein'} (${faction.seats} Sitze)`).join(' · ');
  modal(`<h2>${passed ? '✅ Gesetz beschlossen' : '🗳️ Gesetz abgelehnt'}</h2><p><b>${polEscapeHtml(bill.name)}</b></p><p>Spielinterne KI-Auswertung: ${topicName} · ${bill.direction > 0 ? 'Ausbau/Förderung' : bill.direction < 0 ? 'Kürzung/Entlastung' : 'keine eindeutige Richtung'}.</p><p>Die simulierten Fraktionen stimmten mit <b>${support}%</b> der Sitze dafür. ${passed ? 'Die Reform wurde umgesetzt.' : 'Die Vorlage scheiterte an der Mehrheit.'}</p><p class="m">${rollCall}</p>`);
  polRender();
}

function polLegislationPanel() {
  if (s.politics.reelectionPending || !['council', 'state', 'federal', 'eu'].some(polHasSeat)) return '';
  let html = `<div class="card"><h3>📜 Gesetzesvorschläge & Abstimmungen</h3><p class="m">Verfasse selbst eine Vorlage. Die Spiel-KI zeigt erkannte Themen und politische Richtung an; anschließend stimmen simulierte Abgeordnete ab.</p>`;
  if (s.politics.pendingBill) {
    const bill = s.politics.pendingBill;
    html += `<p><b>${polEscapeHtml(bill.name)}</b></p><p>${polEscapeHtml(bill.description)}</p><p class="m">${polAnalysisText(bill)}</p><button class="btn" onclick="polVoteBill()">🤖 KI-Abstimmung starten</button>`;
  } else {
    html += `<textarea id="polBillDraft" maxlength="400" rows="3" oninput="polSetTextDraft('billDraft',this.value)" placeholder="Zum Beispiel: Wir fördern den Ausbau von Schulen und investieren in moderne Bildung." style="width:100%;margin:5px 0 8px;padding:10px;border-radius:10px">${polEscapeHtml(s.politics.billDraft)}</textarea><p class="m">Bis zu 400 Zeichen. Die Auswertung nutzt erkennbare Themenbegriffe und Haltungswörter; sie ist eine transparente Spielsimulation, kein externes Sprachmodell.</p><button class="btn" onclick="polProposeBill()">Gesetzesvorschlag einbringen</button><details style="margin-top:10px"><summary>Beispielvorlagen</summary><div class="grid" style="margin-top:8px">${POL_BILLS.map(bill => `<button class="btn" onclick="polSetTextDraft('billDraft','${bill.description}');polRender()">${bill.name}</button>`).join('')}</div></details>`;
  }
  const recent = s.politics.billVotes.filter(vote => vote.term === s.politics.termNumber && typeof vote.id === 'string').slice(0, 4);
  if (recent.length) html += `<h4>Letzte KI-Abstimmungen</h4><div class="grid">${recent.map(vote => `<div class="st"><b>${polEscapeHtml(vote.name || POL_BILLS.find(item => item.id === vote.id)?.name || 'Gesetzesvorschlag')}</b><span class="m">${vote.passed ? '✅ Angenommen' : '❌ Abgelehnt'} · ${vote.support}% der Sitze · ${POL_TOPICS.find(item => item.id === vote.topic)?.name || vote.topic}</span><span class="m">${(Array.isArray(vote.groups) ? vote.groups.filter(group => group && typeof group === 'object') : []).map(group => `${polEscapeHtml(group.name || 'Fraktion')}: ${group.yes === undefined ? group.support + '%' : group.yes ? 'Ja' : 'Nein'}${group.seats ? ` (${group.seats} Sitze)` : ''}`).join(' · ')}</span></div>`).join('')}</div>`;
  const reforms = POL_TOPICS.filter(topic => s.politics.reforms[topic.id]);
  if (reforms.length) html += `<p class="m">Umgesetzte Reformen: ${reforms.map(topic => `${topic.name} (${s.politics.reforms[topic.id] > 0 ? '+' : ''}${s.politics.reforms[topic.id]})`).join(' · ')}</p>`;
  html += `</div>`;
  return html;
}

function polOfficePanel(offices, majority) {
  const activeOffice = s.politics.offices.length > 0;
  let html = `<h3 style="margin-top:14px">Parlamentarische Mehrheiten</h3><p>Koalitionsunterstützung: <b>${s.politics.coalition}%</b> ${majority ? '✅ Mehrheit erreicht' : '· benötigt werden 50%'}</p>`;
  if (activeOffice) {
    const office = POL_OFFICES.find(item => item.id === s.politics.offices[0]);
    html += `<p class="m">Du kannst dein aktuelles Amt (${office?.name}) niederlegen, bevor du dich für ein anderes Amt bewirbst.</p><button class="btn" onclick="polLeaveOffice()">Amt niederlegen</button>`;
  }
  if (s.politics.coalitionTalks < 3 && !majority) html += `<button class="btn" onclick="polNegotiate()">🤝 Koalitionsgespräche führen (${s.politics.coalitionTalks}/3)</button>`;
  html += `<div class="grid" style="margin-top:10px">${offices.map(office => {
    const held = polHasOffice(office.id);
    const blocked = activeOffice && !held;
    const status = held ? '✅ Amt übernommen' : blocked ? '🔒 Ein politisches Amt ist bereits besetzt' : majority ? 'Mehrheit vorhanden' : '🔒 Parlamentsmehrheit nötig';
    const disabled = held || blocked || !majority;
    return `<div class="st">${office.icon} ${office.name}<br><span class="m">${status}</span><button class="btn" style="width:100%;margin-top:8px" ${disabled ? 'disabled' : ''} onclick="polTakeOffice('${office.id}')">${held ? 'Im Amt' : blocked ? 'Bereits ein Amt' : 'Amt übernehmen'}</button></div>`;
  }).join('')}</div>`;
  if (polHasOffice('kanzler')) {
    const wait = polSummitWait();
    const summitText = wait ? `Nächste Sitzung in ${Math.ceil(wait / 60)} Spielminuten` : 'An einer Sitzung des Europäischen Rates teilnehmen';
    html += `<div class="card"><h3>🇪🇺 Europäischer Rat</h3><p>Als Bundeskanzler:in vertrittst du Deutschland bei der Suche nach einer gemeinsamen Linie der Mitgliedstaaten. Bisher besucht: ${s.politics.summits} Sitzung(en).</p><button class="btn" ${polCanAttendSummit() ? '' : 'disabled'} onclick="polEuropeanCouncil()">${summitText}</button></div>`;
  }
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
  html += `<div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="st" style="min-width:0;overflow-wrap:anywhere">Aktueller Rang<b>${polHasOffice('kanzler') ? 'Bundeskanzler:in' : polHasOffice('bundespraesident') ? 'Bundespräsident:in' : polHasOffice('kommissionspraesident') ? 'Kommissionspräsident:in' : polHasOffice('bundesminister') ? 'Bundesminister:in' : polHasOffice('bundestagspraesident') ? 'Bundestagspräsident:in' : polHasSeat('federal') ? 'Bundestag' : polHasSeat('eu') ? 'Europaparlament' : polHasSeat('state') ? 'Landtag' : polHasSeat('council') ? 'Stadtrat' : 'Kandidat:in'}</b></div><div class="st" style="min-width:0;overflow-wrap:anywhere">Wählerzustimmung<b>${Math.round(ai.total)}%</b></div></div>`;
  html += `<h3 style="margin-top:14px">Parteiprogramm gestalten</h3><p class="m">Lege fest, welche Position deine Partei zu jedem Thema vertritt. Die Werte beeinflussen die Wählerzustimmung.</p><div class="grid">${POL_TOPICS.map(topic => `<label class="st">${topic.name}<input type="range" min="-2" max="2" step="1" value="${party.profile[topic.id]}" onchange="polSetPosition('${topic.id}',this.value)" style="width:100%"><span class="m">${party.profile[topic.id] < 0 ? 'Dagegen' : party.profile[topic.id] > 0 ? 'Dafür' : 'Neutral'} · ${party.profile[topic.id]}</span></label>`).join('')}</div>`;
  const activeOffice = POL_OFFICES.find(office => polHasOffice(office.id));
  if (activeOffice) html += `<p class="m">Dein einziges aktives politisches Amt: ${activeOffice.icon} ${activeOffice.name}. Gewählte Mandate bleiben davon unberührt.</p>`;
  if (s.politics.reelectionPending) {
    html += `<p class="m">⏳ Die Amtszeit ist abgelaufen. Du musst im ${polStage()?.name || 'Parlament'} Neuwahlen bestreiten, bevor du Gesetze beschließen oder ein neues Amt übernehmen kannst.</p>`;
  } else if (Number.isFinite(s.politics.termEndsAt)) {
    html += `<p class="m">Amtszeit: noch ${Math.max(0, Math.ceil((s.politics.termEndsAt - s.play) / 60))} Spielminuten (vier Spieljahre).</p>`;
  }

  if (campaign) {
    html += `<h3 style="margin-top:14px">Wahlkampf: ${stage.name}</h3><p class="m">Formuliere deine eigene Botschaft. Die transparente Spiel-KI erkennt Themen und Wählergruppen und zeigt ihre Resonanz. Noch ${3 - s.politics.actions} von 3 Aktionen.</p>`;
    html += `<label class="m" for="polCampaignDraft">Deine Wahlkampfbotschaft</label><textarea id="polCampaignDraft" maxlength="400" rows="3" oninput="polSetTextDraft('campaignDraft',this.value)" placeholder="Zum Beispiel: Wir investieren in moderne Schulen und fördern Ausbildung für junge Menschen." style="width:100%;margin:5px 0 8px;padding:10px;border-radius:10px">${polEscapeHtml(s.politics.campaignDraft)}</textarea><p class="m">Mindestens 20 Zeichen und ein erkennbares Politikthema. Die Themenanalyse ist eine Spielsimulation, kein externes Sprachmodell.</p>`;
    html += `<label class="m" for="polTopic">Wahlkampfthema</label><select id="polTopic" onchange="polSetTopic(this.value)" style="width:100%;margin:5px 0 10px;padding:10px;border-radius:10px">${POL_TOPICS.map(topic => `<option value="${topic.id}" ${s.politics.selectedTopic === topic.id ? 'selected' : ''}>${topic.name}</option>`).join('')}</select>`;
    html += `<label class="m" for="polGroup">Gesprächsfokus</label><select id="polGroup" onchange="polSetGroup(this.value)" style="width:100%;margin:5px 0 10px;padding:10px;border-radius:10px"><option value="all" ${s.politics.selectedGroup === 'all' ? 'selected' : ''}>Alle Wählergruppen</option>${POL_VOTERS.map(group => `<option value="${group.id}" ${s.politics.selectedGroup === group.id ? 'selected' : ''}>${group.name}</option>`).join('')}</select>`;
    html += `<div class="grid">${POL_TACTICS.map(tactic => `<button class="btn" style="min-height:78px" ${s.politics.actions >= 3 || s.m < tactic.cost ? 'disabled' : ''} onclick="polSetTactic('${tactic.id}');polCampaign()">${tactic.name}<br><small>${tactic.cost ? f(tactic.cost) : 'kostenlos'} · ${tactic.help}</small></button>`).join('')}</div>`;
    if (s.politics.lastCampaignAnalysis) {
      const last = s.politics.lastCampaignAnalysis;
      const reactions = Array.isArray(last.voterReactions)
        ? last.voterReactions.map(group => `${polEscapeHtml(group.name)} ${group.support}%`).join(' · ')
        : '';
      html += `<div class="st" style="margin-top:10px"><b>Resonanz der Spiel-KI: ${last.voterSupport}%</b><span>${polEscapeHtml(last.text)}</span><span class="m">${polAnalysisText(last)} · Wahlkampfeffekt ${last.impact}</span><span class="m">${reactions}</span></div>`;
    }
    html += `<div class="bar" style="margin-top:12px"><i style="width:${s.politics.actions / 3 * 100}%"></i></div>`;
    if (s.politics.actions >= 3) html += `<button class="btn" style="width:100%;margin-top:10px" onclick="polElection()">🗳️ Wahlergebnis ermitteln</button>`;
    if (offices.length && !s.politics.reelectionPending) html += polOfficePanel(offices, majority);
  } else if (routeChoice) {
    html += `<h3 style="margin-top:14px">Wähle deinen politischen Weg</h3><p>Im Stadtrat hast du ein Mandat gewonnen. Für den nächsten Wahlkampf entscheidest du dich zwischen Landes- und Europapolitik.</p><div class="grid"><button class="btn" onclick="polChooseRoute('germany')">🇩🇪 Landtag → Bundestag</button><button class="btn" onclick="polChooseRoute('europe')">🇪🇺 Europaparlament</button></div>`;
  } else if (offices.length && !s.politics.reelectionPending) {
    html += polOfficePanel(offices, majority);
  } else {
    html += `<p>Deine politische Laufbahn ist vorerst abgeschlossen. Du kannst weiterhin auf deine Ämter und Wahlergebnisse zurückblicken.</p>`;
  }

  html += polDutyPanel();
  html += polTravelPanel();
  html += polLegislationPanel();
  html += `<h3 style="margin-top:14px">Wähler-KI · ${stage?.voter || 'Parlament'}</h3><div class="grid">${ai.groups.map(group => `<div class="st">${group.name}<b>${Math.round(group.support)}%</b><span class="m">${group.weight}% Gewichtung</span></div>`).join('')}</div>`;
  if (s.politics.offices.length) {
    html += `<h3 style="margin-top:14px">Übernommene Ämter</h3><p>${s.politics.offices.map(id => POL_OFFICES.find(office => office.id === id)?.name).filter(Boolean).join(' · ')}</p>`;
  }
  html += `<h3 style="margin-top:14px">Politische Laufbahn</h3><p class="m">${s.politics.history.length ? s.politics.history.map(item => `• ${polEscapeHtml(item)}`).join('<br>') : 'Starte mit deiner ersten Kandidatur im Stadtrat.'}</p></div>`;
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

const polOriginalRefresh = rt;
rt = function () {
  if (tab === 2 && document.activeElement?.closest('#politicalCareer select, #politicalCareer textarea, #politicalCareer input')) return;
  polOriginalRefresh();
};

setInterval(polCheckTerm, 1000);
setInterval(polCheckDuty, 1000);
save();
