# Graph Report - Point Of Sale  (2026-11-26)

## Corpus Check
- 80 files · ~61,984 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .css 3, .bat 2, .example 1)

## Summary
- 1452 nodes · 3905 edges · 50 communities (44 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 123 edges (avg confidence: 0.85)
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
- e
- Offline Sync Service
- Netlify Customer Functions
- SQLite Backup Service
- Chart.js Time Scale Ticks
- Secret Scan and Scripts
- rs
- Chart.js Tooltip Geometry
- an
- Package Manifest
- .getLabels
- getPixelForValue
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
- va
- Dashboard Time Buckets
- site-dev.js
- reset-password.js
- s
- outbox.js
- Windows Installer Script
- routes/categories.js
- TiDB Bootstrap and Pool
- Hydrain Brand Identity (root)
- routes/products.js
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
5. `toast()` - 38 edges
6. `get()` - 37 edges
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
- `mountAccountRoutes()` --calls--> `hashPassword()`  [EXTRACTED]
  admin/routes/account.js → shared/passwords.js
- `adoptInUseCategories()` --calls--> `ulid()`  [EXTRACTED]
  admin/routes/categories.js → shared/ids.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Hydrain Brand Identity Composition** — hydrain_logo, hydrain_water_droplet_mascot, hydrain_wordmark, hydrain_tagline, hydrain_wave_motif, hydrain_brand_palette [EXTRACTED 1.00]
- **Offline-Safe Data Design Rules** — readme_ulid_keys, readme_last_write_wins, readme_stock_ledger, readme_centavo_money, readme_soft_delete [EXTRACTED 1.00]
- **Offline Sync Write-Queue Flow** — readme_offline_first_sync, readme_outbox_queue, readme_ulid_keys, readme_last_write_wins, readme_soft_delete [EXTRACTED 1.00]
- **Customer Site Landing to Order to Track Flow** — site_index_landing_page, site_order_order_page, site_track_track_page, readme_netlify_functions_api, readme_customer_offline_queue [INFERRED 0.85]

## Communities (50 total, 6 thin omitted)

### Community 0 - "Admin Shell and API Client"
Cohesion: 0.06
Nodes (124): api(), del(), get(), post(), put(), boot(), checkForUpdate(), currentSlug() (+116 more)

### Community 1 - "server.js"
Cohesion: 0.13
Nodes (22): mountAuthRoutes(), requireApiAuth(), requirePageAuth(), mountAccountRoutes(), mountApi(), currentSettings(), hydrate(), mountSettingsRoutes() (+14 more)

### Community 2 - "Customer Site UI Shell"
Cohesion: 0.07
Nodes (71): api(), errorCard(), escapeHtml(), logoMark(), peso(), renderFooter(), renderHeader(), app (+63 more)

### Community 3 - "n"
Cohesion: 0.06
Nodes (10): Be(), Do(), eo(), jn, n(), ne(), numeric(), Oe() (+2 more)

### Community 4 - "zt"
Cohesion: 0.05
Nodes (17): Bt(), color(), Cs, Ft(), Gt(), It(), jt(), kt() (+9 more)

### Community 5 - "Chart.js Core Exports"
Cohesion: 0.04
Nodes (48): ai(), beforeDatasetDraw(), beforeDatasetsDraw(), beforeDraw(), beforeLayout(), cn(), da(), destroy() (+40 more)

### Community 6 - "e"
Cohesion: 0.14
Nodes (6): ei(), En, init(), je(), qe(), ti()

### Community 7 - "Offline Sync Service"
Cohesion: 0.08
Nodes (29): createSyncService(), applyPulledRow(), doRun(), getPool(), pullOnce(), pushOnce(), pushRecord(), runOnce() (+21 more)

### Community 8 - "Netlify Customer Functions"
Cohesion: 0.12
Nodes (24): config, hits, config, config, config, FINISHED, hits, orderResponse() (+16 more)

### Community 9 - "SQLite Backup Service"
Cohesion: 0.12
Nodes (30): backupConfig(), BUSINESS_TABLES, changeCountSince(), countSince(), createBackupService(), backupIfChanged(), getStatus(), runNow() (+22 more)

### Community 10 - "Chart.js Time Scale Ticks"
Cohesion: 0.11
Nodes (9): buildLookupTable(), _generate(), _getTimestampsForTable(), initOffsets(), lt(), no, nt(), zi() (+1 more)

### Community 11 - "Secret Scan and Scripts"
Cohesion: 0.07
Nodes (20): ADMIN_DIR, DATA_DIR, PUBLIC_DIR, dotenv, files, FORBIDDEN, offending, pemFiles (+12 more)

### Community 13 - "Chart.js Tooltip Geometry"
Cohesion: 0.11
Nodes (25): ao(), average(), dataset(), getCenterPoint(), ho(), Hs, _i(), index() (+17 more)

### Community 14 - "an"
Cohesion: 0.05
Nodes (23): addBox(), afterDatasetsUpdate(), an(), ct(), fs(), ge(), generateLabels(), ke() (+15 more)

### Community 15 - "Package Manifest"
Cohesion: 0.08
Nodes (25): dependencies, dotenv, express, express-session, mysql2, description, engines, node (+17 more)

### Community 16 - ".getLabels"
Cohesion: 0.21
Nodes (10): buildTicks(), Fn(), go(), ii(), parse(), parseArrayData(), parseObjectData(), parsePrimitiveData() (+2 more)

### Community 17 - "getPixelForValue"
Cohesion: 0.11
Nodes (14): Ae(), ca(), _calculateBarIndexPixels(), _calculateBarValuePixels(), getLabelAndValue(), getLabelForValue(), getPixelForTick(), getPixelForValue() (+6 more)

### Community 19 - "ns"
Cohesion: 0.05
Nodes (15): As(), beforeUpdate(), bn(), getBasePixel(), initialize(), labelColor(), labelPointStyle(), ns() (+7 more)

### Community 20 - "admin/update.js"
Cohesion: 0.16
Nodes (25): mountUpdateRoutes(), pendingCount(), acknowledgeApplied(), cachedCheck(), check(), compareVersions(), copyTree(), currentVersion() (+17 more)

### Community 21 - "d"
Cohesion: 0.09
Nodes (4): d(), Di(), Xs(), Y()

### Community 22 - "Database Init and Seeding"
Cohesion: 0.17
Nodes (20): applySchema(), DEFAULT_HOURS, ensureDatabase(), firstRow(), flags, line(), main(), printSummary() (+12 more)

### Community 23 - "SQLite DB and SQL Dialects"
Cohesion: 0.18
Nodes (14): DB_PATH, columnDefinition(), columnSql(), formatDefault(), MYSQL_TYPES, mysqlStatements(), quote(), renderMySQL() (+6 more)

### Community 24 - "Chart.js Registry"
Cohesion: 0.10
Nodes (6): addElements(), at(), nn(), sn, tn, w()

### Community 25 - "Project Docs and Data Rules"
Cohesion: 0.14
Nodes (18): Admin SPA Shell (index.html), AGENTS.md - Agent Working Context Guide, requireApiAuth Route Gate, Automatic SQLite Backup Snapshots, Customer-Side Offline Order Retry Queue, Last-Write-Wins Conflict Resolution, Netlify Customer API (settings, products, orders, track), Offline-First Sync Architecture (+10 more)

### Community 26 - "routes/orders.js"
Cohesion: 0.17
Nodes (25): addPayment(), buildItems(), describeShortfalls(), FULFILLMENT, fullOrder(), getItems(), getOrder(), getPayments() (+17 more)

### Community 27 - "Chart.js Adapter Layer"
Cohesion: 0.21
Nodes (4): ce(), de, dt(), he()

### Community 30 - "o"
Cohesion: 0.07
Nodes (28): a(), aa(), determineDataLimits(), dn(), e(), Fo(), g(), gi() (+20 more)

### Community 32 - "va"
Cohesion: 0.08
Nodes (21): afterDraw(), afterEvent(), afterUpdate(), b(), ba, Bi(), Ci(), configure() (+13 more)

### Community 34 - "Dashboard Time Buckets"
Cohesion: 0.25
Nodes (19): mountDashboardRoutes(), bucketSeries(), currentMonthDayKeys(), currentWeekDayKeys(), currentYearHalfMonthKeys(), dateKeysFrom(), dayKey(), halfMonthKey() (+11 more)

### Community 35 - "site-dev.js"
Cohesion: 0.07
Nodes (23): BANNER, FILES, FROM, ROOT, TO, MIME, PORT, readBody() (+15 more)

### Community 38 - "reset-password.js"
Cohesion: 0.29
Nodes (8): openLocalDatabase(), args, askHidden(), choosePassword(), line(), main(), SET_PASSWORD, USERNAME

### Community 41 - "s"
Cohesion: 0.12
Nodes (8): bo, et(), getValueForPixel(), H(), is(), s(), label(), mo()

### Community 42 - "outbox.js"
Cohesion: 0.20
Nodes (12): getCustomer(), mountCustomerRoutes(), getExpense(), mountExpenseRoutes(), SUGGESTED_CATEGORIES, appendChange(), OUTBOX_PATH, parseLines() (+4 more)

### Community 43 - "Windows Installer Script"
Cohesion: 0.26
Nodes (7): Get-NodeVersion(), Install-Node(), Stop-Install(), Test-NodeReady(), Update-SessionPath(), Write-Bad(), Write-Warn2()

### Community 44 - "routes/categories.js"
Cohesion: 0.35
Nodes (12): adoptInUseCategories(), DEPENDENT, ensureDefaultCategories(), findById(), findByName(), LABEL, listCategories(), mountCategoryRoutes() (+4 more)

### Community 45 - "TiDB Bootstrap and Pool"
Cohesion: 0.33
Nodes (8): BOOTSTRAP_TABLES, bootstrapIfNeeded(), toSqliteValue(), connectionConfig(), createPool(), sslConfig(), fromProjectRoot(), COLUMNS

### Community 49 - "Hydrain Brand Identity (root)"
Cohesion: 0.38
Nodes (9): Hydrain Brand Identity System, Cyan, Azure and Deep Navy Brand Palette, Hydrain Water Station Logo, Splash and Droplet Accents, Water Station Tagline, Smiling Water Droplet Mascot, Water Station Refilling Business, Curling Wave Ribbon Motif (+1 more)

### Community 50 - "routes/products.js"
Cohesion: 0.33
Nodes (9): mountInventoryRoutes(), REASONS, stockRows(), defaultTrackStock(), getProduct(), hydrate(), insertInventoryLog(), mountProductRoutes() (+1 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 297 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ns()` connect `ns` to `va`, `zt`, `Chart.js Core Exports`, `Chart.js Time Scale Ticks`, `an`, `getPixelForValue`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `s()` (e.g. with `ho()` and `ii()`) actually correct?**
  _`s()` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Last-Write-Wins Conflict Resolution`, `Soft Deletes via deleted_at`, `Track Stock Toggle and Refill-as-Service Rule` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Admin Shell and API Client` be split into smaller, more focused modules?**
  _Cohesion score 0.05963924512563862 - nodes in this community are weakly interconnected._
- **Why does `an()` connect `an` to `Chart.js Core Exports`, `e`, `s`, `Chart.js Tooltip Geometry`, `Chart.js Registry`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `server.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13105413105413105 - nodes in this community are weakly interconnected._
- **Why does `ba` connect `va` to `Chart.js Tooltip Geometry`, `Chart.js Core Exports`, `an`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._