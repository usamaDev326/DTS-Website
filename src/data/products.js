// DTS's own software products. Each one has its own page at /products/<slug>/, is listed in the
// "Products" menu and in the footer, and gets a demo form.
//   hidden: true  → no page, not listed anywhere
//   soon: true    → listed as "Coming soon", no page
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
//   shot     { eyebrow, title, text, items, img, alt, flip }                       screenshot next to text
//   chips    { eyebrow, items, note }
//   spotlight { ... }                                                              MindPop360 feature box
const all = [
  {
    slug: 'equalitysphere',
    name: 'eQualitySphere',
    code: 'QS',
    mark: 'images/equalitysphere/logo.svg',   // optional: own logo in place of the code tile
    logo: 'images/equalitysphere/logo.png',
    dir: 'src/products/equalitysphere',        // optional: folder whose images/ and logo.svg are copied to images/<slug>/
    category: 'Quality & Safety',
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
      { type: 'gallery', eyebrow: 'Inside the product', title: 'See it in action',
        note: 'A few of the screens each role works in. Pick a screen to see it.',
        items: [
          ['Home', 'images/equalitysphere/home.jpg', 'eQualitySphere home screen with open items and dashboards'],
          ['Deviations', 'images/equalitysphere/deviations.jpg', 'Deviations list with status and owners'],
          ['CAPA', 'images/equalitysphere/capa.jpg', 'CAPA screen with actions and effectiveness checks'],
          ['Change control', 'images/equalitysphere/change-control.jpg', 'Change control record with approval tasks'],
          ['QC lab', 'images/equalitysphere/qc-lab.jpg', 'QC laboratory screen with OOS investigations'],
          ['Documents', 'images/equalitysphere/document-control.jpg', 'Document control screen with SOP versions'],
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
    metaTitle: 'eQualitySphere: eQMS & Pharmacovigilance Software',
    metaDescription: 'eQualitySphere: GMP quality management and pharmacovigilance in one system: deviations, CAPA, change control, lab, documents and training. Request a demo.',
  },

  {
    slug: 'stewardarc',
    name: 'StewardArc',
    fullName: 'Enterprise StewardArc',
    nameHtml: 'Enterprise Steward<em>Arc</em>',
    theme: 'arc',
    // optional: sample shown beside the hero text
    panel: { title: 'New supplier request', sub: 'Sample request', tag: 'Example', steps: [
      ['Submitted', 'Smart form completed by the requester'],
      ['Validated', 'Field and cross-field rules checked'],
      ['No duplicate found', 'Compared with existing records'],
      ['Approved', 'Purchasing and finance reviewed'],
      ['Posted to ERP', 'Recorded in the audit trail'],
    ] },
    code: 'SA',
    mark: 'images/stewardarc/mark.svg',
    category: 'Master Data Governance',
    short: 'One governed path for every master record: request, validate, approve and post to your ERP, with a built-in AI assistant in English and Arabic.',
    kicker: 'For items, suppliers, customers, finance & manufacturing data',
    title: 'One governed path <em>for every master record.</em>',
    intro: 'Request, validate, approve and post master data to your ERP on one platform, with a full audit trail and a built-in AI assistant in English and Arabic.',
    tags: ['Web', 'Mobile app', 'On-premise or private cloud'],
    stats: [
      ['5', 'steps from request to ERP posting and audit'],
      ['No-code', 'workflows, forms, rules, roles and lists'],
      ['EN \u00b7 AR', 'AI assistant in English, Arabic and more'],
      ['SSO', 'sign-in with Microsoft Entra ID'],
    ],
    blocks: [
      { type: 'flow', eyebrow: 'How it works', title: 'From request to ERP, in one closed loop',
        steps: [
          ['send', 'Request', 'New, change or block requests on smart forms'],
          ['check', 'Enrich & validate', 'Sections filled by their owners, rules checked on the server'],
          ['search', 'De-duplicate', 'Probable duplicates flagged before approval'],
          ['users', 'Approve', 'No-code workflows with due times and escalation'],
          ['cloud', 'Post & audit', 'Posted to the ERP after approval, every step recorded'],
        ],
        note: '<strong>Every step has an owner and a due time.</strong> Each decision is recorded with who, when and why.' },
      { type: 'split',
        left: [
          { dark: true, h: 'Amin, the built-in AI assistant', defs: [
            ['Answers', 'from live data in the user\u2019s language, showing only what that user may see.'],
            ['Finds', 'requests and explains where things are, with answers exported to Excel.'],
            ['Drafts', 'new requests from a prompt or an Excel file.'],
            ['A person decides', 'nothing is saved until the user reviews it and asks to save.'],
          ] },
        ],
        right: [
          { h: 'Your choice of AI', text: 'Use a local model on your own servers, or a cloud model chosen by your administrator.' },
          { h: 'Mobile app for approvers and requesters', list: ['Approve or reject with a comment, wherever you are', 'See each request and its current step', 'Push notifications for new tasks and decisions'] },
        ] },
      { type: 'cards', eyebrow: 'Master data domains', title: 'The records your business runs on', cols: 2,
        items: [
          ['layers', 'Items & products', 'Items and materials, retail articles and retail sales prices.'],
          ['users', 'Suppliers & customers', 'Created once, checked for duplicates and kept consistent across sites.'],
          ['wallet', 'Finance', 'Chart of accounts, cost centres and profit centres.'],
          ['wrench', 'Manufacturing & purchasing', 'Bills of materials, recipes and purchasing agreements.'],
        ] },
      { type: 'cards', eyebrow: 'Governance core', title: 'Request, check, approve',
        items: [
          ['file', 'Request portal', 'Create, change and deactivate requests, with drafts, comments and a full timeline.'],
          ['layout', 'Smart forms', 'Dependent fields, line items and lookups; changes shown against the ERP record.'],
          ['check', 'Validation rules', 'Field and cross-field rules. Errors block, warnings inform.'],
          ['search', 'Duplicate detection', 'Configurable rules per record type; overrides need a reason.'],
          ['users', 'Approval workflows', 'Multi-level and parallel review, with reminders and escalation.'],
          ['userPlus', 'Collaborative entry', 'Form sections routed to their owners, such as purchasing or finance.'],
          ['upload', 'Bulk upload', 'Excel templates, with every row validated and errors shown per row.'],
          ['table', 'Reference data', 'Company codes, plants, units and lists synchronised from the ERP.'],
        ] },
      { type: 'checks', panels: [
        { icon: 'cloud', title: 'ERP posting', items: ['Approved records posted by background jobs, after pre-checks', 'Failed or uncertain postings retried or reconciled against the ERP', 'Integration monitor showing each attempt and its outcome'] },
        { icon: 'shield', title: 'Audit & control', items: ['Hash-chained, tamper-evident audit trail', 'One-click verification and export', 'Segregation of duties: nobody approves their own request', 'Data access by company, with hidden fields kept hidden'] },
        { icon: 'chart', title: 'Reporting', items: ['A home page with tasks and counts for each role', 'Request register with status, step and duplicate flags', 'Cycle times, rejections, duplicates and posting outcomes', 'Excel exports from lists'] },
      ] },
      { type: 'facts', items: [
        ['server', 'On-premise or private cloud', 'Your data stays under your control'],
        ['sliders', 'Configured without code', 'Workflows, forms, rules, roles and branding'],
        ['lock', 'Microsoft Entra ID', 'Single sign-on and a permission matrix'],
      ] },
      { type: 'chips', eyebrow: 'Integrations',
        items: ['Oracle ERP', 'Microsoft Entra ID', 'E-mail (SMTP)', 'Mobile push', 'REST API \u00b7 OpenAPI', 'Excel import & export'],
        note: 'Using another ERP? Tell us which one and we will confirm the integration with you.' },
    ],
    demo: {
      title: 'Let\u2019s talk master data.',
      text: 'Book a live walkthrough of StewardArc. We follow one record from request and duplicate check to approval, ERP posting and the audit trail.',
      points: ['An online session at a time that suits you', 'Requester, approver and administrator views shown', 'Questions on your ERP and rollout answered'],
    },
    metaTitle: 'StewardArc: Master Data Governance for Your ERP',
    metaDescription: 'Enterprise StewardArc governs ERP master data: smart requests, validation, duplicate checks, approvals, ERP posting and an audit trail. Request a demo.',
  },

  {
    slug: 'deepdms',
    name: 'DeepDMS',
    nameHtml: 'Deep<em>DMS</em>',
    theme: 'deep',      // optional: colours and card style, see .t-deep / .t-arc in styles.css
    // optional: sample shown beside the hero text
    panel: { title: 'One car, one record', sub: 'Sample journey', tag: 'Example', steps: [
      ['Inquiry logged', 'Walk-in assigned to a salesperson'],
      ['Quotation accepted', 'Becomes the sale order'],
      ['Payment released', 'Deposit slip verified by the distributor'],
      ['Car delivered', 'Pre-delivery service and handover'],
      ['Back for service', 'Job card opened on the same record'],
    ] },
    code: 'DMS',
    mark: 'images/deepdms/mark.svg',
    cardLogo: 'images/deepdms/dts-autosoft-logo.webp', // wide logo on the home page card
    cardLogoHref: 'https://dtsautosoft.com/',
    category: 'Distributor & Dealer Management System',
    short: 'Sales, service, parts, finance, HR and used cars for an automotive distributor and its dealer network, on one platform, with Inspection and Technician mobile apps.',
    kicker: 'Dealer management for dealers, distributors & OEMs',
    title: 'Run the whole dealership <em>on one platform.</em>',
    intro: 'From the first customer inquiry to the final balance sheet: sales, service, parts, finance, HR and used cars, connected for every dealer and the head office.',
    tags: ['Web', 'Inspection & Technician apps', 'Distributor + Dealers'],
    stats: [
      ['8', 'modules on one shared database'],
      ['5', 'dashboards: distributor, pre-sales, service, parts and HR'],
      ['2', 'mobile apps: Inspection App and Technician App'],
      ['1', 'customer record, from inquiry to accounts'],
    ],
    blocks: [
      { type: 'cards', eyebrow: 'One platform', title: 'Every desk. One system.',
        note: 'Eight modules and two mobile apps share one database, so information entered in one place is available everywhere it is needed.',
        spans: [6, 3, 3, 3, 3, 6, 3, 3, 3, 3], // optional: card widths on the 12-column grid
        items: [
          ['userPlus', 'Pre-Sales & CRM', 'Inquiries, prospects, test drives, campaigns, complaints and the service due list.'],
          ['receipt', 'Vehicle Sales', 'Quotations, sale orders, payments, deposit slips and deliveries.'],
          ['wrench', 'Service & Workshop', 'Appointments, estimates, job cards, workshop load and billing.'],
          ['shield', 'Warranty (DQIR)', 'Quality reports between dealer and OEM, approved line by line.'],
          ['layers', 'Parts', 'Purchasing, counter sales, bin chart, stock checks and returns.'],
          ['chart', 'Finance', 'Vouchers, ledgers, trial balance and financial statements.'],
          ['users', 'HR & Payroll', 'Attendance, leave, payroll runs, loans and payslips.'],
          ['truck', 'Used Cars', 'Inspect, value, buy, trade in, refurbish and resell.'],
          ['clipboard', 'Inspection App', 'A 209-point checklist on the phone, with damage marked on a drawing of the car and photos.'],
          ['phone', 'Technician App', 'Assigned job cards on the phone, with time in and time out for every job.'],
        ] },
      { type: 'flow', eyebrow: 'The customer journey', title: 'One customer, one record, start to finish',
        steps: [
          ['chat', 'Inquiry', 'Walk-in, call or campaign'],
          ['file', 'Quotation', 'Price, discount and taxes'],
          ['wallet', 'Sale & payments', 'Booking, deposit and release'],
          ['truck', 'Delivery', 'Pre-delivery service and handover'],
          ['wrench', 'Service', 'Job cards, warranty and follow-up'],
        ],
        note: '<strong>Enter it once:</strong> the prospect becomes the customer on the quotation, and the car that was sold is the one that later comes in for service.' },
      { type: 'shot', flip: true, eyebrow: 'For the distributor', title: 'The whole network on one dashboard',
        img: 'images/deepdms/distributor-dashboard.png', alt: 'Distributor dashboard with sales journey, bookings by model and dealer targets',
        text: 'The distributor follows sales, workshop, parts and payments of each dealer in the same system, without collecting spreadsheets.',
        items: ['Targets compared with actual sales, dealer by dealer', 'Filters by dealer, year and month', 'Reports exported to Excel and PDF'] },
      { type: 'shot', eyebrow: 'Service & workshop', title: 'A workshop you can see at a glance',
        img: 'images/deepdms/workshop-load.png', alt: 'Workshop Load screen with planned and actual lanes for each technician',
        text: 'Workshop Load is the foreman\u2019s board. Each technician has a planned lane with the jobs scheduled for them, and an actual lane showing when work really started and stopped.',
        items: ['Estimates become job cards once the customer agrees', 'Shifts, lunch breaks, suspended jobs and idle time all visible', 'Technicians mark time in and out on the phone', 'One job card billed to insurance, OEM and customer, each for its own share'] },
      { type: 'shot', flip: true, eyebrow: 'Warranty with the OEM', title: 'Quality reports that close the loop',
        img: 'images/deepdms/dqir.png', alt: 'DQIR screen where the OEM approves warranty lines',
        text: 'The dealer raises a Dealer Quality Inspection Report from the job card, with the fault, failed parts and photos. The OEM reviews it inside DeepDMS.',
        items: ['Each part and job approved, rejected or sent back for more information', 'Approved amounts flow into the job card bill', 'Every step kept in the report\u2019s history'] },
      { type: 'shot', eyebrow: 'Parts & stock', title: 'The right part, on the right shelf',
        img: 'images/deepdms/parts-dashboard.png', alt: 'Parts dashboard with targets, fast moving parts and low stock alerts',
        text: 'The counter and the workshop draw from the same stock, and each change to it is backed by a document: a receipt, a sale, an issue, a return or an approved adjustment.',
        items: ['Demand, purchase order, goods received and supplier invoice matched', 'Bin chart, stock checks, reserved parts and back orders', 'Fast moving and low stock reports for reordering'] },
      { type: 'checks', panels: [
        { icon: 'chart', title: 'Finance built in', items: ['Sales, job cards, parts and refunds post their own vouchers', 'Customer, vendor and account ledgers', 'Trial balance, profit & loss, balance sheet and cash flow'] },
        { icon: 'briefcase', title: 'HR & payroll', items: ['Attendance marked daily or imported', 'Leave requests, balances and approvals', 'Payroll with incentives, loans and tax slabs', 'Payslips and final settlement'] },
        { icon: 'phone', title: 'Mobile apps', items: ['Inspection App: 209-point checklist for every car', 'Inspection App: damage marked on a drawing of the car, with photos', 'Technician App: assigned job cards, time in and time out', 'Managers approve requests on the go'] },
      ] },
      { type: 'split',
        left: [
          { h: 'Built for a dealer network', text: 'The distributor or OEM sets targets and quotas, supplies vehicles, reviews warranty claims and releases payments. Each dealer runs its own day-to-day business and sees only its own data.' },
          { h: 'Approvals inside the system', text: 'Payments, sale changes, warranty claims and parts requests are approved on screen, with the decision kept on record.' },
          { h: 'Set up for your dealership', chips: ['Makes, models & variants', 'Banks', 'Taxes', 'Code prefixes', 'Fiscal calendar', 'Vendors', 'Insurance companies', 'Job categories', 'Departments'] },
        ],
        right: [
          { h: 'A view for every role', table: [
            ['Sales consultant', 'Leads, test drives and quotations'],
            ['Service advisor', 'Appointments, estimates and job cards'],
            ['Technician', 'Assigned jobs, time in and time out'],
            ['Parts staff', 'Stock, counter sales and purchases'],
            ['Accountant', 'Vouchers, ledgers and statements'],
            ['HR', 'Attendance, leave and payroll'],
            ['Dealer management', 'Approvals and dashboards'],
            ['Distributor / OEM', 'The whole network, dealer by dealer'],
          ] },
        ] },
      { type: 'chips', eyebrow: 'Available on request',
        items: ['Certified pre-owned grading', 'Online used-car catalog', 'Price suggestions', 'VIN history lookup', 'Dealer commissions', 'SMS & WhatsApp alerts', 'Delivery logistics', 'Customer feedback', 'Integrations', 'Custom screens & reports'],
        note: 'These are not part of the standard system; they can be scoped and built for your dealership. Screens on this page show demonstration data.' },
    ],
    demo: {
      title: 'Want to see it running?',
      text: 'Book a live walkthrough of DeepDMS. We follow a car from inquiry to delivery, then through the workshop, parts and accounts.',
      points: ['An online session at a time that suits you', 'Dealer and distributor views shown', 'Questions on setup and rollout answered'],
    },
    metaTitle: 'DeepDMS: Distributor & Dealer Management System',
    metaDescription: 'DeepDMS runs car dealerships on one platform: sales, CRM, workshop, warranty, parts, finance, HR and used cars, with Inspection and Technician apps. Request a demo.',
  },

  {
    slug: 'fleet-desk',
    hidden: true, // not shown for now; remove this line to bring the product back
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
    hidden: true, // not shown for now; remove this line to bring the product back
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
    hidden: true, // not shown for now; remove this line to bring the product back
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
    hidden: true, // not shown for now; remove this line to bring the product back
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
          note: 'Parent: “Slept late last night and may be a little tired today.”',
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

// Products with a page; `listed` also includes the coming-soon ones (menu and footer).
module.exports = all.filter(p => !p.hidden && !p.soon);
module.exports.listed = all.filter(p => !p.hidden);
