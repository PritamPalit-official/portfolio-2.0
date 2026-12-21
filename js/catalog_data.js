export const FLAGSHIPS = [
  {
    id: 'ga4',
    pin: '01 · DATA ENGINEERING',
    domain: 'ecommerce',
    roles: ['eng'],
    readTime: '2 min · L400',
    ciBadge: '16/16 dbt Tests',
    title: 'GA4 Clickstream & Funnel Warehouse',
    metric: '92.38% Pruning Savings · 16/16 dbt Tests · $0.00 Diff',
    summary:
      'Modeled 60,000 nested GA4 events across 90 daily shards using scalar UNNEST(event_params) and incremental dbt marts, isolating a 39.89 pp Mobile vs. Desktop checkout gap at 236,304 events/s.',
    decision:
      'Used scalar subqueries on nested event_params before session rollup and clustered marts by device_category + _TABLE_SUFFIX partition bounds to prevent row explosion and cut bytes scanned.',
    before: 'Unpartitioned wildcard scans read 100% of raw clickstream rows; nested event_params caused 4x duplicate joins.',
    after: 'Scalar UNNEST() + _TABLE_SUFFIX bounds cut bytes scanned by 92.38% with 16/16 passing dbt contracts.',
    lineage: ['90 Daily GA4 Shards', 'Scalar UNNEST()', 'dbt Incremental Marts', 'Looker & Streamlit'],
    previewTitle: 'Desktop vs. Mobile Checkout Conversion',
    bars: [
      { label: 'Desktop Checkout Conversion', val: '48.92%', pct: 78 },
      { label: 'Mobile Checkout Conversion', val: '9.03%', pct: 18 },
      { label: 'Bytes Pruned via Clustering', val: '92.38%', pct: 92 },
    ],
    adrs: [
      ['ADR-01 · Scalar UNNEST vs Cross-Join', 'Scalar subqueries extract ga_session_id without multiplying session event rows before aggregation.'],
      ['ADR-02 · _TABLE_SUFFIX Bounds', 'Partition-pruning on shard names cuts BigQuery bytes scanned by 92.38% vs filtering string event_date.'],
    ],
    benchmarks: [
      ['Bytes Pruned', '92.38% reduction vs unpartitioned scan'],
      ['Throughput', '236,304 events / sec in DuckDB mart build'],
      ['Contract Tests', '16 / 16 dbt schema & reconciliation checks ($0.00 diff)'],
    ],
    stack: ['BigQuery', 'dbt-core', 'DuckDB', 'FastAPI', 'Docker'],
    links: {
      streamlit: 'https://ga4-dbt-clickstream-warehouse-o7gerpcu53kspldqwbgble.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/ga4_clickstream_cockpit/GA4ClickstreamFunnelWarehouse',
      portal: 'https://pritampalit-official.github.io/ga4-dbt-clickstream-warehouse/',
      repo: 'https://github.com/PritamPalit-official/ga4-dbt-clickstream-warehouse',
    },
  },
  {
    id: 'synthea',
    pin: '02 · CLINICAL BI & LODs',
    domain: 'healthcare',
    roles: ['mis', 'eng'],
    readTime: '3 min · L400',
    ciBadge: 'Pydantic v2 Verified',
    title: 'Synthea Patient Care-Gap Clinical Cockpit',
    metric: '+18.56 pp Bias Exposed · $4.76M / 1,705.8 ER Avoided',
    moneyBaseUsd: 4760000,
    summary:
      'Joined 60,000 longitudinal EHR encounters (6,500 patients) in DuckDB with nested {FIXED}/{INCLUDE} Tableau LODs, exposing repeat-visit HbA1c bias and sizing care-coordinator outreach ROI.',
    decision:
      'Separated patient-level risk from encounter volume by nesting {INCLUDE [Patient_ID]} inside {FIXED [Payer_Name]} LODs so high-frequency repeat visits do not distort clinical control metrics.',
    before: 'Repeat-visit encounters masked uncontrolled HbA1c rates behind encounter-level averages.',
    after: 'Nested {FIXED}/{INCLUDE} LODs isolate patient-level +18.56 pp bias & model $4.76M / 1,705.8 ER avoided.',
    lineage: ['Synthea EHR CSVs', 'DuckDB Clinical Spine', 'Nested {FIXED} LODs', 'Tableau & Outreach Sim'],
    previewTitle: 'Care-Gap Bias & Outreach ROI',
    bars: [
      { label: 'Uncontrolled HbA1c Bias Exposed', val: '+18.56 pp', pct: 64 },
      { label: 'Outreach Cohort Coverage', val: '6,500 pts', pct: 82 },
      { label: 'Projected Cost Savings', val: '$4.76M', pct: 88 },
    ],
    adrs: [
      ['ADR-01 · Patient-Grain LOD Nesting', 'Uses {FIXED [Payer] : AVG({INCLUDE [Patient_ID] : MAX([Uncontrolled])})} to remove visit-frequency skew.'],
      ['ADR-02 · DuckDB Pre-Aggregation', 'Pre-aggregates LOINC biomarkers in SQL before Tableau extract creation for sub-second filter latency.'],
    ],
    benchmarks: [
      ['Encounter Scale', '60,000 clinical encounters across 6,500 patients'],
      ['Bias Identified', '+18.56 pp repeat-visit HbA1c distortion exposed'],
      ['Projected Impact', '$4.76M savings / 1,705.8 ER visits avoided'],
    ],
    stack: ['Tableau LODs', 'DuckDB', 'Pydantic v2', 'FastAPI', 'Docker'],
    links: {
      streamlit: 'https://le2dmtj8tfqccgaxxspqcb.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/synthea_care_gap_cockpit/SyntheaCare-GapClinicalCockpit',
      portal: 'https://pritampalit-official.github.io/synthea-care-gap-clinical-cockpit/',
      repo: 'https://github.com/PritamPalit-official/synthea-care-gap-clinical-cockpit',
    },
  },
  {
    id: 'banking',
    pin: '03 · POWER BI PL-300',
    domain: 'bfsi',
    roles: ['mis'],
    readTime: '3 min · L400',
    ciBadge: 'TOM & RLS Synced',
    title: 'Banking Treasury NIM, ALM & RLS Cockpit',
    metric: '+59.45 bps Retail Expansion vs -25.93 bps Wholesale Shock',
    summary:
      'Engineered an 80-bank Star Schema synced with model.bim, Tabular Editor calc groups, live 5-quarter FDIC Call Report ingestion, and USERPRINCIPALNAME() RLS at 302.9k rows/s.',
    decision:
      'Modeled distinct Deposit Betas for sticky retail-CASA deposits versus rate-sensitive wholesale funding inside Tabular Editor Calculation Groups, secured via dynamic USERPRINCIPALNAME() roles.',
    before: 'Static deposit assumptions hid wholesale funding rate-hike compression across treasury books.',
    after: 'Tabular Editor Calculation Groups + USERPRINCIPALNAME() RLS model +59.45 bps Retail vs -25.93 bps Wholesale.',
    lineage: ['FDIC Call Reports', 'Star Schema (model.bim)', 'DAX Calc Groups', 'RLS Treasury Cockpit'],
    previewTitle: 'Parallel +200 bps NIM Sensitivity',
    bars: [
      { label: 'Retail-CASA Spread Expansion', val: '+59.45 bps', pct: 82 },
      { label: 'Wholesale Deposit Compression', val: '-25.93 bps', pct: 42 },
      { label: 'Semantic Refresh Throughput', val: '302.9k/s', pct: 90 },
    ],
    adrs: [
      ['ADR-01 · Tabular Editor Calc Groups', 'Consolidates Actual, QoQ, YoY, +100 bps & +200 bps scenarios into one reusable time-intelligence calc group.'],
      ['ADR-02 · Dynamic USERPRINCIPALNAME() RLS', 'Enforces row-level bank peer isolation without maintaining separate PBIX files per treasury manager.'],
    ],
    benchmarks: [
      ['Asset Coverage', '80 banks across 2,000 FDIC quarterly filings'],
      ['Rate Shock (+200 bps)', '+59.45 bps Retail-CASA vs -25.93 bps Wholesale'],
      ['Engine Velocity', '302.9k rows/s semantic refresh'],
    ],
    stack: ['Power BI TOM', 'DAX Calc Groups', 'Dynamic RLS', 'FDIC API', 'FastAPI'],
    links: {
      streamlit: 'https://cwgwpzcv2mvgmgwyrry85n.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/banking_nim_alm_cockpit/BankingTreasuryNIMALMCockpit',
      portal: 'https://pritampalit-official.github.io/banking-nim-alm-rls-cockpit/',
      repo: 'https://github.com/PritamPalit-official/banking-nim-alm-rls-cockpit',
    },
  },
  {
    id: 'abkit',
    pin: '04 · CAUSAL & UPLIFT ML',
    domain: 'growth',
    roles: ['eng'],
    readTime: '3 min · L400',
    ciBadge: '44 Pytest (90%)',
    title: 'A/B Test, CUPED & Uplift Analytics Platform',
    metric: '-48.8% Variance Cut · 187.77 Qini AUC · 44 Pytest (90%)',
    summary:
      'Audited 64,000 real Hillstrom records with Always-Valid mSPRT sequential boundaries, CUPED variance reduction, Holm/BH multiplicity, Two-Part spend, and T/S-Learner uplift scoring (100k rows in 31.6 ms).',
    decision:
      'Replaced naive fixed-horizon p-hacking with Always-Valid mSPRT boundaries + pre-experiment covariate adjustment (CUPED), verified by 44 pytest contracts.',
    before: 'Fixed-horizon peeking inflated false positives; uniform targeting wasted campaign spend.',
    after: 'Always-Valid mSPRT + CUPED cut variance by 48.8% with 187.77 Qini AUC across 64k Hillstrom users.',
    lineage: ['Hillstrom 64k Log', 'CUPED Covariate Adj.', 'mSPRT & Uplift ML', 'FastAPI & Streamlit'],
    previewTitle: 'Hillstrom 64k Causal Lift Summary',
    bars: [
      { label: 'CUPED Variance Cut (rho=0.70)', val: '-48.8%', pct: 74 },
      { label: 'Pytest Suite Coverage', val: '90% (44 tests)', pct: 90 },
      { label: 'Uplift Scoring Speed (100k)', val: '31.6 ms', pct: 86 },
    ],
    adrs: [
      ['ADR-01 · Always-Valid mSPRT', 'Controls Type-I error continuously at any sample checkpoint, eliminating peeking inflation.'],
      ['ADR-02 · Two-Part Uplift + Qini', 'Separates conversion probability from conditional spend skew before ranking target cohorts via Qini AUC.'],
    ],
    benchmarks: [
      ['Variance Cut', '-48.8% variance reduction (Hillstrom ρ = 0.70)'],
      ['Targeting Lift', '187.77 Qini AUC across T/S-Learner policies'],
      ['Test Suite', '44 pytest assertions passing (90% coverage)'],
    ],
    stack: ['Python', 'SciPy', 'CUPED / mSPRT', 'Scikit-Learn', 'FastAPI'],
    links: {
      streamlit: 'https://ab-uplift-toolkit-mefrubkacbab6qmllzsltn.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/ab_uplift_cockpit/ABTestmSPRTUpliftCockpit',
      portal: 'https://pritampalit-official.github.io/ab-uplift-toolkit/',
      repo: 'https://github.com/PritamPalit-official/ab-uplift-toolkit',
    },
  },
  {
    id: 'misclose',
    pin: '05 · FINANCE CLOSE API',
    domain: 'bfsi',
    roles: ['mis', 'eng'],
    readTime: '2 min · L400',
    ciBadge: '0.0-Residual PVM',
    title: 'Automated Monthly MIS Close & Audit API',
    metric: '15,600 Orders · 112 Breaks Flagged · 0.0-Residual PVM Bridge',
    moneyBaseInr: 1935000,
    summary:
      'Automated 3-way ERP–Gateway–Bank reconciliation at 214.6k orders/s with exact Price-Volume-Mix margin attribution (-INR 19.35L bridge), DuckDB OPEN->CLEARED audit log, and FastAPI endpoints.',
    decision:
      'Separated exact 3-way key matching from Price-Volume-Mix mathematical decomposition so finance controllers trace every rupee of margin variance with zero unexplained residual.',
    before: 'Manual 3-way ERP, Gateway & Bank tie-outs left unexplained month-end margin variances.',
    after: 'DuckDB 3-way close logs 112 breaks (OPEN -> CLEARED) and attributes -INR 19.35L with 0.0 residual.',
    lineage: ['ERP + Gateway + Bank', '3-Way DuckDB Recon', '0.0-Residual PVM Bridge', 'OpenPyXL + FastAPI'],
    previewTitle: '3-Way Close & PVM Margin Attribution',
    bars: [
      { label: 'Orders Reconciled', val: '15,600 (214.6k/s)', pct: 94 },
      { label: 'Settlement Exceptions Flagged', val: '112 breaks', pct: 46 },
      { label: 'Unexplained PVM Residual', val: '0.0 INR', pct: 100 },
    ],
    adrs: [
      ['ADR-01 · DuckDB Out-of-Core Recon', 'Executes 3-way ledger joins at 214.6k orders/s with persistent OPEN->CLEARED exception states.'],
      ['ADR-02 · Exact PVM Decomposition', 'Guarantees Price + Volume + Mix bridges equal total net margin delta down to 0.0 residual.'],
    ],
    benchmarks: [
      ['Reconciliation Speed', '214.6k orders/s across 15,600 transactions'],
      ['Exceptions Isolated', '112 settlement breaks tracked OPEN -> CLEARED'],
      ['Margin Bridge', '-INR 19.35L exact Price-Volume-Mix attribution'],
    ],
    stack: ['DuckDB SQL', 'OpenPyXL', 'Pydantic v2', 'FastAPI', 'Docker'],
    links: {
      streamlit: 'https://automated-mis-reconciliation-engine-ccfkrmycrukztfwptacki6.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/automated_mis_close_cockpit/AutomatedMonthlyMISCloseCockpit',
      portal: 'https://pritampalit-official.github.io/automated-mis-reconciliation-engine/',
      repo: 'https://github.com/PritamPalit-official/automated-mis-reconciliation-engine',
    },
  },
  {
    id: 'pqpack',
    pin: '06 · EXCEL & POWER QUERY',
    domain: 'ecommerce',
    roles: ['mis'],
    readTime: '2 min · L350',
    ciBadge: 'Rules R1-R6 Gate',
    title: 'PowerQuery Control-Total MIS Pack',
    metric: '18 Regional Files · Rules R1–R6 · 8-Tab Formula Excel Pack',
    summary:
      "Reconciles UK CSV, SAP EU XLSX & ROW GBP'000 drops across 5 Power Query M modules and an 8-tab OpenPyXL workbook (SUMIFS, INDEX/MATCH, charts) gated against external control totals & unlisted-file checks.",
    decision:
      'Enforced hard ingestion gates (Rules R1–R6) checking currency unit parity, month boundaries, and unlisted folder drops before allowing executive Excel packs to publish.',
    before: '18 regional UK CSV, SAP EU XLSX & ROW GBP 000 sheets suffered unit-scale drift and silent file omissions.',
    after: '5 Power Query M modules + Rules R1–R6 gate verify 100% control totals before publishing the 8-tab workbook.',
    lineage: ['18 Regional Drops', '5 Power Query M Modules', 'Control Gate (R1–R6)', '8-Tab Excel Pack'],
    previewTitle: 'Control-Total Gate (Rules R1–R6)',
    bars: [
      { label: 'Regional Drops Reconciled', val: '18 / 18 files', pct: 100 },
      { label: 'Excel Workbook Formula Tabs', val: '8 tabs', pct: 80 },
      { label: 'Audit Rules Enforced', val: 'R1–R6 Pass', pct: 96 },
    ],
    adrs: [
      ['ADR-01 · Scale Parity Rule (R6)', 'Normalizes ROW GBP 000 drops against UK/EU unit currency before control-total summation.'],
      ['ADR-02 · Unlisted-File Guard', 'Blocks silent extra files in shared drop folders from bypassing CFO sign-off totals.'],
    ],
    benchmarks: [
      ['Multi-Layout Feeds', 'UK CSV + SAP EU XLSX + ROW GBP 000 unified'],
      ['Audit Rules', 'Rules R1–R6 covering money diff & unlisted files'],
      ['Deliverable', '8-tab dynamic Excel MIS pack + Tableau Hyper'],
    ],
    stack: ['Power Query M', 'Excel MIS', 'OpenPyXL', 'Tableau Hyper', 'Pytest'],
    links: {
      streamlit: 'https://pritampalit-powerquery-control-total-mis-pack.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/vizzes',
      repo: 'https://github.com/PritamPalit-official/powerquery-control-total-mis-pack',
    },
  },
];

