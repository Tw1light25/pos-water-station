# Graph Report - Point Of Sale  (2026-12-03)

## Corpus Check
- 25 files · ~63,039 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1522 nodes · 3910 edges · 70 communities (58 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 127 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Category Picker UI
- Authentication Routes
- Admin Shell API Client
- Chart.js Core Internals
- Chart.js Bundle Helpers
- Chart.js Bundle Internals
- API Mount and Update Flow
- Sync Schema Registry
- Chart.js Data Controllers
- Netlify DB and HTTP Helpers
- Automatic Backup Service
- Chart.js Dataset Controllers
- Chart.js Scale Internals
- Chart.js Bar Controller
- Secret Scan Test Harness
- Chart.js Legend and Events
- Chart.js Config Resolution
- Chart.js Dataset Drawing
- Package Dependencies
- Database Init and Seeding
- Chart.js Layout Internals
- Chart.js Tooltip Labels
- Chart.js Time Ticks
- Dashboard Aggregation
- Schema SQL Rendering
- Chart.js Event Binding
- Chart.js Element Drawing
- Chart.js Plugin Registry
- Chart.js Visibility Toggle
- Chart.js Active Elements
- Chart.js Tick Generation
- Local Site Dev Server
- Chart.js Layout Scales
- Chart.js Render Pipeline
- Chart.js Doughnut Controller
- Chart.js Data Limits
- Chart.js Animations
- Core Database Tables
- Windows Icon Builder
- Chart.js Shared Options
- Chart.js Label Layout
- Chart.js Canvas Context
- Project Pages and Sync
- Secret Scan Helpers
- Windows Installer
- Chart.js Time Offsets
- Windows Updater Scripts
- TiDB Pool and Connection
- Password Reset Script
- Chart.js Scale Baselines
- Immutable Price History
- Brand Identity System
- Chart.js Time Formatting
- Netlify Deployment Topology
- Chart.js Controller Build
- Chart.js Teardown
- Money Centavo Helpers
- Admin Login Page
- Secret Scan Guard
- Hydrain Logo Variant A
- Hydrain Brand Marks
- Owner Login and Session
- Hydrain Logo Variant B
- Hydrain Logo Variant C
- Backup and Restore Scripts
- Settings Logo URL
- Admin Login Shell
- Netlify Free Tier
- Store Status Helper
- Customer Order Tracking

## God Nodes (most connected - your core abstractions)
1. `an()` - 64 edges
2. `ns()` - 57 edges
3. `escapeHtml()` - 43 edges
4. `s()` - 43 edges
5. `get()` - 38 edges
6. `n()` - 37 edges
7. `no` - 35 edges
8. `va` - 31 edges
9. `toast()` - 30 edges
10. `o()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `applySchema()` --calls--> `mysqlStatements()`  [EXTRACTED]
  scripts/db-init.js → shared/dialects.js
- `main()` --calls--> `renderMySQL()`  [EXTRACTED]
  scripts/db-init.js → shared/dialects.js
- `main()` --calls--> `ensureMysqlColumns()`  [EXTRACTED]
  scripts/db-init.js → shared/migrate.js
- `seedCategories()` --calls--> `ulid()`  [EXTRACTED]
  scripts/db-init.js → shared/ids.js
- `seedOwner()` --calls--> `ulid()`  [EXTRACTED]
  scripts/db-init.js → shared/ids.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Hydrain Brand Identity Composition** — hydrain_logo, hydrain_water_droplet_mascot, hydrain_wordmark, hydrain_tagline, hydrain_wave_motif, hydrain_brand_palette [EXTRACTED 1.00]
- **Customer Site Landing to Order to Track Flow** — site_index_landing_page, site_order_order_page, site_track_track_page, readme_customer_offline_queue [INFERRED 0.85]
- **Offline Sync Flow (outbox → push/pull → TiDB → customer orders return)** — agents_local_admin, agents_outbox_queue, readme_offline_sync, agents_tidb_cloud, readme_customer_offline_queue, readme_admin_sync [EXTRACTED 1.00]
- **Offline-Safe Data Design Rules** — agents_ulid_keys, agents_last_write_wins, agents_inventory_ledger, agents_money_centavos, readme_price_history [EXTRACTED 1.00]
- **Client Self-Update Pipeline** — agents_update_check, agents_exit_code_75, agents_update_protected, windows_run_waterstationpos, windows_update_waterstationpos, readme_update_backup, readme_version_tag_match [EXTRACTED 1.00]

## Communities (70 total, 12 thin omitted)

### Community 0 - "Category Picker UI"
Cohesion: 0.05
Nodes (127): api(), del(), get(), isNetworkError(), markAuthLost(), post(), put(), boot() (+119 more)

### Community 1 - "Authentication Routes"
Cohesion: 0.06
Nodes (72): mountAuthRoutes(), requireApiAuth(), requirePageAuth(), mountAccountRoutes(), adoptInUseCategories(), DEPENDENT, ensureDefaultCategories(), findById() (+64 more)

### Community 2 - "Admin Shell API Client"
Cohesion: 0.06
Nodes (75): api(), errorCard(), escapeHtml(), logoMark(), peso(), renderFooter(), renderHeader(), app (+67 more)

### Community 3 - "Chart.js Core Internals"
Cohesion: 0.06
Nodes (18): afterDraw(), afterEvent(), afterUpdate(), ba, Bi(), ca(), Ci(), Do() (+10 more)

### Community 4 - "Chart.js Bundle Helpers"
Cohesion: 0.05
Nodes (17): Bt(), color(), Cs, Ft(), Gt(), It(), jt(), kt() (+9 more)

### Community 5 - "Chart.js Bundle Internals"
Cohesion: 0.05
Nodes (20): at(), b(), cn(), destroy(), es(), fe(), hn(), is() (+12 more)

### Community 6 - "API Mount and Update Flow"
Cohesion: 0.08
Nodes (42): mountApi(), mountUpdateRoutes(), app, APP_PAGES, backup, db, line(), PORT (+34 more)

### Community 7 - "Sync Schema Registry"
Cohesion: 0.08
Nodes (29): createSyncService(), applyPulledRow(), doRun(), getPool(), pullOnce(), pushOnce(), pushRecord(), runOnce() (+21 more)

### Community 8 - "Chart.js Data Controllers"
Cohesion: 0.10
Nodes (3): As(), ns(), rt()

### Community 9 - "Netlify DB and HTTP Helpers"
Cohesion: 0.12
Nodes (23): config, hits, config, config, config, FINISHED, hits, getPool() (+15 more)

### Community 10 - "Automatic Backup Service"
Cohesion: 0.12
Nodes (30): backupConfig(), BUSINESS_TABLES, changeCountSince(), countSince(), createBackupService(), backupIfChanged(), getStatus(), runNow() (+22 more)

### Community 11 - "Chart.js Dataset Controllers"
Cohesion: 0.11
Nodes (4): addElements(), nn(), sn, tn

### Community 12 - "Chart.js Scale Internals"
Cohesion: 0.11
Nodes (3): d(), Di(), Y()

### Community 13 - "Chart.js Bar Controller"
Cohesion: 0.09
Nodes (9): bo, _calculateBarValuePixels(), et(), getValueForPixel(), H(), s(), label(), mo() (+1 more)

### Community 14 - "Secret Scan Test Harness"
Cohesion: 0.11
Nodes (15): ADMIN_DIR, DATA_DIR, PUBLIC_DIR, dotenv, args, cfg, DB_PATH, header (+7 more)

### Community 15 - "Chart.js Legend and Events"
Cohesion: 0.12
Nodes (21): average(), dataset(), getCenterPoint(), ho(), Hs, _i(), index(), inRange() (+13 more)

### Community 16 - "Chart.js Config Resolution"
Cohesion: 0.13
Nodes (7): bn(), dn(), on(), pn(), un(), xn, Ye()

### Community 17 - "Chart.js Dataset Drawing"
Cohesion: 0.10
Nodes (17): beforeDatasetDraw(), beforeDatasetsDraw(), da(), ea(), fa(), ga(), ha, ia() (+9 more)

### Community 18 - "Package Dependencies"
Cohesion: 0.08
Nodes (25): dependencies, dotenv, express, express-session, mysql2, description, engines, node (+17 more)

### Community 19 - "Database Init and Seeding"
Cohesion: 0.17
Nodes (21): Install.bat (Client Installer), applySchema(), DEFAULT_HOURS, ensureDatabase(), firstRow(), flags, line(), main() (+13 more)

### Community 20 - "Chart.js Layout Internals"
Cohesion: 0.15
Nodes (11): Ae(), _calculateBarIndexPixels(), getPixelForTick(), getPixelForValue(), _getRuler(), _getStackCount(), _getStackIndex(), _getStacks() (+3 more)

### Community 21 - "Chart.js Tooltip Labels"
Cohesion: 0.12
Nodes (9): Be(), g(), getLabelAndValue(), getLabelForValue(), n(), ne(), g(), numeric() (+1 more)

### Community 22 - "Chart.js Time Ticks"
Cohesion: 0.14
Nodes (3): no, nt(), zi()

### Community 23 - "Dashboard Aggregation"
Cohesion: 0.25
Nodes (19): mountDashboardRoutes(), bucketSeries(), currentMonthDayKeys(), currentWeekDayKeys(), currentYearHalfMonthKeys(), dateKeysFrom(), dayKey(), halfMonthKey() (+11 more)

### Community 24 - "Schema SQL Rendering"
Cohesion: 0.18
Nodes (14): DB_PATH, columnDefinition(), columnSql(), formatDefault(), MYSQL_TYPES, mysqlStatements(), quote(), renderMySQL() (+6 more)

### Community 25 - "Chart.js Event Binding"
Cohesion: 0.17
Nodes (11): ct(), fs(), ge(), gs(), ms(), ps(), i(), vs() (+3 more)

### Community 26 - "Chart.js Element Drawing"
Cohesion: 0.12
Nodes (18): ai(), ao(), beforeDraw(), draw(), Ee(), getMaxOverflow(), getRange(), hi() (+10 more)

### Community 27 - "Chart.js Plugin Registry"
Cohesion: 0.16
Nodes (17): e(), ei(), gi(), Gn(), je(), m(), mi(), l() (+9 more)

### Community 28 - "Chart.js Visibility Toggle"
Cohesion: 0.17
Nodes (6): aa(), afterDatasetsUpdate(), generateLabels(), labelColor(), labelPointStyle(), onClick()

### Community 30 - "Chart.js Tick Generation"
Cohesion: 0.16
Nodes (11): buildTicks(), Fn(), go(), ii(), parse(), parseArrayData(), parseObjectData(), parsePrimitiveData() (+3 more)

### Community 31 - "Local Site Dev Server"
Cohesion: 0.13
Nodes (13): BANNER, FILES, FROM, ROOT, TO, MIME, PORT, readBody() (+5 more)

### Community 32 - "Chart.js Layout Scales"
Cohesion: 0.17
Nodes (8): addBox(), beforeUpdate(), configure(), initialize(), reset(), start(), u(), vn()

### Community 35 - "Chart.js Data Limits"
Cohesion: 0.25
Nodes (4): a(), determineDataLimits(), pi(), r()

### Community 36 - "Chart.js Animations"
Cohesion: 0.21
Nodes (4): ce(), de, dt(), he()

### Community 37 - "Core Database Tables"
Cohesion: 0.22
Nodes (13): Product & Expense Category Pick Lists, customers, discount_cents / discount_percent / discount_reason Columns, Order Discounts, expenses, inventory_logs, order_items, orders (+5 more)

### Community 38 - "Windows Icon Builder"
Cohesion: 0.15
Nodes (10): AND_MASK, BG, dir, DROP, entry, header, image, OUT (+2 more)

### Community 39 - "Chart.js Shared Options"
Cohesion: 0.24
Nodes (5): beforeLayout(), getBasePixel(), qo(), update(), updateElements()

### Community 42 - "Project Pages and Sync"
Cohesion: 0.20
Nodes (10): Admin SPA Shell (index.html), Offline-First Point of Sale (Water Station), Outbox Write Queue (outbox.jsonl), admin/sync/ (outbox + sync service), Customer-Side Offline Order Retry Queue, Offline Sync (push/pull every 15s), Point of Sale - Water Station, Roadmap (Steps 1-5) (+2 more)

### Community 43 - "Secret Scan Helpers"
Cohesion: 0.17
Nodes (5): files, FORBIDDEN, offending, pemFiles, walkFiles()

### Community 44 - "Windows Installer"
Cohesion: 0.26
Nodes (7): Get-NodeVersion(), Install-Node(), Stop-Install(), Test-NodeReady(), Update-SessionPath(), Write-Bad(), Write-Warn2()

### Community 45 - "Chart.js Time Offsets"
Cohesion: 0.22
Nodes (6): buildLookupTable(), _generate(), _getTimestampsForTable(), initOffsets(), lt(), zo()

### Community 46 - "Windows Updater Scripts"
Cohesion: 0.22
Nodes (5): Exit Code 75 Restart Hand-off, Admin Auto-Update via GitHub Releases, admin/update.js PROTECTED list, Client Update Polling (startup + 6h, red dot), data/update-backup/ Rollback Copy

### Community 47 - "TiDB Pool and Connection"
Cohesion: 0.33
Nodes (8): BOOTSTRAP_TABLES, bootstrapIfNeeded(), toSqliteValue(), connectionConfig(), createPool(), sslConfig(), fromProjectRoot(), COLUMNS

### Community 48 - "Password Reset Script"
Cohesion: 0.29
Nodes (8): openLocalDatabase(), args, askHidden(), choosePassword(), line(), main(), SET_PASSWORD, USERNAME

### Community 49 - "Chart.js Scale Baselines"
Cohesion: 0.20
Nodes (5): Fo(), j(), ko, vo(), wo()

### Community 50 - "Immutable Price History"
Cohesion: 0.22
Nodes (6): recalcOrder, npm run test:history, shared/ids.js + money.js, Philippine Peso (PHP) Currency, Stored line_total_cents, test:history Immutability Test

### Community 51 - "Brand Identity System"
Cohesion: 0.38
Nodes (9): Hydrain Brand Identity System, Cyan, Azure and Deep Navy Brand Palette, Hydrain Water Station Logo, Splash and Droplet Accents, Water Station Tagline, Smiling Water Droplet Mascot, Water Station Refilling Business, Curling Wave Ribbon Motif (+1 more)

### Community 53 - "Netlify Deployment Topology"
Cohesion: 0.31
Nodes (8): Netlify-Hosted Customer Site, Netlify Customer API Functions, shared/ Single Source of Truth, TiDB Cloud (MySQL-compatible Cloud Hub), DB_CA_CERT (encrypted connection with cert verify), netlify/lib/ shared db + http helpers, scripts/prepare-site.js (site:build), TiDB IP Allowlist 0.0.0.0/0

### Community 56 - "Money Centavo Helpers"
Cohesion: 0.36
Nodes (6): centsToPlainString(), CURRENCIES, DEFAULT_CURRENCY, formatCents(), fromCents(), resolveCurrency()

### Community 57 - "Admin Login Page"
Cohesion: 0.33
Nodes (6): checkOwner(), errorBox, form, noOwnerBox, show(), submit

### Community 58 - "Secret Scan Guard"
Cohesion: 0.29
Nodes (5): npm run check (pre-push secret guard), npm run check / check-secrets.js, Netlify Secrets Scanning Failure, npm run check (README), SECRETS_SCAN_OMIT_* Escape Hatches

### Community 59 - "Hydrain Logo Variant A"
Cohesion: 0.60
Nodes (6): Aqua-Blue Brand Color Palette, Smiling Water Droplet Mascot, Hydrain Brand Wordmark, Hydrain Water Station Logo, "Water Station" Tagline, Water Splash and Wave Background

### Community 60 - "Hydrain Brand Marks"
Cohesion: 0.40
Nodes (5): Hydrain Admin Web Application, Hydrain Favicon, Hydrain Brand, Smiling Water Drop Mascot, Water Station Business

### Community 61 - "Owner Login and Session"
Cohesion: 0.40
Nodes (4): Local Admin (Express + SQLite), requireApiAuth, admin/auth.js (scrypt + session), users

### Community 62 - "Hydrain Logo Variant B"
Cohesion: 0.60
Nodes (5): Hydrain Favicon, Hydrain Wordmark ("Hydrain" + "WATER STATION"), Customer Site Brand Identity (favicon/logo tile), Smiling Water-Droplet Mascot, Turquoise Wave/Splash Backdrop and Aqua Bubbles

### Community 63 - "Hydrain Logo Variant C"
Cohesion: 0.60
Nodes (5): Aqua/Blue Splash Colour Palette and Wave Motif, Hydrain Brand Identity, Hydrain Water Station Logo (logo.jpg), Smiling Water Droplet Mascot, Rounded Blue Wordmark Lockup with 'WATER STATION' Subtitle

### Community 64 - "Backup and Restore Scripts"
Cohesion: 0.67
Nodes (4): Automatic Backups, scripts/backup.js + restore.js, Restore from Snapshot, SQLite VACUUM INTO Snapshots

### Community 65 - "Settings Logo URL"
Cohesion: 0.67
Nodes (3): Bundled Logo Branding, settings.logo_url (relative path), settings

## Ambiguous Edges - Review These
- `Netlify-Hosted Customer Site` → `scripts/prepare-site.js (site:build)`  [AMBIGUOUS]
  README.md · relation: references
- `recalcOrder` → `orders`  [AMBIGUOUS]
  README.md · relation: references

## Knowledge Gaps
- **27 isolated node(s):** `Admin SPA Shell (index.html)`, `Customer Landing Page`, `Customer Order Tracking Page`, `Hydrain Admin Web Application`, `Smiling Water Drop Mascot` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 321 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ns()` connect `Chart.js Data Controllers` to `Chart.js Bundle Helpers`, `Chart.js Bundle Internals`, `Chart.js Shared Options`, `Chart.js Bar Controller`, `Chart.js Time Offsets`, `Chart.js Config Resolution`, `Chart.js Tooltip Labels`, `Chart.js Controller Build`, `Chart.js Visibility Toggle`, `Chart.js Tick Generation`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `s()` (e.g. with `ho()` and `ii()`) actually correct?**
  _`s()` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Admin SPA Shell (index.html)`, `Customer Landing Page`, `Customer Order Tracking Page` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Category Picker UI` be split into smaller, more focused modules?**
  _Cohesion score 0.05180734758199547 - nodes in this community are weakly interconnected._
- **Why does `an()` connect `Chart.js Active Elements` to `Chart.js Layout Scales`, `Chart.js Render Pipeline`, `Chart.js Bundle Internals`, `Chart.js Dataset Controllers`, `Chart.js Bar Controller`, `Chart.js Legend and Events`, `Chart.js Dataset Drawing`, `Chart.js Tooltip Labels`, `Chart.js Controller Build`, `Chart.js Teardown`, `Chart.js Event Binding`, `Chart.js Plugin Registry`, `Chart.js Visibility Toggle`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Netlify-Hosted Customer Site` and `scripts/prepare-site.js (site:build)`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `recalcOrder` and `orders`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._