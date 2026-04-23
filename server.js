'use strict';

const express = require('express');
const path    = require('path');
const fs      = require('fs');
const XLSX    = require('xlsx');
const multer  = require('multer');

const app       = express();
const PORT      = 3000;
const DATA_FILE = path.join(__dirname, 'data.xlsx');
const upload    = multer({ storage: multer.memoryStorage() });

app.use(express.json({ limit: '10mb' }));
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ── Default data (seeded on first run) ────────────────────────
const DEFAULT_NODES = [
  // ── Bubbles ────────────────────────────────────────────────
  { id:'psu',       label:'PENN STATE',    type:'institution', ticker:'PSU',  symbol:'shield',   x:0,    y:0,    z:0,   r:55, colorTheme:'blue',  founded:1855, size:'93,000 Students',    location:'University Park, PA', notes:'Big Ten · Land-grant Research University', domain:'psu.edu' },
  { id:'cmu',       label:'CMU',           type:'institution', ticker:'CMU',  symbol:'cross',    x:160,  y:12,   z:0,   r:50, colorTheme:'blue',  founded:1900, size:'15,000 Students',    location:'Pittsburgh, PA',      notes:'R1 Research University · Top-ranked CS & Robotics', domain:'cmu.edu' },
  { id:'google',    label:'GOOGLE',        type:'company',     ticker:'GOOG', symbol:'arc',      x:-160, y:80,   z:60,  r:35, colorTheme:'green', founded:1998, size:'180,000 Employees',  location:'Mountain View, CA',   notes:'Alphabet Inc. · NASDAQ: GOOGL', domain:'google.com' },
  { id:'microsoft', label:'MICROSOFT',     type:'company',     ticker:'MSFT', symbol:'squares',  x:220,  y:-80,  z:45,  r:35, colorTheme:'green', founded:1975, size:'220,000 Employees',  location:'Redmond, WA',         notes:'NASDAQ: MSFT · Azure · Office 365 · Xbox', domain:'microsoft.com' },
  { id:'meta',      label:'META',          type:'company',     ticker:'META', symbol:'infinity', x:-110, y:-105, z:85,  r:30, colorTheme:'green', founded:2004, size:'87,000 Employees',   location:'Menlo Park, CA',      notes:'NASDAQ: META · Facebook · Instagram · WhatsApp', domain:'meta.com' },

  // ── Departments ────────────────────────────────────────────
  { id:'psu_cs',  label:'CS DEPT',     type:'department', parentBubble:'psu', fullName:'Computer Science & Engineering', undergrads:1200, graduates:400,  founded:1966 },
  { id:'psu_eng', label:'ENGINEERING', type:'department', parentBubble:'psu', fullName:'College of Engineering',         undergrads:4800, graduates:1100, founded:1896 },
  { id:'psu_biz', label:'BUSINESS',    type:'department', parentBubble:'psu', fullName:'Smeal College of Business',      undergrads:3200, graduates:800,  founded:1953 },
  { id:'cmu_cs',  label:'CS',          type:'department', parentBubble:'cmu', fullName:'School of Computer Science',     undergrads:800,  graduates:1200, founded:1988 },
  { id:'cmu_rob', label:'ROBOTICS',    type:'department', parentBubble:'cmu', fullName:'Robotics Institute',             graduates:240,   faculty:85,     founded:1979, rank:'World #1' },

  // ── People — PSU ───────────────────────────────────────────
  { id:'alice', label:'ALICE CHEN',  type:'person', parentBubble:'psu', parentDept:'psu_cs',  employer:'google',    role:'Software Engineer L4',    team:'Search Infrastructure',    degree:'BS Computer Science',        graduated:2022, gpa:'3.9', notes:"Dean's List · Honors",                 initials:'AC', tenure:'3 years',  stars:4, connections:27  },
  { id:'bob',   label:'BOB KUMAR',   type:'person', parentBubble:'psu', parentDept:'psu_eng', employer:'microsoft', role:'Senior Product Manager',  team:'Azure Cloud',              degree:'BS Mechanical Engineering',  graduated:2021,           notes:'Minors: CS, Business',                initials:'BK', tenure:'2 years',  stars:3, connections:19  },
  { id:'carol', label:'CAROL WU',    type:'person', parentBubble:'psu', parentDept:'psu_cs',  employer:'meta',      role:'Software Engineer E4',    team:'Core Infrastructure',      degree:'BS Computer Science',        graduated:2022,           notes:'Coursemate with Alice Chen',          initials:'CW', tenure:'3 years',  stars:4, connections:23  },

  // ── People — CMU ───────────────────────────────────────────
  { id:'dave',  label:'DAVE PARK',   type:'person', parentBubble:'cmu', parentDept:'cmu_cs',  employer:'google',    role:'Research Scientist',      team:'Google Brain / DeepMind',  degree:'PhD Computer Science',       graduated:2023,           notes:'Advisor: Prof. James Stout',          initials:'DP', tenure:'2 years',  stars:5, connections:31  },
  { id:'eve',   label:'EVE SANTOS',  type:'person', parentBubble:'cmu', parentDept:'cmu_rob', employer:'microsoft', role:'Robotics Engineer',       team:'HoloLens Mixed Reality',   degree:'MS Robotics',                graduated:2023,           notes:'Thesis: Dexterous Grasping',          initials:'ES', tenure:'2 years',  stars:4, connections:18  },

  // ── People — Google ────────────────────────────────────────
  { id:'sarah',  label:'SARAH LIN',     type:'person', parentBubble:'google',    employer:'google',    role:'Staff Software Engineer',   team:'Google Ads',          degree:'MS Computer Science',       graduated:2016, notes:'Stanford · 8 years at Google',           initials:'SL', tenure:'8 years',  stars:5, connections:142 },
  { id:'marcus', label:'MARCUS WEBB',   type:'person', parentBubble:'google',    employer:'google',    role:'Senior Product Manager',    team:'Google Maps',         degree:'MBA',                       graduated:2018, notes:'Wharton · Previously Apple Maps',         initials:'MW', tenure:'6 years',  stars:4, connections:88  },
  { id:'priya',  label:'PRIYA NAIR',    type:'person', parentBubble:'google',    employer:'google',    role:'Research Scientist',        team:'Google DeepMind',     degree:'PhD Machine Learning',      graduated:2020, notes:'MIT · 12 patents · NeurIPS 2023',         initials:'PN', tenure:'4 years',  stars:5, connections:76  },
  { id:'jason',  label:'JASON KIM',     type:'person', parentBubble:'google',    employer:'google',    role:'Principal UX Designer',     team:'YouTube',             degree:'BFA Interaction Design',    graduated:2014, notes:'RISD · Led Shorts redesign',              initials:'JK', tenure:'10 years', stars:4, connections:64  },
  { id:'rachel', label:'RACHEL TORRES', type:'person', parentBubble:'google',    employer:'google',    role:'Engineering Manager',       team:'Search Quality',      degree:'BS Computer Science',       graduated:2013, notes:'Georgia Tech · Manages 18 engineers',     initials:'RT', tenure:'11 years', stars:5, connections:203 },

  // ── People — Microsoft ─────────────────────────────────────
  { id:'tom',    label:'TOM BRADLEY',   type:'person', parentBubble:'microsoft', employer:'microsoft', role:'Principal Engineer',         team:'Azure Kubernetes Service',degree:'MS Computer Science',       graduated:2012, notes:'Waterloo · Open-source contributor',      initials:'TB', tenure:'12 years', stars:5, connections:187 },
  { id:'aisha',  label:'AISHA JOHNSON', type:'person', parentBubble:'microsoft', employer:'microsoft', role:'Senior Program Manager',     team:'Microsoft Teams',     degree:'BS Information Systems',    graduated:2017, notes:'Michigan · Teams has 320M users',         initials:'AJ', tenure:'7 years',  stars:4, connections:95  },
  { id:'carlos', label:'CARLOS RIVERA', type:'person', parentBubble:'microsoft', employer:'microsoft', role:'Software Engineer II',       team:'Xbox Game Studios',   degree:'BS Software Engineering',   graduated:2021, notes:'UT Austin · Game engine tooling',         initials:'CR', tenure:'3 years',  stars:3, connections:41  },
  { id:'nina',   label:'NINA PATEL',    type:'person', parentBubble:'microsoft', employer:'microsoft', role:'Data Scientist',             team:'Microsoft AI / Copilot',degree:'MS Data Science',           graduated:2022, notes:'Columbia · LLM fine-tuning research',     initials:'NP', tenure:'2 years',  stars:3, connections:38  },

  // ── People — Meta ──────────────────────────────────────────
  { id:'jake',   label:'JAKE MORRISON', type:'person', parentBubble:'meta',      employer:'meta',      role:'Software Engineer E5',       team:'Instagram Reels',     degree:'BS Computer Science',       graduated:2019, notes:'Berkeley · Ranking algorithm lead',       initials:'JM', tenure:'5 years',  stars:4, connections:67  },
  { id:'linda',  label:'LINDA ZHANG',   type:'person', parentBubble:'meta',      employer:'meta',      role:'Research Engineer',          team:'Reality Labs · AR/VR',degree:'PhD Human-Computer Interaction',graduated:2021,notes:'CMU · Ray Ban Stories team',          initials:'LZ', tenure:'3 years',  stars:4, connections:52  },
  { id:'omar',   label:'OMAR HASSAN',   type:'person', parentBubble:'meta',      employer:'meta',      role:'Product Manager',            team:'WhatsApp Business',   degree:'BS Business + CS',          graduated:2018, notes:'NYU · 200M business users target',        initials:'OH', tenure:'6 years',  stars:4, connections:73  },
];