export const GLOSSARY = {
  CUPED: 'Controlled-experiment Using Pre-Experiment Data — reduces A/B test variance using correlated pre-period behavior.',
  mSPRT: 'Mixture Sequential Probability Ratio Test — enables continuous experiment monitoring without inflating false positives.',
  TOM: 'Tabular Object Model — programmatic schema interface behind Power BI / Analysis Services semantic models.',
  'Deposit Beta': 'Fraction of central-bank rate changes passed through by a bank to depositor interest rates.',
  'SCD Type-2': 'Slowly Changing Dimension Type 2 — preserves historical attribute changes with valid_from / valid_to rows.',
  PVM: 'Price–Volume–Mix — mathematical bridge decomposing total revenue/margin deltas into exact causal drivers.',
};

export const INTERVIEW_QA = [
  {
    q: 'How do you prevent SQL fan-out bugs across multi-grain e-commerce or finance tables?',
    a: 'Never join two 1-to-many child tables (like order_items and order_payments) directly at the detail level. Pre-aggregate each child table to the shared parent key (order_id) inside CTEs first, then assert pre-join and post-join row counts match exactly.',
  },
  {
    q: 'How did you implement Dynamic Row-Level Security (RLS) in Power BI (PL-300)?',
    a: 'Built a dedicated DimSecurityMap bridge table mapping manager emails to regions/peer groups, enforced single-direction 1:* filtering into the fact table, and applied the DAX role filter [ExecutiveEmail] = USERPRINCIPALNAME().',
  },
  {
    q: 'Why does CUPED cut A/B variance by 48.8% on the Hillstrom dataset?',
    a: 'CUPED subtracts theta * (X_pre - mean(X_pre)) from post-treatment spend. Because variance drops by factor (1 - rho^2), a pre/post spend correlation of rho = 0.70 mathematically eliminates 49% of noise, halving required runtime.',
  },
  {
    q: 'How do you avoid repeat-visit bias in clinical Tableau dashboards?',
    a: 'By nesting {INCLUDE [Patient_ID] : MAX([Uncontrolled_HbA1c_Flag])} inside {FIXED [Payer_Name] : AVG(...)}. This calculates one status per unique patient first before averaging across insurance payers.',
  },
  {
    q: 'What makes a Power Query MIS pack audit-ready instead of fragile Excel?',
    a: 'Hard control-total gates (Rules R1–R6): checking month-boundary leaks, scale mismatches (GBP vs GBP 000), missing expected files, and unlisted folder drops before publishing downstream formulas.',
  },
  {
    q: 'How did you cut BigQuery bytes scanned by 92.38% on nested GA4 logs?',
    a: 'Two optimizations combined: constant _TABLE_SUFFIX partition bounds to skip untouched daily shards, and scalar UNNEST(event_params) subqueries paired with clustering on device_category and traffic_medium.',
  },
];

