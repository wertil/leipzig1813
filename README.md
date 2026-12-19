# leipzig1813.com – custom TYPO3 files

Site-specific files of https://www.leipzig1813.com (live: TYPO3 10.4.3, PHP 7.4 on IONOS;
local copy: TYPO3 10.4.37),
tracked as the baseline before the upgrade to TYPO3 13 / PHP 8.4.

Only custom files are in git. TYPO3 core (`typo3/`, `vendor/`, `index.php`), third-party
extensions (`typo3conf/ext/`: powermail, toolbar_clear_processedfiles), translations,
editor media in `fileadmin/` and caches are ignored – see `.gitignore`.

| Path | What |
|---|---|
| `fileadmin/private/` | Active FLUIDTEMPLATE (layouts, partials, templates), TypoScript (`typoscript/`), CSS, JS, layout images |
| `fileadmin/site/` | Older template files still referenced by TypoScript (`conf/*.txt`, `html/`, icons) |
| `fileadmin/public/`, `fileadmin/favicon.ico` | Images referenced from templates |
| `fileadmin/form_definitions/` | Form framework forms |
| `typo3conf/sites/1813/config.yaml` | Site configuration |
| `typo3conf/PackageStates.php` | Active extensions |
| `.htaccess` | Redirects + TYPO3 default rules (from the 2020 local copy, not re-downloaded) |
| `db-typoscript/` | Export of the active `sys_template` records (TypoScript stored in the DB), reference only |

`typo3conf/LocalConfiguration.php` is **not** tracked: it contains the encryption key,
install tool password hash and DB credentials.

## Local setup

Runs locally at http://localhost:8073/ via `C:\xampp_7.3\leipzig-run\start-leipzig1813.bat`
(Apache + PHP 7.3 from XAMPP 7.3, MariaDB from `C:\xampp`, database `leipzig1813`).

## Upgrade log

- **10.4.3 → 10.4.37** (local, 2026-12-19): core files replaced (classic install), upgrade wizard
  `svgFilesSanitization` run (no SVGs present), DB schema compare applied (core fields/indexes only,
  nothing dropped). No custom files had to change.
- **TypoScript conditions** (2026-12-19): old `[globalVar = GP:L = n]` / `[usergroup=*]` conditions
  (removed syntax since TYPO3 10, never matched and logged errors) rewritten to
  `[siteLanguage("languageId") == n]` / `[loginUser("*")]`. Note: the site config only defines German,
  so the en/ru/fr translations in the DB are not reachable (same on live).