const DEFAULT_EDGES = [
  // ── Structural: bubble → dept ──────────────────────────────
  { id:'e_psu_psu_cs',  from:'psu', to:'psu_cs',  label:'DEPT', strong:0, count:1, tooltip:'Computer Science & Engineering' },
  { id:'e_psu_psu_eng', from:'psu', to:'psu_eng', label:'DEPT', strong:0, count:1, tooltip:'College of Engineering' },
  { id:'e_psu_psu_biz', from:'psu', to:'psu_biz', label:'DEPT', strong:0, count:1, tooltip:'Smeal College of Business' },
  { id:'e_cmu_cmu_cs',  from:'cmu', to:'cmu_cs',  label:'DEPT', strong:0, count:1, tooltip:'School of Computer Science' },
  { id:'e_cmu_cmu_rob', from:'cmu', to:'cmu_rob', label:'DEPT', strong:0, count:1, tooltip:'Robotics Institute' },

  // ── Affiliation: person → dept ─────────────────────────────
  { id:'e_alice_psu_cs',  from:'alice', to:'psu_cs',  label:'ALUMNI', strong:0, count:1, tooltip:'Alice Chen · BS Computer Science, Class of 2022' },
  { id:'e_bob_psu_eng',   from:'bob',   to:'psu_eng', label:'ALUMNI', strong:0, count:1, tooltip:'Bob Kumar · BS Mechanical Engineering, Class of 2021' },
  { id:'e_carol_psu_cs',  from:'carol', to:'psu_cs',  label:'ALUMNI', strong:0, count:1, tooltip:'Carol Wu · BS Computer Science, Class of 2022' },
  { id:'e_dave_cmu_cs',   from:'dave',  to:'cmu_cs',  label:'ALUMNI', strong:0, count:1, tooltip:'Dave Park · PhD Computer Science, Class of 2023' },
  { id:'e_eve_cmu_rob',   from:'eve',   to:'cmu_rob', label:'ALUMNI', strong:0, count:1, tooltip:'Eve Santos · MS Robotics, Class of 2023' },

  // ── Employment: person → employer ──────────────────────────
  { id:'e_alice_google',     from:'alice',  to:'google',    label:'EMPLOYEE', strong:1, count:1, tooltip:'Alice Chen · Software Engineer L4' },
  { id:'e_bob_microsoft',    from:'bob',    to:'microsoft', label:'EMPLOYEE', strong:1, count:1, tooltip:'Bob Kumar · Senior Product Manager' },
  { id:'e_carol_meta',       from:'carol',  to:'meta',      label:'EMPLOYEE', strong:1, count:1, tooltip:'Carol Wu · Software Engineer E4' },
  { id:'e_dave_google',      from:'dave',   to:'google',    label:'EMPLOYEE', strong:1, count:1, tooltip:'Dave Park · Research Scientist' },
  { id:'e_eve_microsoft',    from:'eve',    to:'microsoft', label:'EMPLOYEE', strong:1, count:1, tooltip:'Eve Santos · Robotics Engineer' },
  { id:'e_sarah_google',     from:'sarah',  to:'google',    label:'EMPLOYEE', strong:1, count:1, tooltip:'Sarah Lin · Staff Software Engineer' },
  { id:'e_marcus_google',    from:'marcus', to:'google',    label:'EMPLOYEE', strong:1, count:1, tooltip:'Marcus Webb · Senior Product Manager' },
  { id:'e_priya_google',     from:'priya',  to:'google',    label:'EMPLOYEE', strong:1, count:1, tooltip:'Priya Nair · Research Scientist' },
  { id:'e_jason_google',     from:'jason',  to:'google',    label:'EMPLOYEE', strong:1, count:1, tooltip:'Jason Kim · Principal UX Designer' },
  { id:'e_rachel_google',    from:'rachel', to:'google',    label:'EMPLOYEE', strong:1, count:1, tooltip:'Rachel Torres · Engineering Manager' },
  { id:'e_tom_microsoft',    from:'tom',    to:'microsoft', label:'EMPLOYEE', strong:1, count:1, tooltip:'Tom Bradley · Principal Engineer' },
  { id:'e_aisha_microsoft',  from:'aisha',  to:'microsoft', label:'EMPLOYEE', strong:1, count:1, tooltip:'Aisha Johnson · Senior Program Manager' },
  { id:'e_carlos_microsoft', from:'carlos', to:'microsoft', label:'EMPLOYEE', strong:1, count:1, tooltip:'Carlos Rivera · Software Engineer II' },
  { id:'e_nina_microsoft',   from:'nina',   to:'microsoft', label:'EMPLOYEE', strong:1, count:1, tooltip:'Nina Patel · Data Scientist' },
  { id:'e_jake_meta',        from:'jake',   to:'meta',      label:'EMPLOYEE', strong:1, count:1, tooltip:'Jake Morrison · Software Engineer E5' },
  { id:'e_linda_meta',       from:'linda',  to:'meta',      label:'EMPLOYEE', strong:1, count:1, tooltip:'Linda Zhang · Research Engineer' },
  { id:'e_omar_meta',        from:'omar',   to:'meta',      label:'EMPLOYEE', strong:1, count:1, tooltip:'Omar Hassan · Product Manager' },

  // ── Social connections ─────────────────────────────────────
  { id:'e_alice_carol',   from:'alice',  to:'carol',  label:'ROOMMATES',    strong:1, count:1,   tooltip:'Roommates\nLocation: Beaver Hall, Room 214\nSince: 2020' },
  { id:'e_dave_eve',      from:'dave',   to:'eve',    label:'COLLABORATORS',strong:1, count:1,   tooltip:'Research Collaborators\nPeriod: CMU 2022–2023\nPaper: "Learning Dexterous Manipulation" (2023)' },
  { id:'e_priya_rachel',  from:'priya',  to:'rachel', label:'CROSS-TEAM',   strong:1, count:1,   tooltip:'Research × Search Quality\nProject: AI-powered ranking initiative\nSince: 2022' },
  { id:'e_sarah_marcus',  from:'sarah',  to:'marcus', label:'PARTNERS',     strong:1, count:1,   tooltip:'Eng. + PM partnership\nProject: Ads bidding overhaul Q3 2023' },
  { id:'e_jason_priya',   from:'jason',  to:'priya',  label:'COLLABORATORS',strong:1, count:1,   tooltip:'UX × AI Research\nProject: Generative search UI design\nSince: 2023' },
  { id:'e_tom_aisha',     from:'tom',    to:'aisha',  label:'PARTNERS',     strong:1, count:1,   tooltip:'Infra × PM\nProject: Teams on Azure migration\nSince: 2021' },
  { id:'e_nina_aisha',    from:'nina',   to:'aisha',  label:'CROSS-TEAM',   strong:1, count:1,   tooltip:'Data Science × PM\nProject: Copilot metrics dashboard\nSince: 2023' },
  { id:'e_jake_linda',    from:'jake',   to:'linda',  label:'COLLABORATORS',strong:1, count:1,   tooltip:'Reels × AR/VR\nProject: AR effects for Reels\nSince: 2022' },
  { id:'e_linda_omar',    from:'linda',  to:'omar',   label:'PARTNERS',     strong:1, count:1,   tooltip:'Research × Product\nProject: WhatsApp AR stickers\nSince: 2023' },
  { id:'e_alice_dave',    from:'alice',  to:'dave',   label:'COLLEAGUES',   strong:1, count:1,   tooltip:'Both at Google\nTeams: Search Infra × DeepMind\nMet: Google All-Hands 2023' },
  { id:'e_bob_eve',       from:'bob',    to:'eve',    label:'COLLEAGUES',   strong:1, count:1,   tooltip:'Both at Microsoft\nTeams: Azure × HoloLens\nMet: Microsoft hackathon 2023' },

  // ── Cross-institutional alumni ─────────────────────────────
  { id:'e_psu_cmu',       from:'psu', to:'cmu',       label:'127 SHARED ALUMNI', strong:1, count:127, tooltip:'Graduate Programs: 58\nResearch Collaborations: 31\nFaculty Exchanges: 24\nJoint Publications: 14' },
  { id:'e_psu_google',    from:'psu', to:'google',    label:'312 ALUMNI',        strong:1, count:312, tooltip:'Software Engineering: 148\nProduct Management: 67\nResearch & AI: 52\nDesign & UX: 28\nOther Roles: 17' },
  { id:'e_psu_microsoft', from:'psu', to:'microsoft', label:'198 ALUMNI',        strong:1, count:198, tooltip:'Software Engineering: 89\nAzure & Cloud: 45\nProduct Management: 38\nResearch: 26' },
  { id:'e_psu_meta',      from:'psu', to:'meta',      label:'87 ALUMNI',         strong:1, count:87,  tooltip:'Software Engineering: 42\nInfrastructure: 28\nProduct Management: 17' },
  { id:'e_cmu_google',    from:'cmu', to:'google',    label:'284 ALUMNI',        strong:1, count:284, tooltip:'AI & Machine Learning: 112\nSoftware Engineering: 98\nRobotics: 41\nProduct: 33' },
  { id:'e_cmu_microsoft', from:'cmu', to:'microsoft', label:'156 ALUMNI',        strong:1, count:156, tooltip:'Research: 68\nSoftware Engineering: 52\nAI Platform: 36' },
  { id:'e_cmu_meta',      from:'cmu', to:'meta',      label:'62 ALUMNI',         strong:1, count:62,  tooltip:'AI Research: 28\nSoftware Engineering: 22\nAR/VR Platform: 12' },
];

