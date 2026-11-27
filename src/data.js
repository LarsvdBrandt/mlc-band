// Alle content van de site staat hier — makkelijk aan te passen.
// Bronnen: behoudvanbeleving.nl/artiesten/mlc-band, Weert Swingt-eventpagina en de jubileumflyer.

export const band = {
  name: 'MLC Band',
  region: 'Nederweert / Weert',
  email: 'info@mlcband.nl',
  facebook: 'https://www.facebook.com/profile.php?id=100063509196408',
  founded: 2014, // 12,5 jaar vóór november 2026
  bio: [
    'De MLC band is een band uit de regio Nederweert/Weert die muziek uit de top 2000 speelt.',
    'De meeste bandleden hebben al een lange basis in de muziek en in diverse bands gespeeld.',
    'Met hun passie voor muziek willen ze vooral gezelligheid brengen voor iedereen.',
  ],
}

// look: puur voor de geanimeerde poppetjes op het podium
export const members = [
  {
    id: 'wilma',
    name: 'Wilma',
    role: 'Zang',
    instrument: 'vocals',
    color: '#ff2d8a',
    look: { hair: 'bob', hairColor: '#c97b48', jacket: '#1c1a20', shirt: '#2a2730', legs: '#26232b' },
  },
  {
    id: 'raymond',
    name: 'Raymond',
    role: 'Zang & gitaar',
    instrument: 'guitar',
    color: '#ffc62b',
    look: { hair: 'spiky', hairColor: '#6b4a2f', jacket: '#5a3d2b', shirt: '#1e2433', legs: '#4f6fa3' },
  },
  {
    id: 'fleur',
    name: 'Fleur',
    role: 'Sax & gitaar',
    instrument: 'sax',
    color: '#29b6ff',
    look: { hair: 'long', hairColor: '#f1d27d', jacket: '#18181c', shirt: '#f3f3f3', legs: '#5b7db3' },
  },
  {
    id: 'rob',
    name: 'Rob',
    role: 'Toetsen',
    instrument: 'keys',
    color: '#a259ff',
    look: { hair: 'curly', hairColor: '#c8c8c8', jacket: '#2b3040', shirt: '#d9d9d9', legs: '#4f6fa3', glasses: true },
  },
  {
    id: 'marcel',
    name: 'Marcel',
    role: 'Bas',
    instrument: 'bass',
    color: '#39ff88',
    look: { hair: 'thin', hairColor: '#9a9a9a', jacket: '#141416', shirt: '#f3f3f3', legs: '#3f5f93' },
  },
  {
    id: 'ton',
    name: 'Ton',
    role: 'Drums',
    instrument: 'drums',
    color: '#ff7a1a',
    look: { hair: 'short', hairColor: '#b08a5a', jacket: '#26262b', shirt: '#4a4a52', legs: '#4f6fa3' },
  },
]

// Volgorde op het podium (drummer in het midden achteraan)
export const stageOrder = ['rob', 'raymond', 'wilma', 'ton', 'fleur', 'marcel']

// Optredens — voeg hier gewoon nieuwe toe. Komend/geweest wordt automatisch bepaald.
export const gigs = [
  {
    date: '2026-11-28',
    time: '20:00',
    title: '12,5 jaar MLC Band – Jubileumfeest',
    venue: 'Café-zaal Le Winne',
    address: 'Boeket 6, 6031 PR Nederweert',
    note: 'Gratis entree · consumpties contant (geen pin)',
    highlight: true,
    link: '#jubileum',
  },
  {
    date: '2026-11-06',
    title: 'Weert Swingt',
    venue: 'Stadscafé Du Commerce',
    address: 'Langstraat 65, Weert',
    note: 'Muziekavond in de binnenstad van Weert',
    link: 'https://behoudvanbeleving.nl/events/weert-swingt/',
  },
  {
    date: '2014-05-28',
    title: 'De MLC Band is geboren',
    venue: 'Regio Nederweert / Weert',
    note: 'Het begin van 12,5 jaar muziek, plezier en gezelligheid',
    milestone: true,
    yearOnly: true,
  },
]

export const party = {
  start: '2026-11-28T20:00:00+01:00',
  end: '2026-11-29T02:00:00+01:00',
  venue: 'Café-zaal Le Winne',
  street: 'Boeket 6',
  city: '6031 PR Nederweert',
  maps: 'https://www.google.com/maps/search/?api=1&query=Boeket+6+6031+PR+Nederweert',
}
