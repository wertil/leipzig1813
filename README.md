# leipzig1813.com – custom TYPO3 files

Site-specific files of https://www.leipzig1813.com (live: TYPO3 10.4.3, PHP 7.4 on IONOS;
local copy: TYPO3 12.4.45 on PHP 8.3),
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
| `.htaccess` | 4 custom redirects + TYPO3 12 default rules (the redirects come from the 2020 local copy, not re-downloaded) |
| `db-typoscript/` | Export of the active `sys_template` records (TypoScript stored in the DB), reference only |

`typo3conf/system/settings.php` (was `typo3conf/LocalConfiguration.php` before TYPO3 12) is **not** tracked: it contains the encryption key,
install tool password hash and DB credentials.

## Local setup

Runs locally at http://localhost:8083/ via `C:\xampp_7.3\leipzig-run-83\start-leipzig1813-php83.bat`
(Apache 2.4 binaries of `C:\xampp` + PHP 8.3 in `C:\php-8.3`, MariaDB from `C:\xampp`, database `leipzig1813`).
The PHP 7.3 setup on port 8073 (`C:\xampp_7.3\leipzig-run`) only works for TYPO3 10 and is no longer used.

## Upgrade log

- **10.4.3 → 10.4.37** (local, 2026-12-19): core files replaced (classic install), upgrade wizard
  `svgFilesSanitization` run (no SVGs present), DB schema compare applied (core fields/indexes only,
  nothing dropped). No custom files had to change.
- **TypoScript conditions** (2026-12-19): old `[globalVar = GP:L = n]` / `[usergroup=*]` conditions
  (removed syntax since TYPO3 10, never matched and logged errors) rewritten to
  `[siteLanguage("languageId") == n]` / `[loginUser("*")]`. Note: the site config only defines German,
  so the en/ru/fr translations in the DB are not reachable (same on live).
- **10.4.37 → 11.5.41** (local, 2026-12-19, PHP 8.3.38): core replaced; powermail 8.1.0 → 10.9.3;
  `toolbar_clear_processedfiles` removed (no TYPO3 11 version); DB compare (add/change only, the
  `zzz_deleted_*` renames of obsolete fields/tables not applied yet); wizards databaseRowsUpdateWizard,
  backendUserLanguage, sysLogChannel, shortcutRecordsMigration. Dev base URL in the site config → port 8083.
  No template/TypoScript changes needed. `.htaccess` replaced with the TYPO3 11 default (needed for the
  `/typo3/...` backend routes), keeping the 4 redirect lines at the top.
- **11.5.41 → 12.4.45** (local, 2026-12-20, PHP 8.3.38): core replaced; powermail 10.9.3 → 12.6.1;
  `recordlist` removed from PackageStates (merged into backend); LocalConfiguration.php migrated by TYPO3 to
  `typo3conf/system/settings.php`; DB compare (add/change only, removals still not applied); all wizards
  incl. powermail plugin → CType migration. The three GMENU footer image menus (`footerLeft/Middle/Right.ts`,
  commented out in `SubFooter.html`) rewritten as TMENU + FILES. `.htaccess` → TYPO3 12 default + redirects.