// ── XLSX helpers ──────────────────────────────────────────────
function readXLSX() {
  if (!fs.existsSync(DATA_FILE)) return null;
  const wb = XLSX.readFile(DATA_FILE);
  const nodes = XLSX.utils.sheet_to_json(wb.Sheets['NODES'] || wb.Sheets[wb.SheetNames[0]] || {});
  const edges = XLSX.utils.sheet_to_json(wb.Sheets['EDGES'] || wb.Sheets[wb.SheetNames[1]] || {});
  return { nodes, edges };
}

function writeXLSX(nodes, edges) {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(nodes), 'NODES');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(edges), 'EDGES');
  XLSX.writeFile(wb, DATA_FILE);
}

// ── Seed data.xlsx on first run ───────────────────────────────
if (!fs.existsSync(DATA_FILE)) {
  console.log('data.xlsx not found — seeding with default data');
  writeXLSX(DEFAULT_NODES, DEFAULT_EDGES);
}

// ── SSE clients + internal-save suppression ───────────────────
const clients = [];
let internalSave = false;

function pushUpdate() {
  try {
    const data = readXLSX();
    if (!data) return;
    const payload = JSON.stringify(data);
    clients.forEach(res => res.write(`data: ${payload}\n\n`));
  } catch (e) {
    // File may be locked by Excel mid-save — retry once after 500ms
    setTimeout(pushUpdate, 500);
  }
}