export const KPI_DICTIONARY = [
  ['Net Margin (PVM)', 'Gross Revenue - Discounts - Returns - COGS', '0.0-Residual Tie-Out'],
  ['Control-Total Variance', 'ABS(Ingested Sum - CFO Control File Sum)', 'Threshold <= 0.50 GBP'],
  ['Retail Deposit Beta', 'Delta Retail Interest Expense / Delta Yield Curve', '25% Sticky CASA Model'],
  ['CUPED Adjusted Y', 'Y - (Cov(Y, X_pre) / Var(X_pre)) * (X_pre - mu_X)', 'Cuts Var by rho^2'],
  ['Patient Control Gap', 'Patient-Grain Max(HbA1c > 9%) per Unique ID', 'Eliminates Visit Skew'],
];

export const DATASET_PROVENANCE = [
  ['Google BigQuery Public', 'GA4 Obfuscated Ecommerce (events_*)', '60,000+ nested clickstream rows / 90 shards'],
  ['MITRE Synthea', 'Synthetic Longitudinal EHR', '60,000 encounters across 6,500 patients'],
  ['FDIC Public Call Reports', 'Quarterly Bank Balance & Income Filings', '80 US banks / 2,000 quarterly filings'],
  ['Kevin Hillstrom UCI', 'MineThatData Email Experiment Log', '64,000 randomized multi-arm customer rows'],
  ['Multi-Region ERP Drops', 'UK CSV, SAP EU XLSX & ROW GBP 000', '18 monthly feeds / 15,600 orders reconciled'],
];

