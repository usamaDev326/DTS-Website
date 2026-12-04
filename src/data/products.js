// DTS's own software products. Each one has its own page at /products/<slug>/, is listed in the
// "Products" menu, on /products/ and in the footer, and gets a demo form.
//
// Content is based on the product flyers, kept to what the product does. Avoid adding test
// results, accuracy figures or guarantees here: the page is a public commitment.
//
// Page blocks (rendered in order by src/pages/product.js):
//   cards    { eyebrow, title, note, items: [[icon, title, text]], cols }
//   checks   { panels: [{ icon, title, items: [] }] }
//   compare  { eyebrow, title, before, after, rows: [[problem, answer]] }        problem → answer table
//   swap     { before: { title, items }, after: { title, items } }                "say goodbye / hello"
//   flow     { eyebrow, title, steps: [[icon, title, text]], note }               numbered process
//   steps    { eyebrow, title, steps: [[title, text]] }                            getting-started arrows
//   split    { left: [...parts], right: [...parts] }   parts: { h, chips } | { h, text } | { h, steps } | { h, table } | { h, list } | { dark: true, h, defs }
//   facts    { items: [[icon, title, text]] }                                       small icon facts row
//   chips    { eyebrow, items, note }
//   spotlight { ... }                                                              MindPop360 feature box
module.exports = [
  {
    slug: 'equalitysphere',
    name: 'eQualitySphere',
    code: 'QS',
    mark: 'images/equalitysphere/logo.svg',   // optional: own logo in place of the code tile
    logo: 'images/equalitysphere/logo.png',
    dir: 'equalitysphere',                     // optional: folder whose images/ and logo.svg are copied to images/<slug>/
    category: 'Pharma Quality & Safety',
    short: 'GMP quality management and pharmacovigilance on one governed core, with one audit trail.',
    kicker: 'Electronic Quality Management & Pharmacovigilance',
    title: 'GMP quality and drug safety in one system, <em>with one audit trail.</em>',
    intro: 'Deviations, CAPA, change control, laboratory, documents, training and case processing, run on one governed core. Each role works in its own application on the web, on the shop floor and through an API, and every decision is signed and traceable.',
    tags: ['Web', 'Mobile', 'API'],
    stats: [
      ['24', 'governed record types, quality and safety'],
      ['18', 'roles, each with its own application'],
      ['7', 'role-based dashboards with defined KPIs'],
      ['E-sign', 'electronic signatures bound to a record version'],
    ],
    blocks: [
      { type: 'cards', eyebrow: 'Quality (GMP) + Pharmacovigilance', title: 'Every quality and safety record, governed',
        note: 'Each record follows a configured lifecycle with electronic signatures, a complete history and links to the records around it.',
        items: [
          ['alert', 'Deviations & CAPA', 'Root cause, owned actions and an effectiveness check before closure.'],
          ['refresh', 'Change control', 'Impact assessment, approval tasks and a post-change review.'],
          ['chat', 'Complaints & recalls', 'Safety-screened complaints that can escalate to a traced recall.'],
          ['flask', 'Lab: OOS & stability', 'Phased OOS investigations; original results are kept, not overwritten.'],
          ['file', 'Documents & training', 'Dual-approved SOPs, with read-and-understand assigned automatically.'],
          ['shield', 'Risk & audits', 'ICH Q9 risk tools, graded audit findings and supplier quality.'],
          ['heart', 'PV case processing', 'MedDRA coding, per-market deadlines and E2B(R3) submission.'],
          ['chart', 'Signals & reports', 'Signals, PSUR/PBRER, RMP, literature and PSMF for the QPPV.'],
        ] },
      { type: 'checks', panels: [
        { icon: 'shield', title: 'Inspection readiness', items: ['Hash-chained audit trail that can be verified', 'An evidence package for a record in one export', 'Each regulation mapped to the controls that address it', 'Read-only access for auditors, without printouts'] },
        { icon: 'heart', title: 'Drug-safety compliance', items: ['E2B(R3) messages generated and checked against the schema', 'Versioned market rules; the shortest deadline applies', 'Explainable duplicate checks at intake', 'Safety data protected on the server, not only hidden in menus'] },
        { icon: 'phone', title: 'Shop floor & integration', items: ['Quick event reporting from the shop floor, containment first', 'Works offline without creating duplicates', 'SOP read-and-understand signed on the phone', 'Documented REST API with an event outbox'] },
      ] },
      { type: 'split',
        left: [
          { h: 'Designed around the controls regulators look for', chips: ['21 CFR Part 11', 'EU Annex 11', 'ALCOA+', 'EU GVP', 'ICH E2B(R3)', 'ICH Q9 · Q10', 'GAMP 5'],
            text: 'Least-privilege roles, site scope and an enforced boundary around safety data, so access follows the role rather than seniority.' },
          { h: 'AI that assists, never decides', text: 'Cited summaries, similar events and root-cause patterns. The AI cannot sign or approve, and it holds back when there is no evidence to cite.' },
          { h: 'Configuration, not code', text: 'Lifecycles, roles and permissions are held as data, so a process change does not need a software release.' },
        ],
        right: [
          { h: 'What changes for each team', table: [
            ['Production', 'Report an event quickly, containment first'],
            ['QA', 'One cockpit per record, signatures bound to a version'],
            ['QC lab', 'OOS in phases, results judged against the spec in force'],
            ['Doc control', 'Effective SOPs reach the right people automatically'],
            ['Safety / QPPV', 'Market deadlines calculated, E2B checked before sending'],
            ['Regulatory', 'Each regulation mapped to the controls that address it'],
            ['Inspectors', 'Read-only access and evidence exported from the record'],
            ['Leadership', 'Seven dashboards, every KPI defined and drillable'],
          ] },
        ] },
    ],
    demo: {
      title: 'Walk your own deviation through it.',
      text: 'Book a live walkthrough. We take a deviation through its lifecycle and show each role on real screens, and answer your questions on validation, deployment and pricing.',
      points: ['An online session at a time that suits you', 'Each role shown on real screens', 'Help with setup, training and validation'],
    },
    metaTitle: 'eQualitySphere: Electronic Quality Management & Pharmacovigilance',
    metaDescription: 'eQualitySphere brings GMP quality management (deviations, CAPA, change control, lab, documents, training) and pharmacovigilance case processing into one system with one audit trail. Request a demo.',
  },

  {
    slug: 'fleet-desk',
    name: 'Fleet Desk',
    code: 'FD',
    category: 'Oil & Gas Logistics',
    short: 'Fleet, transport and logistics control for oil marketing companies, from depot gate to transporter payment.',
    kicker: 'Fleet, transport & logistics for oil marketing companies',
    title: 'The question is not where the tanker is. <em>It is whether it should have left at all.</em>',
    intro: 'A tanker carries tens of thousands of litres of hazardous product on a public highway. Fleet Desk checks each dispatch against its safety and compliance controls, stops the ones that fail, and keeps the evidence for every decision, from depot gate to transporter payment.',
    tags: ['Web', 'Mobile', 'API'],
    stats: [
      ['50+', 'dispatch controls checked on every trip'],
      ['7', 'control points, nomination to payment'],
      ['13', 'role workspaces, each with its own authority'],
      ['15 °C', 'quantities corrected to 15 °C before comparing'],
    ],
    blocks: [
      { type: 'cards', eyebrow: 'One governed record', title: 'Everything between the depot and the invoice',
        note: 'Tracking tells you where a vehicle is. Fleet Desk tells you whether it was fit to leave, whether the product arrived, and whether the invoice is right.',
        items: [
          ['shield', 'Dispatch eligibility', 'A failed control blocks the trip and states what would clear it.'],
          ['layout', 'Planning & dispatch', 'Plan only against vehicles, drivers and stock that can really move.'],
          ['gate', 'Depot & gate', 'Identity, weighbridge and seals checked again at the gate.'],
          ['clock', 'Control tower', 'Live map and alerts, each with an owner, an SLA clock and a playbook.'],
          ['drop', 'Product custody & loss', 'Variance at 15 °C, broken down, then recovered with proof.'],
          ['receipt', 'Freight & IFEM', 'Each charge traced to its rate card and evidence, with a line-by-line audit.'],
          ['check', 'Compliance & HSSE', 'Expiries block dispatch; incident evidence is kept on legal hold.'],
          ['wrench', 'Maintenance', 'A failed pre-trip check quarantines the vehicle automatically.'],
        ] },
      { type: 'checks', panels: [
        { icon: 'shield', title: 'Stopped before it leaves', items: ['Controls checked at seven points on every trip', 'Each failure states what would clear it', 'Gate "clear to bay" stays disabled on a failed control', 'Overrides need two approvers and expire automatically'] },
        { icon: 'drop', title: 'Every litre and rupee', items: ['Quantities corrected to 15 °C before comparing', 'Variance broken down before it is called a loss', 'Freight traced line by line to its rate card', 'Shortfalls calculated with figures the transporter can check', 'IFEM kept in its own ledger'] },
        { icon: 'clock', title: 'On the road and in the cab', items: ['Every alert has an owner, an SLA clock and a playbook', 'GPS tampering treated as a security event', 'Journey playback against the approved corridor', 'Offline driver app; proof of delivery with signature and one-time code'] },
      ] },
      { type: 'split',
        left: [
          { h: 'Checked at seven control points, in order', steps: ['Nomination', 'Tender award', 'Gate entry', 'Loading start', 'Gate exit', 'Journey restart', 'Transporter payment'] },
          { h: 'Thirteen roles, one record', chips: ['Executive', 'Control Tower', 'Supply Planner', 'Dispatcher', 'Depot / Gate', 'Compliance', 'HSSE', 'Maintenance', 'Finance & IFEM', 'Transporter', 'Driver', 'Customer', 'IT Admin'],
            text: 'Transporter and customer portals and a documented API, with integration options for ERP, terminal, weighbridge, telematics and WhatsApp Business.' },
        ],
        right: [
          { h: 'What changes for each team', table: [
            ['Operations', 'Non-compliant loads stopped before they leave'],
            ['HSSE', 'Incidents contained, evidenced and properly closed'],
            ['Finance', 'Losses traced, freight charges backed by evidence'],
            ['Compliance', 'Expiries planned for, evidence packs in one click'],
            ['Maintenance', 'Vehicles that fail checks are not allocated'],
            ['Transporters', 'Their own scorecard and settlement, fewer disputes'],
            ['Customers', 'Live ETA, seal numbers and signed proof of delivery'],
            ['Leadership', 'One shared record, KPIs traceable to source'],
          ] },
        ] },
    ],
    demo: {
      title: 'See it stop a dispatch, yourself.',
      text: 'Book a live Fleet Desk walkthrough. We take a trip from nomination through the gate, the control tower and freight settlement.',
      points: ['An online session at a time that suits you', 'Dispatch, gate, control tower and freight views', 'Questions on integration and rollout answered'],
    },
    metaTitle: 'Fleet Desk: Fleet, Transport & Logistics for Oil Marketing Companies',
    metaDescription: 'Fleet Desk checks every tanker dispatch against safety and compliance controls, from depot gate to transporter payment, with product custody, freight audit and a control tower. Request a demo.',
  },

  {
    slug: 'data-warden',
    name: 'Data Warden',
    fullName: 'Enterprise Data Warden',
    code: 'DW',
    category: 'ERP Master Data Governance',
    short: 'One governed path for ERP master data, from request to approval to posting, with proof at every step.',
    kicker: 'ERP master data governance',
    title: 'One governed path for ERP master data, <em>from request to posting.</em>',
    intro: 'Requests come in on guided forms, from a phone or through Excel upload. They are validated, checked for duplicates and approved by your rules, and only then posted to your ERP, with proof at every step.',
    tags: ['Web', 'Mobile', 'Excel bulk upload', 'Major ERPs'],
    stats: [
      ['5', 'steps from request to ERP posting'],
      ['8', 'capabilities in one platform'],
      ['12', 'ready-made roles'],
      ['1', 'path from Excel to your ERP'],
    ],
    blocks: [
      { type: 'cards', eyebrow: 'Why it matters', title: 'Every ERP process runs on master data, <em>and so does every error.</em>', cols: 2,
        items: [
          ['receipt', 'Procure-to-pay', 'A duplicate vendor becomes a duplicate payment.'],
          ['truck', 'Order-to-cash', 'A wrong credit limit or address delays delivery and billing.'],
          ['layers', 'Plan-to-produce', 'A wrong unit or BOM component stops the line.'],
          ['chart', 'Record-to-report', 'A misassigned account or cost centre distorts the numbers.'],
        ] },
      { type: 'flow', eyebrow: 'The solution', title: 'One governed front door in front of your ERP',
        steps: [
          ['send', 'Request', 'Web, mobile or Excel, on guided forms'],
          ['check', 'Validate', 'Rules and ERP reference data'],
          ['search', 'De-duplicate', 'Against the ERP and open requests'],
          ['users', 'Approve', 'Your rules, deadlines and escalation'],
          ['cloud', 'Post to ERP', 'Only after approval, and only once'],
        ],
        note: '<strong>Audit trail across every step:</strong> who did what, when and from which channel, sealed in a SHA-256 hash chain.' },
      { type: 'compare', eyebrow: 'Built-in answers', title: 'The problem today, and how Data Warden answers it', before: 'The problem today', after: 'With Enterprise Data Warden',
        rows: [
          ['Requests by e-mail and spreadsheet', 'One front door: guided forms, mobile and controlled Excel upload'],
          ['Duplicates slip into the ERP', 'Exact and similar matching against the ERP, open requests and the file'],
          ['Approvals depend on who you ask', 'Rule-based workflows with deadlines, escalation and delegation'],
          ['Risky bank-detail changes go unchecked', 'Separation of duties, extra approvers and evidence for sensitive fields'],
          ['"Who changed this, and why?"', 'Tamper-evident audit trail and one-click audit reports'],
          ['Bulk loads are all or nothing', 'Row-level validation, correction and your choice of approval'],
        ] },
      { type: 'cards', eyebrow: 'Eight capabilities', title: 'Everything master data needs, in one place',
        items: [
          ['upload', 'Requests & bulk upload', 'Guided forms and versioned Excel templates.'],
          ['search', 'Data quality', 'Duplicates blocked or flagged before they reach the ERP.'],
          ['users', 'Approval workflows', 'Routed by company, amount or field.'],
          ['phone', 'Mobile', 'Approve on iPhone or Android.'],
          ['plug', 'ERP integration', 'Standard APIs, no double postings.'],
          ['shield', 'Audit & compliance', 'Every change sealed and exportable.'],
          ['lock', 'Access control', '12 ready roles, down to form sections.'],
          ['chart', 'Visibility', 'Dashboards, cycle times and posting failures.'],
        ] },
      { type: 'split',
        left: [
          { h: 'Approve from anywhere', text: 'The push notification opens the exact task. Approve, reject, return or ask a question, with the same rules and audit trail as the web, on iPhone and Android.' },
        ],
        right: [
          { h: 'You’re a fit if you…', list: ['run an ERP across several companies, plants or entities', 'face internal or external audit of master data changes', 'have a central master data team or shared service centre', 'are growing or integrating acquisitions', 'still collect requests by e-mail or Excel'] },
        ] },
      { type: 'steps', eyebrow: 'Getting started', title: 'From discovery to go-live',
        steps: [['Discover', 'Objects, fields, rules and approvers'], ['Configure', 'Forms, duplicate rules and workflows'], ['Connect ERP', 'Services verified for each posting'], ['Test together', 'Your users, data and scenarios'], ['Go live', 'Training and hyper-care']] },
      { type: 'facts', items: [
        ['plug', 'Major ERPs', 'Connected through their standard APIs'],
        ['lock', 'Microsoft Entra ID', 'Single sign-on, web and mobile'],
        ['server', 'Your data centre', 'Your data stays with you'],
        ['sliders', 'Configured, not coded', 'Forms, rules and workflows'],
        ['phone', 'Web, iOS, Android', 'One set of rules everywhere'],
        ['shield', 'Automated testing', 'Run on every change'],
      ] },
    ],
    demo: {
      title: 'Follow one record from Excel to your ERP.',
      text: 'A live walkthrough: upload, validation, phone approval, posting and audit.',
      points: ['An online session at a time that suits you', 'One record followed end to end', 'Questions on your ERP and rollout answered'],
    },
    metaTitle: 'Enterprise Data Warden: ERP Master Data Governance',
    metaDescription: 'Enterprise Data Warden gives ERP master data one governed path: guided requests, validation, duplicate checks, rule-based approvals and posting to your ERP, with a tamper-evident audit trail. Request a demo.',
  },

  {
    slug: 'partnerhub',
    name: 'PartnerHub',
    code: 'PH',
    category: 'Supplier Portal',
    short: 'An AI-assisted supplier portal for registration, invoices, statements and payment tracking, connected to your ERP.',
    kicker: 'Supplier portal · for your ERP · any industry',
    title: 'Every supplier. Every invoice. <em>One hub.</em>',
    intro: 'One AI-assisted portal where suppliers register, submit invoices and statements and track payments, while your ERP stays the system of record.',
    tags: ['Suppliers', 'OCR + on-premise AI', 'Your ERP'],
    flow: ['Suppliers', 'PartnerHub · OCR + on-premise AI', 'Your ERP'],
    stats: [
      ['4', 'modules in one supplier hub'],
      ['29', 'automatic checks, incl. PO and goods-receipt match'],
      ['EN · AR', 'English, Arabic and bilingual invoices'],
      ['OAuth2', 'secure API to your ERP, no change to its core'],
    ],
    blocks: [
      { type: 'cards', eyebrow: 'Four modules, one hub', title: 'From supplier onboarding to payment status', cols: 2, big: true,
        items: [
          ['userPlus', 'Supplier Registration', 'Self-service onboarding and rule-based approvals; the ERP supplier is created only after final approval.'],
          ['file', 'Invoice Submission', 'Digital and scanned PDFs read by OCR and on-premise AI, matched to PO and goods receipt, and routed by confidence.'],
          ['table', 'Statement Workbench', 'Statements in each supplier’s own Excel layout, validated by no-code mappings; the ERP returns a status per line.'],
          ['chart', 'Collaboration & Analytics', 'Supplier–AP conversations on every document, email alerts, dashboards and a full audit trail.'],
        ] },
      { type: 'split',
        left: [
          { dark: true, h: 'AI you can trust', defs: [
            ['On-premise', 'the AI runs inside your network.'],
            ['Grounded', 'values cite the OCR line they came from.'],
            ['Human in control', 'people confirm AI values.'],
            ['Learns from corrections', 'confirmed values improve later reads.'],
          ] },
        ],
        right: [
          { h: 'Works with your ERP', text: 'SAP, Oracle, Dynamics 365, Odoo, Infor, Sage and in-house ERPs can connect through a secure OAuth2 API, directly or through middleware, without changes to the ERP core.' },
        ] },
      { type: 'chips', eyebrow: 'Built for every business that buys from suppliers',
        items: ['Manufacturing', 'Distribution', 'Retail & FMCG', 'Pharma & Healthcare', 'Construction', 'Oil, Gas & Energy', 'Hospitality', 'Logistics'],
        note: 'Reading accuracy depends on your invoices; we measure it on your own documents in a pilot.' },
    ],
    demo: {
      title: 'See PartnerHub in action.',
      text: 'A live walkthrough of supplier registration, invoice submission and statement matching, from the supplier’s side and from accounts payable.',
      points: ['An online session at a time that suits you', 'Supplier and AP views shown', 'A pilot on your own invoices can be discussed'],
    },
    metaTitle: 'PartnerHub: AI-Assisted Supplier Portal for Any ERP',
    metaDescription: 'PartnerHub is a supplier portal for registration, invoice submission with OCR and on-premise AI, statement matching and payment tracking, connected to your ERP. Request a demo.',
  },

  {
    slug: 'campus360',
    name: 'Campus360',
    code: 'C360',
    icon: 'cap',
    category: 'Education ERP',
    short: 'Admissions, attendance, academics, exams, fees, finance, HR and communication for schools, colleges and universities.',
    kicker: 'Education ERP · schools · colleges · universities',
    title: 'Your entire institution. Every campus. <em>One screen.</em>',
    intro: 'From a single school to a multi-campus university group: admissions, attendance, academics, exams, fees, finance, HR and communication, connected on one cloud platform.',
    tags: ['Multi-campus', 'Cloud', 'Parent & staff apps'],
    stats: [
      ['12', 'modules on one data model'],
      ['1', 'screen for every campus'],
      ['2', 'mobile apps, for parents and staff'],
      ['New', 'MindPop360 for inclusive education'],
    ],
    blocks: [
      { type: 'swap', before: { title: 'Say goodbye to…', items: ['Paper registers', 'Endless spreadsheets', 'Manual fee follow-ups', 'Scattered emails & chats'] },
        after: { title: '…and hello to', items: ['Live dashboards', 'Automated fee reminders', 'Complete student history', 'Parent & staff apps'] } },
      { type: 'cards', eyebrow: 'The platform', title: 'Every module your institution needs', note: 'One data model across every campus.', small: true,
        items: [
          ['userPlus', 'Admissions', 'Enquiry to enrolment, online'],
          ['idCard', 'Student Information', 'Full profile & history'],
          ['check', 'Attendance', 'Students & staff, in-app'],
          ['book', 'Academics', 'Timetable & assignments'],
          ['clipboard', 'Examinations', 'Marks & report cards'],
          ['wallet', 'Fees & Defaulters', 'Vouchers & follow-up'],
          ['chart', 'Finance', 'GL, AR/AP, cash & assets'],
          ['briefcase', 'HR & Payroll', 'Staff records to salary slips'],
          ['chat', 'Engagement', 'Meetings & complaints'],
          ['bookOpen', 'Library', 'Catalogue, issue & returns'],
          ['phone', 'Parent & Staff Apps', 'Campus in every pocket'],
          ['star', 'MindPop360', 'Inclusive education'],
        ] },
      { type: 'spotlight', badge: 'New module', eyebrow: 'Special attention & inclusive education', name: 'Mind<em>Pop</em>360',
        lead: 'Every learner grows at their own pace. Now you can see it.',
        text: 'Built for students who need special attention and for schools, colleges and universities that deliver inclusive education. Teachers, counsellors and families follow each learner individually: noticing needs early, planning support and celebrating progress together.',
        items: [['eye', 'Daily observations', 'Strengths, needs & next steps'], ['sun', 'Daily wellbeing check-in', 'Mood, sleep & health'], ['chart', 'Progress assessments', 'Term by term, on your own scale'], ['image', 'Digital portfolio', 'Photos, work & milestones']],
        chips: ['Special-needs support', 'Inclusive classrooms', 'School to university'],
        example: {
          who: 'Student profile', sub: 'Example · morning check-in',
          checks: [['Mood', 'Tired'], ['Sleep', 'Poor'], ['Breakfast', 'Partial'], ['Energy', 'Low']],
          note: '“Slept late last night and may be a little tired today.” — Parent',
          area: 'Language & communication', terms: [['Term 1', 'Developing'], ['Term 2', 'Achieved'], ['Term 3', 'Exceeding']],
          foot: 'Every note flows into the learner’s portfolio and reports',
        } },
    ],
    demo: {
      title: 'See Campus360 & MindPop360 in action.',
      text: 'Book a walkthrough of the admin, teacher and parent views.',
      points: ['Multi-campus, configured to your policies', 'Secure cloud platform', 'Local setup and training'],
    },
    metaTitle: 'Campus360: Education ERP for Schools, Colleges & Universities',
    metaDescription: 'Campus360 connects admissions, attendance, academics, exams, fees, finance, HR and parent communication for single schools and multi-campus groups, with MindPop360 for inclusive education. Request a demo.',
  },
];