let watchDebounce = null;
fs.watch(DATA_FILE, (eventType) => {
  if (eventType === 'change') {
    if (internalSave) { internalSave = false; return; }
    clearTimeout(watchDebounce);
    watchDebounce = setTimeout(pushUpdate, 800);
  }
});

// ── API routes ────────────────────────────────────────────────
app.get('/api/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();
  clients.push(res);
  req.on('close', () => {
    const i = clients.indexOf(res);
    if (i !== -1) clients.splice(i, 1);
  });
});

app.get('/api/data', (req, res) => {
  const data = readXLSX();
  if (!data) return res.status(500).json({ error: 'data.xlsx missing' });
  res.json(data);
});

app.post('/api/data', (req, res) => {
  const { nodes, edges } = req.body;
  if (!Array.isArray(nodes) || !Array.isArray(edges))
    return res.status(400).json({ error: 'nodes and edges must be arrays' });
  internalSave = true;
  writeXLSX(nodes, edges);
  res.json({ ok: true });
});

app.get('/api/export', (req, res) => {
  if (!fs.existsSync(DATA_FILE))
    return res.status(404).json({ error: 'data.xlsx not found' });
  res.download(DATA_FILE, 'data.xlsx');
});

app.post('/api/import', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const wb    = XLSX.read(req.file.buffer, { type: 'buffer' });
  const nodes = XLSX.utils.sheet_to_json(wb.Sheets['NODES'] || wb.Sheets[wb.SheetNames[0]] || {});
  const edges = XLSX.utils.sheet_to_json(wb.Sheets['EDGES'] || wb.Sheets[wb.SheetNames[1]] || {});
  writeXLSX(nodes, edges);
  res.json({ nodes, edges });
});

app.listen(PORT, () => {
  console.log(`I Know A Guy running at http://localhost:${PORT}`);
});
