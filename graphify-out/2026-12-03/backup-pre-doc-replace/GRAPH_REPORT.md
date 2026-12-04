# Graph Report - Point Of Sale  (2026-12-03)

## Corpus Check
- 82 files · ~63,039 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .css 3, .bat 2, .example 1)

## Summary
- 1467 nodes · 3940 edges · 57 communities (48 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e6e49e5b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Admin Shell and API Client
- server.js
- Customer Site UI Shell
- n
- zt
- Chart.js Core Exports
- da
- Offline Sync Service
- Netlify Customer Functions
- SQLite Backup Service
- Chart.js Time Scale Ticks
- Secret Scan and Scripts
- rs
- Chart.js Tooltip Geometry
- an
- package.json
- s
- getPixelForValue
- .update
- ns
- admin/update.js
- d
- Database Init and Seeding
- SQLite DB and SQL Dialects
- Chart.js Registry
- Project Docs and Data Rules
- routes/orders.js
- Chart.js Adapter Layer
- o
- i
- o
- createSyncService
- va
- hi
- Dashboard Time Buckets
- site-dev.js
- test-price-history.js
- .getLabels
- reset-password.js
- .notifyPlugins
- Windows Installer Script
- make-icon.mjs
- TiDB Bootstrap and Pool
- Hydrain Brand Identity (root)
- .update
- check-secrets.js
- Money Centavos Helpers
- Owner Login Flow
- Admin Logo Brand Assets
- Admin Favicon Brand Mark
- Site Favicon Brand Mark
- Customer Site Logo Assets
- Owner Login Auth
- Discounts and Money Rules

## God Nodes (most connected - your core abstractions)
1. `an()` - 64 edges
2. `ns()` - 57 edges
3. `escapeHtml()` - 56 edges
4. `s()` - 43 edges
5. `get()` - 38 edges
6. `toast()` - 38 edges
7. `n()` - 37 edges
8. `peso()` - 35 edges
9. `no` - 35 edges
10. `va` - 31 edges

## Surprising Connections (you probably didn't know these)
- `backupConfig()` --calls--> `fromProjectRoot()`  [EXTRACTED]
  admin/backup.js → shared/paths.js
- `openLocalDatabase()` --calls--> `sqliteStatements()`  [EXTRACTED]
  admin/db.js → shared/dialects.js
- `openLocalDatabase()` --calls--> `ensureSqliteColumns()`  [EXTRACTED]
  admin/db.js → shared/migrate.js
- `mountDashboardRoutes()` --indirect_call--> `shortDayLabel()`  [INFERRED]
  admin/routes/dashboard.js → shared/time-buckets.js
- `mountDashboardRoutes()` --indirect_call--> `shortHourLabel()`  [INFERRED]
  admin/routes/dashboard.js → shared/time-buckets.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Hydrain Brand Identity Composition** — hydrain_logo, hydrain_water_droplet_mascot, hydrain_wordmark, hydrain_tagline, hydrain_wave_motif, hydrain_brand_palette [EXTRACTED 1.00]
- **Offline-Safe Data Design Rules** — readme_ulid_keys, readme_last_write_wins, readme_stock_ledger, readme_centavo_money, readme_soft_delete [EXTRACTED 1.00]
- **Offline Sync Write-Queue Flow** — readme_offline_first_sync, readme_outbox_queue, readme_ulid_keys, readme_last_write_wins, readme_soft_delete [EXTRACTED 1.00]
- **Customer Site Landing to Order to Track Flow** — site_index_landing_page, site_order_order_page, site_track_track_page, readme_netlify_functions_api, readme_customer_offline_queue [INFERRED 0.85]

## Communities (57 total, 9 thin omitted)

### Community 0 - "Admin Shell and API Client"
Cohesion: 0.06
Nodes (127): api(), del(), get(), isNetworkError(), markAuthLost(), post(), put(), boot() (+119 more)

### Community 1 - "server.js"
Cohesion: 0.17
Nodes (12): app, APP_PAGES, backup, db, line(), PORT, previousUpdate, server (+4 more)

### Community 2 - "Customer Site UI Shell"
Cohesion: 0.07
Nodes (75): api(), errorCard(), escapeHtml(), logoMark(), peso(), renderFooter(), renderHeader(), app (+67 more)

### Community 3 - "n"
Cohesion: 0.06
Nodes (16): Be(), Bi(), ca(), Ci(), Do(), eo(), Fi(), getLabelAndValue() (+8 more)

### Community 4 - "zt"
Cohesion: 0.05
Nodes (17): Bt(), color(), Cs, Ft(), Gt(), It(), jt(), kt() (+9 more)

### Community 5 - "Chart.js Core Exports"
Cohesion: 0.04
Nodes (30): at(), b(), beforeDraw(), beforeLayout(), cn(), destroy(), draw(), es() (+22 more)

### Community 6 - "da"
Cohesion: 0.10
Nodes (17): beforeDatasetDraw(), beforeDatasetsDraw(), da(), ea(), fa(), ga(), ha, ia() (+9 more)

### Community 7 - "Offline Sync Service"
Cohesion: 0.11
Nodes (15): mysqlUpserts, readState(), sqliteUpserts, STATE_PATH, writeState(), TABLE_BY_NAME, TABLE_DEFS, TABLE_NAMES (+7 more)

### Community 8 - "Netlify Customer Functions"
Cohesion: 0.12
Nodes (24): config, hits, config, config, config, FINISHED, hits, orderResponse() (+16 more)

### Community 9 - "SQLite Backup Service"
Cohesion: 0.12
Nodes (30): backupConfig(), BUSINESS_TABLES, changeCountSince(), countSince(), createBackupService(), backupIfChanged(), getStatus(), runNow() (+22 more)

### Community 10 - "Chart.js Time Scale Ticks"
Cohesion: 0.10
Nodes (9): buildLookupTable(), _generate(), _getTimestampsForTable(), initOffsets(), lt(), no, nt(), zi() (+1 more)

### Community 11 - "Secret Scan and Scripts"
Cohesion: 0.09
Nodes (17): DB_PATH, ADMIN_DIR, DATA_DIR, PUBLIC_DIR, BANNER, FILES, FROM, ROOT (+9 more)

### Community 13 - "Chart.js Tooltip Geometry"
Cohesion: 0.11
Nodes (21): ai(), ao(), average(), getCenterPoint(), ho(), Hs, _i(), inRange() (+13 more)

### Community 15 - "package.json"
Cohesion: 0.08
Nodes (25): dependencies, dotenv, express, express-session, mysql2, description, engines, node (+17 more)

### Community 16 - "s"
Cohesion: 0.11
Nodes (16): Fn(), Fo(), Gn(), go(), H(), ii(), s(), label() (+8 more)

### Community 17 - "getPixelForValue"
Cohesion: 0.08
Nodes (14): Ae(), bo, _calculateBarIndexPixels(), _calculateBarValuePixels(), et(), getPixelForTick(), getPixelForValue(), _getRuler() (+6 more)

### Community 18 - ".update"
Cohesion: 0.15
Nodes (8): addBox(), beforeUpdate(), initialize(), removeBox(), reset(), start(), stop(), u()

### Community 19 - "ns"
Cohesion: 0.05
Nodes (14): As(), bn(), getBasePixel(), labelColor(), labelPointStyle(), ns(), on(), pn() (+6 more)

### Community 20 - "admin/update.js"
Cohesion: 0.16
Nodes (25): mountUpdateRoutes(), pendingCount(), acknowledgeApplied(), cachedCheck(), check(), compareVersions(), copyTree(), currentVersion() (+17 more)

### Community 21 - "d"
Cohesion: 0.09
Nodes (3): d(), Xs(), Y()

### Community 22 - "Database Init and Seeding"
Cohesion: 0.21
Nodes (17): applySchema(), DEFAULT_HOURS, ensureDatabase(), firstRow(), flags, line(), main(), printSummary() (+9 more)

### Community 23 - "SQLite DB and SQL Dialects"
Cohesion: 0.27
Nodes (13): columnDefinition(), columnSql(), formatDefault(), MYSQL_TYPES, mysqlStatements(), quote(), renderMySQL(), renderSQLite() (+5 more)

### Community 24 - "Chart.js Registry"
Cohesion: 0.10
Nodes (6): addElements(), fe(), ks(), nn(), sn, tn

### Community 25 - "Project Docs and Data Rules"
Cohesion: 0.14
Nodes (18): Admin SPA Shell (index.html), AGENTS.md - Agent Working Context Guide, requireApiAuth Route Gate, Automatic SQLite Backup Snapshots, Customer-Side Offline Order Retry Queue, Last-Write-Wins Conflict Resolution, Netlify Customer API (settings, products, orders, track), Offline-First Sync Architecture (+10 more)

### Community 26 - "routes/orders.js"
Cohesion: 0.06
Nodes (74): mountAuthRoutes(), requireApiAuth(), requirePageAuth(), mountAccountRoutes(), adoptInUseCategories(), DEPENDENT, ensureDefaultCategories(), findById() (+66 more)

### Community 27 - "Chart.js Adapter Layer"
Cohesion: 0.21
Nodes (4): ce(), de, dt(), he()

### Community 28 - "o"
Cohesion: 0.11
Nodes (17): a(), aa(), afterDatasetsUpdate(), determineDataLimits(), Di(), g(), ko, m() (+9 more)

### Community 29 - "i"
Cohesion: 0.18
Nodes (11): ct(), fs(), ge(), gs(), ms(), ps(), i(), vs() (+3 more)

### Community 30 - "o"
Cohesion: 0.09
Nodes (15): dn(), e(), ei(), En, gi(), j(), je(), mi() (+7 more)

### Community 31 - "createSyncService"
Cohesion: 0.21
Nodes (14): createSyncService(), applyPulledRow(), doRun(), getPool(), pullOnce(), pushOnce(), pushRecord(), runOnce() (+6 more)

### Community 32 - "va"
Cohesion: 0.08
Nodes (14): afterDraw(), afterEvent(), afterUpdate(), ba, configure(), Ee(), f(), ki() (+6 more)

### Community 33 - "hi"
Cohesion: 0.22
Nodes (8): dataset(), generateLabels(), hi(), index(), ji(), Re(), ve(), Yi()

### Community 34 - "Dashboard Time Buckets"
Cohesion: 0.25
Nodes (19): mountDashboardRoutes(), bucketSeries(), currentMonthDayKeys(), currentWeekDayKeys(), currentYearHalfMonthKeys(), dateKeysFrom(), dayKey(), halfMonthKey() (+11 more)

### Community 35 - "site-dev.js"
Cohesion: 0.24
Nodes (8): MIME, PORT, readBody(), ROOT, ROUTES, send(), server, SITE

### Community 36 - "test-price-history.js"
Cohesion: 0.25
Nodes (4): dotenv, api(), cleanup(), ORIGINAL_PRICE

### Community 37 - ".getLabels"
Cohesion: 0.29
Nodes (3): buildTicks(), init(), po()

### Community 38 - "reset-password.js"
Cohesion: 0.29
Nodes (8): openLocalDatabase(), args, askHidden(), choosePassword(), line(), main(), SET_PASSWORD, USERNAME

### Community 43 - "Windows Installer Script"
Cohesion: 0.26
Nodes (7): Get-NodeVersion(), Install-Node(), Stop-Install(), Test-NodeReady(), Update-SessionPath(), Write-Bad(), Write-Warn2()

### Community 44 - "make-icon.mjs"
Cohesion: 0.15
Nodes (10): AND_MASK, BG, dir, DROP, entry, header, image, OUT (+2 more)

### Community 45 - "TiDB Bootstrap and Pool"
Cohesion: 0.27
Nodes (10): BOOTSTRAP_TABLES, bootstrapIfNeeded(), toSqliteValue(), connectionConfig(), createConnection(), createPool(), describeTarget(), sslConfig() (+2 more)

### Community 49 - "Hydrain Brand Identity (root)"
Cohesion: 0.38
Nodes (9): Hydrain Brand Identity System, Cyan, Azure and Deep Navy Brand Palette, Hydrain Water Station Logo, Splash and Droplet Accents, Water Station Tagline, Smiling Water Droplet Mascot, Water Station Refilling Business, Curling Wave Ribbon Motif (+1 more)

### Community 51 - "check-secrets.js"
Cohesion: 0.17
Nodes (5): files, FORBIDDEN, offending, pemFiles, walkFiles()

### Community 52 - "Money Centavos Helpers"
Cohesion: 0.36
Nodes (6): centsToPlainString(), CURRENCIES, DEFAULT_CURRENCY, formatCents(), fromCents(), resolveCurrency()

### Community 53 - "Owner Login Flow"
Cohesion: 0.33
Nodes (6): checkOwner(), errorBox, form, noOwnerBox, show(), submit

### Community 54 - "Admin Logo Brand Assets"
Cohesion: 0.60
Nodes (6): Aqua-Blue Brand Color Palette, Smiling Water Droplet Mascot, Hydrain Brand Wordmark, Hydrain Water Station Logo, "Water Station" Tagline, Water Splash and Wave Background

### Community 56 - "Admin Favicon Brand Mark"
Cohesion: 0.40
Nodes (5): Hydrain Admin Web Application, Hydrain Favicon, Hydrain Brand, Smiling Water Drop Mascot, Water Station Business

### Community 58 - "Site Favicon Brand Mark"
Cohesion: 0.60
Nodes (5): Hydrain Favicon, Hydrain Wordmark ("Hydrain" + "WATER STATION"), Customer Site Brand Identity (favicon/logo tile), Smiling Water-Droplet Mascot, Turquoise Wave/Splash Backdrop and Aqua Bubbles

### Community 59 - "Customer Site Logo Assets"
Cohesion: 0.60
Nodes (5): Aqua/Blue Splash Colour Palette and Wave Motif, Hydrain Brand Identity, Hydrain Water Station Logo (logo.jpg), Smiling Water Droplet Mascot, Rounded Blue Wordmark Lockup with 'WATER STATION' Subtitle

## Knowledge Gaps
- **13 isolated node(s):** `Last-Write-Wins Conflict Resolution`, `Soft Deletes via deleted_at`, `Track Stock Toggle and Refill-as-Service Rule`, `Client-Generated ULID Primary Keys`, `Customer Order Tracking Page` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 301 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ns()` connect `ns` to `va`, `n`, `zt`, `Chart.js Core Exports`, `Chart.js Time Scale Ticks`, `getPixelForValue`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `s()` (e.g. with `ho()` and `ii()`) actually correct?**
  _`s()` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Last-Write-Wins Conflict Resolution`, `Soft Deletes via deleted_at`, `Track Stock Toggle and Refill-as-Service Rule` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Admin Shell and API Client` be split into smaller, more focused modules?**
  _Cohesion score 0.05732295873140943 - nodes in this community are weakly interconnected._
- **Why does `tn` connect `Chart.js Registry` to `.update`, `Chart.js Core Exports`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Customer Site UI Shell` be split into smaller, more focused modules?**
  _Cohesion score 0.06554621848739496 - nodes in this community are weakly interconnected._
- **Why does `an()` connect `an` to `hi`, `Chart.js Core Exports`, `.notifyPlugins`, `s`, `.update`, `.update`, `Chart.js Registry`, `i`, `o`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._