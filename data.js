// ============================================================
//  NEXUS — Live Data Configuration
//
//  Edit this file and refresh the browser to update the graph.
//  No server required — just save and reload.
//
//  HOW EDGES ARE BUILT:
//    ✦ Structural edges  → auto-generated: bubble → its departments
//    ✦ Affiliation edges → auto-generated: person.dept set     → person → dept
//    ✦ Employment edges  → auto-generated: person.employer set → person → company
//    ✦ Custom edges      → manually listed in connections[]
//
//  HOW POSITIONS ARE BUILT:
//    Cluster (bubble) positions are set manually below.
//    Department and person positions are AUTO-CALCULATED
//    using Fibonacci sphere distribution inside their parent bubble.
//    You never need to set x/y/z for inner nodes.
// ============================================================

const NEXUS_DATA = {

  // ============================================================
  //  BUBBLES  —  Institutions & Companies
  // ============================================================
  //
  //  Quick reference:
  //  ┌─────────────┬──────────────┬─────────────┬────────┬────────┐
  //  │ id          │ name         │ type        │ radius │ symbol │
  //  ├─────────────┼──────────────┼─────────────┼────────┼────────┤
  //  │ psu         │ Penn State   │ institution │ 55     │ shield │
  //  │ cmu         │ CMU          │ institution │ 50     │ cross  │
  //  │ google      │ Google       │ company     │ 35     │ arc    │
  //  │ microsoft   │ Microsoft    │ company     │ 35     │ squares│
  //  │ meta        │ Meta         │ company     │ 30     │infinity│
  //  └─────────────┴──────────────┴─────────────┴────────┴────────┘
  //
  //  FIELDS
  //    id        (required)  Unique key — referenced by depts, people, connections
  //    name      (required)  Display name
  //    type      (required)  'institution' | 'company'
  //    position  (required)  [x, y, z] center in 3D space
  //    radius    (required)  Bubble size — inner nodes auto-fit inside
  //    abbrev    (optional)  Short code shown as holographic symbol
  //    symbol    (optional)  'shield' | 'cross' | 'arc' | 'squares' | 'infinity' | 'text'
  //    founded   (optional)  Year
  //    size      (optional)  Employee / student count string
  //    location  (optional)  City, State
  //    notes     (optional)  Extra info in hover tooltip
  // ============================================================
  bubbles: [

    // ── INSTITUTIONS ──────────────────────────────────────────────────
    {
      id:       'psu',
      name:     'Penn State',
      type:     'institution',
      position: [0, 0, 0],          // Scene origin — other clusters spread from here
      radius:   55,
      abbrev:   'PSU',
      symbol:   'shield',
      founded:  1855,
      size:     '93,000 Students',
      location: 'University Park, PA',
      notes:    'Big Ten · Land-grant Research University',
    },
    {
      id:       'cmu',
      name:     'CMU',
      type:     'institution',
      position: [160, 12, 0],       // ~160 units to the right of PSU
      radius:   50,
      abbrev:   'CMU',
      symbol:   'cross',
      founded:  1900,
      size:     '15,000 Students',
      location: 'Pittsburgh, PA',
      notes:    'R1 Research University · Top-ranked CS & Robotics',
    },

    // ── COMPANIES ─────────────────────────────────────────────────────
    {
      id:       'google',
      name:     'Google',
      type:     'company',
      position: [-160, 80, 60],
      radius:   35,
      abbrev:   'GOOG',
      symbol:   'arc',
      founded:  1998,
      size:     '180,000 Employees',
      location: 'Mountain View, CA',
      notes:    'Alphabet Inc. · NASDAQ: GOOGL',
    },
    {
      id:       'microsoft',
      name:     'Microsoft',
      type:     'company',
      position: [220, -80, 45],
      radius:   35,
      abbrev:   'MSFT',
      symbol:   'squares',
      founded:  1975,
      size:     '220,000 Employees',
      location: 'Redmond, WA',
      notes:    'NASDAQ: MSFT · Azure · Office 365 · Xbox',
    },
    {
      id:       'meta',
      name:     'Meta',
      type:     'company',
      position: [-110, -105, 85],
      radius:   30,
      abbrev:   'META',
      symbol:   'infinity',
      founded:  2004,
      size:     '87,000 Employees',
      location: 'Menlo Park, CA',
      notes:    'NASDAQ: META · Facebook · Instagram · WhatsApp',
    },

  ],


  // ============================================================
  //  DEPARTMENTS  —  Academic / Organizational Units
  // ============================================================
  //
  //  Quick reference:
  //  ┌──────────┬─────────────┬────────┬────────────┬──────────┬─────────┐
  //  │ id       │ name        │ bubble │ undergrads │ graduates│ founded │
  //  ├──────────┼─────────────┼────────┼────────────┼──────────┼─────────┤
  //  │ psu_cs   │ CS Dept     │ psu    │ 1,200      │ 400      │ 1966    │
  //  │ psu_eng  │ Engineering │ psu    │ 4,800      │ 1,100    │ 1896    │
  //  │ psu_biz  │ Business    │ psu    │ 3,200      │ 800      │ 1953    │
  //  │ cmu_cs   │ CS          │ cmu    │ 800        │ 1,200    │ 1988    │
  //  │ cmu_rob  │ Robotics    │ cmu    │ —          │ 240      │ 1979    │
  //  └──────────┴─────────────┴────────┴────────────┴──────────┴─────────┘
  //
  //  FIELDS
  //    id          (required)  Unique key
  //    name        (required)  Short display name (shown as label)
  //    bubble      (required)  Parent bubble ID — placed inside that bubble automatically
  //    fullName    (optional)  Full formal name (shown in tooltip)
  //    undergrads  (optional)  Undergrad student count
  //    graduates   (optional)  Graduate student count
  //    faculty     (optional)  Faculty count
  //    founded     (optional)  Year founded
  //    rank        (optional)  Ranking string e.g. 'World #1'
  //    notes       (optional)  Extra info
  // ============================================================
  departments: [

    // ── Penn State ────────────────────────────────────────────────────
    {
      id:         'psu_cs',
      name:       'CS Dept',
      bubble:     'psu',
      fullName:   'Computer Science & Engineering',
      undergrads: 1200,
      graduates:  400,
      founded:    1966,
    },
    {
      id:         'psu_eng',
      name:       'Engineering',
      bubble:     'psu',
      fullName:   'College of Engineering',
      undergrads: 4800,
      graduates:  1100,
      founded:    1896,
    },
    {
      id:         'psu_biz',
      name:       'Business',
      bubble:     'psu',
      fullName:   'Smeal College of Business',
      undergrads: 3200,
      graduates:  800,
      founded:    1953,
    },

    // ── CMU ───────────────────────────────────────────────────────────
    {
      id:         'cmu_cs',
      name:       'CS',
      bubble:     'cmu',
      fullName:   'School of Computer Science',
      undergrads: 800,
      graduates:  1200,
      founded:    1988,
    },
    {
      id:         'cmu_rob',
      name:       'Robotics',
      bubble:     'cmu',
      fullName:   'Robotics Institute',
      graduates:  240,
      faculty:    85,
      founded:    1979,
      rank:       'World #1',
    },

  ],


  // ============================================================
  //  PEOPLE  —  Individuals
  // ============================================================
  //
  //  Quick reference:
  //  ┌────────┬───────────────┬───────────┬──────────┬───────────┬──────────────────────────┐
  //  │ id     │ name          │ bubble    │ dept     │ employer  │ role                     │
  //  ├────────┼───────────────┼───────────┼──────────┼───────────┼──────────────────────────┤
  //  │ alice  │ Alice Chen    │ psu       │ psu_cs   │ google    │ Software Eng. L4         │
  //  │ bob    │ Bob Kumar     │ psu       │ psu_eng  │ microsoft │ Senior PM                │
  //  │ carol  │ Carol Wu      │ psu       │ psu_cs   │ meta      │ Software Eng. E4         │
  //  │ dave   │ Dave Park     │ cmu       │ cmu_cs   │ google    │ Research Scientist        │
  //  │ eve    │ Eve Santos    │ cmu       │ cmu_rob  │ microsoft │ Robotics Engineer         │
  //  │ sarah  │ Sarah Lin     │ google    │ —        │ google    │ Staff Engineer · Ads      │
  //  │ marcus │ Marcus Webb   │ google    │ —        │ google    │ Senior PM · Maps          │
  //  │ priya  │ Priya Nair    │ google    │ —        │ google    │ Research Scientist · Brain│
  //  │ jason  │ Jason Kim     │ google    │ —        │ google    │ Principal UX · YouTube    │
  //  │ rachel │ Rachel Torres │ google    │ —        │ google    │ Eng. Manager · Search     │
  //  │ tom    │ Tom Bradley   │ microsoft │ —        │ microsoft │ Principal Eng. · Azure    │
  //  │ aisha  │ Aisha Johnson │ microsoft │ —        │ microsoft │ Senior PM · Teams         │
  //  │ carlos │ Carlos Rivera │ microsoft │ —        │ microsoft │ SWE II · Xbox             │
  //  │ nina   │ Nina Patel    │ microsoft │ —        │ microsoft │ Data Scientist · Copilot  │
  //  │ jake   │ Jake Morrison │ meta      │ —        │ meta      │ SWE E5 · Instagram        │
  //  │ linda  │ Linda Zhang   │ meta      │ —        │ meta      │ Research Eng. · AR/VR     │
  //  │ omar   │ Omar Hassan   │ meta      │ —        │ meta      │ PM · WhatsApp             │
  //  └────────┴───────────────┴───────────┴──────────┴───────────┴──────────────────────────┘
  //
  //  FIELDS
  //    id         (required)  Unique key
  //    name       (required)  Full display name
  //    bubble     (required)  Which bubble they appear INSIDE
  //    dept       (optional)  Dept ID → auto-creates AFFILIATION edge to that dept
  //    employer   (optional)  Bubble ID → auto-creates EMPLOYMENT edge to that company
  //    role       (optional)  Job title at employer
  //    team       (optional)  Team or division at employer
  //    degree     (optional)  Degree earned
  //    graduated  (optional)  Graduation year
  //    gpa        (optional)  GPA string
  //    notes      (optional)  Free-text shown in hover tooltip
  // ============================================================
  people: [

    // ── Penn State ────────────────────────────────────────────────────
    {
      id:          'alice',
      name:        'Alice Chen',
      bubble:      'psu',
      dept:        'psu_cs',
      employer:    'google',
      role:        'Software Engineer L4',
      team:        'Search Infrastructure',
      degree:      'BS Computer Science',
      graduated:   2022,
      gpa:         '3.9',
      notes:       "Dean's List · Honors",
      initials:    'AC',
      tenure:      '3 years',
      stars:       4,
      connections: 27,
    },
    {
      id:          'bob',
      name:        'Bob Kumar',
      bubble:      'psu',
      dept:        'psu_eng',
      employer:    'microsoft',
      role:        'Senior Product Manager',
      team:        'Azure Cloud',
      degree:      'BS Mechanical Engineering',
      graduated:   2021,
      notes:       'Minors: CS, Business',
      initials:    'BK',
      tenure:      '2 years',
      stars:       3,
      connections: 19,
    },
    {
      id:          'carol',
      name:        'Carol Wu',
      bubble:      'psu',
      dept:        'psu_cs',
      employer:    'meta',
      role:        'Software Engineer E4',
      team:        'Core Infrastructure',
      degree:      'BS Computer Science',
      graduated:   2022,
      notes:       'Coursemate with Alice Chen',
      initials:    'CW',
      tenure:      '3 years',
      stars:       4,
      connections: 23,
    },

    // ── CMU ───────────────────────────────────────────────────────────
    {
      id:          'dave',
      name:        'Dave Park',
      bubble:      'cmu',
      dept:        'cmu_cs',
      employer:    'google',
      role:        'Research Scientist',
      team:        'Google Brain / DeepMind',
      degree:      'PhD Computer Science',
      graduated:   2023,
      notes:       'Advisor: Prof. James Stout',
      initials:    'DP',
      tenure:      '2 years',
      stars:       5,
      connections: 31,
    },
    {
      id:          'eve',
      name:        'Eve Santos',
      bubble:      'cmu',
      dept:        'cmu_rob',
      employer:    'microsoft',
      role:        'Robotics Engineer',
      team:        'HoloLens Mixed Reality',
      degree:      'MS Robotics',
      graduated:   2023,
      notes:       'Thesis: Dexterous Grasping',
      initials:    'ES',
      tenure:      '2 years',
      stars:       4,
      connections: 18,
    },

    // ── Google ────────────────────────────────────────────────────────
    {
      id:          'sarah',
      name:        'Sarah Lin',
      bubble:      'google',
      employer:    'google',
      role:        'Staff Software Engineer',
      team:        'Google Ads',
      degree:      'MS Computer Science',
      graduated:   2016,
      notes:       'Stanford · 8 years at Google',
      initials:    'SL',
      tenure:      '8 years',
      stars:       5,
      connections: 142,
    },
    {
      id:          'marcus',
      name:        'Marcus Webb',
      bubble:      'google',
      employer:    'google',
      role:        'Senior Product Manager',
      team:        'Google Maps',
      degree:      'MBA',
      graduated:   2018,
      notes:       'Wharton · Previously Apple Maps',
      initials:    'MW',
      tenure:      '6 years',
      stars:       4,
      connections: 88,
    },
    {
      id:          'priya',
      name:        'Priya Nair',
      bubble:      'google',
      employer:    'google',
      role:        'Research Scientist',
      team:        'Google DeepMind',
      degree:      'PhD Machine Learning',
      graduated:   2020,
      notes:       'MIT · 12 patents · NeurIPS 2023',
      initials:    'PN',
      tenure:      '4 years',
      stars:       5,
      connections: 76,
    },
    {
      id:          'jason',
      name:        'Jason Kim',
      bubble:      'google',
      employer:    'google',
      role:        'Principal UX Designer',
      team:        'YouTube',
      degree:      'BFA Interaction Design',
      graduated:   2014,
      notes:       'RISD · Led Shorts redesign',
      initials:    'JK',
      tenure:      '10 years',
      stars:       4,
      connections: 64,
    },
    {
      id:          'rachel',
      name:        'Rachel Torres',
      bubble:      'google',
      employer:    'google',
      role:        'Engineering Manager',
      team:        'Search Quality',
      degree:      'BS Computer Science',
      graduated:   2013,
      notes:       'Georgia Tech · Manages 18 engineers',
      initials:    'RT',
      tenure:      '11 years',
      stars:       5,
      connections: 203,
    },

    // ── Microsoft ─────────────────────────────────────────────────────
    {
      id:          'tom',
      name:        'Tom Bradley',
      bubble:      'microsoft',
      employer:    'microsoft',
      role:        'Principal Engineer',
      team:        'Azure Kubernetes Service',
      degree:      'MS Computer Science',
      graduated:   2012,
      notes:       'Waterloo · Open-source contributor',
      initials:    'TB',
      tenure:      '12 years',
      stars:       5,
      connections: 187,
    },
    {
      id:          'aisha',
      name:        'Aisha Johnson',
      bubble:      'microsoft',
      employer:    'microsoft',
      role:        'Senior Program Manager',
      team:        'Microsoft Teams',
      degree:      'BS Information Systems',
      graduated:   2017,
      notes:       'Michigan · Teams has 320M users',
      initials:    'AJ',
      tenure:      '7 years',
      stars:       4,
      connections: 95,
    },
    {
      id:          'carlos',
      name:        'Carlos Rivera',
      bubble:      'microsoft',
      employer:    'microsoft',
      role:        'Software Engineer II',
      team:        'Xbox Game Studios',
      degree:      'BS Software Engineering',
      graduated:   2021,
      notes:       'UT Austin · Game engine tooling',
      initials:    'CR',
      tenure:      '3 years',
      stars:       3,
      connections: 41,
    },
    {
      id:          'nina',
      name:        'Nina Patel',
      bubble:      'microsoft',
      employer:    'microsoft',
      role:        'Data Scientist',
      team:        'Microsoft AI / Copilot',
      degree:      'MS Data Science',
      graduated:   2022,
      notes:       'Columbia · LLM fine-tuning research',
      initials:    'NP',
      tenure:      '2 years',
      stars:       3,
      connections: 38,
    },

    // ── Meta ─────────────────────────────────────────────────────────
    {
      id:          'jake',
      name:        'Jake Morrison',
      bubble:      'meta',
      employer:    'meta',
      role:        'Software Engineer E5',
      team:        'Instagram Reels',
      degree:      'BS Computer Science',
      graduated:   2019,
      notes:       'Berkeley · Ranking algorithm lead',
      initials:    'JM',
      tenure:      '5 years',
      stars:       4,
      connections: 67,
    },
    {
      id:          'linda',
      name:        'Linda Zhang',
      bubble:      'meta',
      employer:    'meta',
      role:        'Research Engineer',
      team:        'Reality Labs · AR/VR',
      degree:      'PhD Human-Computer Interaction',
      graduated:   2021,
      notes:       'CMU · Ray Ban Stories team',
      initials:    'LZ',
      tenure:      '3 years',
      stars:       4,
      connections: 52,
    },
    {
      id:          'omar',
      name:        'Omar Hassan',
      bubble:      'meta',
      employer:    'meta',
      role:        'Product Manager',
      team:        'WhatsApp Business',
      degree:      'BS Business + CS',
      graduated:   2018,
      notes:       'NYU · 200M business users target',
      initials:    'OH',
      tenure:      '6 years',
      stars:       4,
      connections: 73,
    },

  ],


  // ============================================================
  //  CONNECTIONS  —  Custom Edges
  // ============================================================
  //
  //  Employment and affiliation edges are AUTO-GENERATED from
  //  people[].employer and people[].dept above.
  //  Only add edges here that aren't covered by those.
  //
  //  Quick reference:
  //  ┌───────┬───────────┬──────────────┬───────┬──────────────────────┐
  //  │ from  │ to        │ type         │ count │ label                │
  //  ├───────┼───────────┼──────────────┼───────┼──────────────────────┤
  //  │ alice │ carol     │ social       │ 1     │ ROOMMATES            │
  //  │ dave  │ eve       │ social       │ 1     │ COLLABORATORS        │
  //  │ psu   │ cmu       │ alumni       │ 127   │ 127 SHARED ALUMNI    │
  //  │ psu   │ google    │ alumni       │ 312   │ 312 ALUMNI           │
  //  │ psu   │ microsoft │ alumni       │ 198   │ 198 ALUMNI           │
  //  │ psu   │ meta      │ alumni       │ 87    │ 87 ALUMNI            │
  //  │ cmu   │ google    │ alumni       │ 284   │ 284 ALUMNI           │
  //  │ cmu   │ microsoft │ alumni       │ 156   │ 156 ALUMNI           │
  //  │ cmu   │ meta      │ alumni       │ 62    │ 62 ALUMNI            │
  //  └───────┴───────────┴──────────────┴───────┴──────────────────────┘
  //
  //  FIELDS
  //    from       (required)  Source node ID
  //    to         (required)  Target node ID
  //    type       (required)  'social' | 'alumni' | 'research' | 'custom'
  //    label      (optional)  Short text shown on the edge line
  //    count      (optional)  Number shown large in the hover tooltip
  //    breakdown  (optional)  { "Category": value, ... } — rendered as detail lines
  // ============================================================
  connections: [

    // ── Social connections ────────────────────────────────────────────
    {
      from:  'alice',
      to:    'carol',
      type:  'social',
      label: 'ROOMMATES',
      count: 1,
      breakdown: {
        'Connection':  'Roommates',
        'Location':    'Beaver Hall, Room 214',
        'Since':       '2020',
      },
    },
    {
      from:  'dave',
      to:    'eve',
      type:  'social',
      label: 'COLLABORATORS',
      count: 1,
      breakdown: {
        'Connection': 'Research Collaborators',
        'Period':     'CMU 2022–2023',
        'Paper':      '"Learning Dexterous Manipulation" (2023)',
      },
    },

    // ── Google internal ───────────────────────────────────────────────
    {
      from:  'priya',
      to:    'rachel',
      type:  'social',
      label: 'CROSS-TEAM',
      count: 1,
      breakdown: {
        'Connection': 'Research × Search Quality',
        'Project':    'AI-powered ranking initiative',
        'Since':      '2022',
      },
    },
    {
      from:  'sarah',
      to:    'marcus',
      type:  'social',
      label: 'PARTNERS',
      count: 1,
      breakdown: {
        'Connection': 'Eng. + PM partnership',
        'Project':    'Ads bidding overhaul Q3 2023',
      },
    },
    {
      from:  'jason',
      to:    'priya',
      type:  'social',
      label: 'COLLABORATORS',
      count: 1,
      breakdown: {
        'Connection': 'UX × AI Research',
        'Project':    'Generative search UI design',
        'Since':      '2023',
      },
    },

    // ── Microsoft internal ────────────────────────────────────────────
    {
      from:  'tom',
      to:    'aisha',
      type:  'social',
      label: 'PARTNERS',
      count: 1,
      breakdown: {
        'Connection': 'Infra × PM',
        'Project':    'Teams on Azure migration',
        'Since':      '2021',
      },
    },
    {
      from:  'nina',
      to:    'aisha',
      type:  'social',
      label: 'CROSS-TEAM',
      count: 1,
      breakdown: {
        'Connection': 'Data Science × PM',
        'Project':    'Copilot metrics dashboard',
        'Since':      '2023',
      },
    },

    // ── Meta internal ─────────────────────────────────────────────────
    {
      from:  'jake',
      to:    'linda',
      type:  'social',
      label: 'COLLABORATORS',
      count: 1,
      breakdown: {
        'Connection': 'Reels × AR/VR',
        'Project':    'AR effects for Reels',
        'Since':      '2022',
      },
    },
    {
      from:  'linda',
      to:    'omar',
      type:  'social',
      label: 'PARTNERS',
      count: 1,
      breakdown: {
        'Connection': 'Research × Product',
        'Project':    'WhatsApp AR stickers',
        'Since':      '2023',
      },
    },

    // ── Alumni cross-company (existing people at companies) ───────────
    {
      from:  'alice',
      to:    'dave',
      type:  'social',
      label: 'COLLEAGUES',
      count: 1,
      breakdown: {
        'Connection': 'Both at Google',
        'Teams':      'Search Infra × DeepMind',
        'Met':        'Google All-Hands 2023',
      },
    },
    {
      from:  'bob',
      to:    'eve',
      type:  'social',
      label: 'COLLEAGUES',
      count: 1,
      breakdown: {
        'Connection': 'Both at Microsoft',
        'Teams':      'Azure × HoloLens',
        'Met':        'Microsoft hackathon 2023',
      },
    },

    // ── Cross-institutional ───────────────────────────────────────────
    {
      from:  'psu',
      to:    'cmu',
      type:  'alumni',
      label: '127 SHARED ALUMNI',
      count: 127,
      breakdown: {
        'Graduate Programs':       58,
        'Research Collaborations': 31,
        'Faculty Exchanges':       24,
        'Joint Publications':      14,
      },
    },

    // ── PSU → Companies ───────────────────────────────────────────────
    {
      from:  'psu',
      to:    'google',
      type:  'alumni',
      label: '312 ALUMNI',
      count: 312,
      breakdown: {
        'Software Engineering': 148,
        'Product Management':    67,
        'Research & AI':         52,
        'Design & UX':           28,
        'Other Roles':           17,
      },
    },
    {
      from:  'psu',
      to:    'microsoft',
      type:  'alumni',
      label: '198 ALUMNI',
      count: 198,
      breakdown: {
        'Software Engineering': 89,
        'Azure & Cloud':        45,
        'Product Management':   38,
        'Research':             26,
      },
    },
    {
      from:  'psu',
      to:    'meta',
      type:  'alumni',
      label: '87 ALUMNI',
      count: 87,
      breakdown: {
        'Software Engineering': 42,
        'Infrastructure':       28,
        'Product Management':   17,
      },
    },

    // ── CMU → Companies ───────────────────────────────────────────────
    {
      from:  'cmu',
      to:    'google',
      type:  'alumni',
      label: '284 ALUMNI',
      count: 284,
      breakdown: {
        'AI & Machine Learning':  112,
        'Software Engineering':    98,
        'Robotics':                41,
        'Product':                 33,
      },
    },
    {
      from:  'cmu',
      to:    'microsoft',
      type:  'alumni',
      label: '156 ALUMNI',
      count: 156,
      breakdown: {
        'Research':             68,
        'Software Engineering': 52,
        'AI Platform':          36,
      },
    },
    {
      from:  'cmu',
      to:    'meta',
      type:  'alumni',
      label: '62 ALUMNI',
      count: 62,
      breakdown: {
        'AI Research':          28,
        'Software Engineering': 22,
        'AR/VR Platform':       12,
      },
    },

  ],

};