export const CHANGELOG_ITEMS = [
  ['v17.0 · Sovereign Data Atelier (2,500-Point Edition)', 'Upgraded typography to Newsreader + Manrope + IBM Plex Mono, shared styles/tokens.css, anti-banding WebGL blue-noise dithered silk shader + Canvas2D fallback, interactive 4-Stage Methodology Inspector, CTE/JOIN SQL AST Engine + fan-out detector, 4-Track STL & 1D Kalman Signal Salon, Tableau Preferences.tps ASCII smart-quote sanitizer & XML validator, Clinical Binomial Funnel & Empirical Bayes, Basel IRRBB Optimal IRS Hedge solver, 500x A/A mSPRT race, Benford MAD+Chi2+Second-Digit audit, Vector Whiteboard + IndexedDB Scratchpad + Mermaid/DDL compiler, 64-Repo Matrix Table & Constellation, Dual-Pane ⌘K Spotlight + Safe Math Evaluator, WebCrypto SHA-256 Merkle Governance Audit, and standalone strict-CSP BI/MIS & Analytics Engineering sub-tracks.'],
  ['v6.0–v10.0 · Sovereign Data Atelier (500-Pt Continuum)', 'Added Multi-Mode 3D Data Monoliths (Star Schema / Cost Cube / PVM 3D / 3D Commits Canyon from live JSON), SQL Dialect Translator (BigQuery/DuckDB/Snowflake) + Anti-Pattern Linter, JSON-to-DDL Compiler, A/B SRM Chi-Square Detector, VertiPaq RAM Optimizer, Benford\'s Law Anomaly Auditor, Bento↔Editorial Layout Toggle, Side-by-Side Flagship Compare Modal, Flagship Architecture Dossier (.md) & 64-Repo CSV Export, Random Interview Drill, Procedural Metric Sonification, Cross-Tab Theme Sync, Swiss Grid (G) / Blueprint (B) / Screen-Share (S) modes, OpenSearch XML, humans.txt, security.txt & Zero-Inline-Script CSP.'],
  ['v5.0 · Atelier Continuum (250-Point Suite)', 'Added Explodable/CAD Wireframe 3D Star Schema, Power BI Dynamic RLS Role Simulator & PVM Waterfall Theater, Power Query M Time-Machine, Tableau Nested LOD Rings, Always-Valid mSPRT vs Peeking Race Theater, Parquet ZSTD Columnar Pruning, Window Frame Inspector, CSV-to-dbt schema.yml exporter, Architecture Time-Travel Scrubber, Prev/Next Flagship Drawer Carousel, Shareable ?shortlist= URLs, Document PiP Co-Pilot, 15m Interview Timer, Dynamic Mood Favicon, Right-Click Atelier Menu, Live Telemetry HUD (Press V), Keycap HUD & 404 Route Recovery.'],
  ['v4.0 · Atelier Grand Exhibition', '100 full-page visual upgrades across Methodology, Experience, Systems, Governance, Archive & Contact: 4-Stage Pipeline Simulator, live SVG stage diagrams, PL-300 holographic seal, scroll-lit timeline spine, 4 radial trust gauges, proportional Stack Matrix bars & floating copy toast.'],
  ['v3.0 · Atelier Kinetic Sculpture', '50 visual, 3D & motion upgrades: Interactive 3D Star-Schema Polyhedron, luminous WebGL caustics, rolling KPI counters, sliding nav indicator, 3D damped card tilt with micro-sparklines, Showcase Deck Strip & Atelier Quick Dock.'],
  ['v2.5 · Master Executive', 'Added 25 frontier upgrades (#101–#125): Optional DuckDB-Wasm toggle, Parquet metadata inspector, Monte Carlo P10–P90 ARR fan-chart, EBITDA Tornado, CTE Reorder optimizer, IndexedDB benchmark, Boardroom Slide Deck (P), Tailored 1-page Resume builder, Red-Flag Audit, dbt Quarantine viewer, Variable-font weight hover, Draggable Skill Proximity Graph, Studio Ambient drone, Tufte sidenotes, OLED #000 mood, 5-min SQL/DAX Challenge, Whiteboard pad, BroadcastChannel Co-Pilot, Privacy Audit, Follow-up Composer, Role OG PNGs, Strict CSP & Playwright CI gate.'],
  ['v2.4 · Frontier Interactive', 'Added pure-JS Live SQL Engine + Auto-Visualizer, Fuzzy Entity Resolution, ETL Row-Trace, Risk Cutoff Optimizer, client-side .xlsx binary export, Before/After Split Curtain, Animated Lineage Walkthrough, JD-to-Portfolio Matcher, QR Card, .vcf/.ics downloads & Archive Velocity Timeline.'],
  ['v2.3 · Executive Complete', 'Added 50-point architectural suite: CSV Quality Auditor, DAX Context Debugger, SQL Fan-Out Simulator, Power & PVM Calculators, Cohort Heatmap, Westgard QC, Star Schema ERD, Guided Tour, Resume Teardown, Shortlist Tray, PWA offline mode, JSON-LD & CI sync.'],
  ['v2.2 · Recruiter Intelligence', 'Added Role Lens URL deep-linking (?role=mis / ?role=eng), Before/After toggles, Visual Preview tabs, Production Code Vault, Methodology strip, Stack Matrix, and Bengaluru IST clock.'],
  ['v2.1 · Editorial Polish', 'Added 4-stage SVG Data-Lineage diagrams, live hairline SVG charts, Skill-to-Proof filter, bespoke Obsidian OG card, and minimalist ⌘K Spotlight.'],
  ['v2.0 · Initial Silk Core', 'Launched serene Obsidian & Daylight Silk edition with bespoke WebGL fBm fragment shader and 64-app repository index.'],
];
