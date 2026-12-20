# leipzig1813.com – custom TYPO3 files

Site-specific files of https://www.leipzig1813.com (live: TYPO3 10.4.3, PHP 7.4 on IONOS;
local copy: **TYPO3 13.4.42 LTS on PHP 8.4**, Composer install).

Only the site's own files are in git. TYPO3 core and extensions (`vendor/`, installed by Composer from
`composer.json`/`composer.lock`), generated files in `public/`, editor media in `public/fileadmin/`,
caches/logs (`var/`) and secrets are ignored – see `.gitignore`.

| Path | What |
|---|---|
| `composer.json`, `composer.lock` | TYPO3 13 system extensions + powermail 13 (`composer install` rebuilds `vendor/` and `public/`) |
| `public/fileadmin/private/` | Active FLUIDTEMPLATE (layouts, partials, templates), TypoScript (`typoscript/`), CSS, JS, layout images |
| `public/fileadmin/site/` | Older template files still referenced by TypoScript (`conf/*.txt`, `html/`, icons) |
| `public/fileadmin/public/`, `public/fileadmin/favicon.ico` | Images referenced from templates |
| `public/fileadmin/form_definitions/` | Form framework forms |
| `public/.htaccess` | 4 custom redirects + TYPO3 default rules (the redirects come from the 2020 local copy, not re-downloaded) |
| `config/sites/1813/config.yaml` | Site configuration |
| `db-typoscript/` | Export of the active `sys_template` records (TypoScript stored in the DB), reference only |
| `db-fixes/` | SQL content fixes made locally that must also run on the live DB when going live |

`config/system/settings.php` (DB access, encryption key, install tool hash) is **not** tracked.

## Local setup

- Folder: `C:\xampp\htdocs\leipzig1813` (web root `public/`), database `leipzig1813` on the MariaDB of `C:\xampp`.
- Runs at http://localhost:8084/ via `C:\xampp\leipzig-run\start-leipzig1813.bat`
  (C:\xampp's Apache 2.4 + PHP 8.4 with its own config and `php.ini` in `C:\xampp\leipzig-run\`;
  C:\xampp's own config is not touched).
- CLI: `C:\xampp\php\php.exe -c C:/xampp/leipzig-run/php.ini vendor/bin/typo3 ...`
- Composer: `C:\xampp\php\php.exe -c C:/xampp/leipzig-run/php.ini C:/xampp/leipzig-run/composer.phar install`
- The earlier classic-mode copy (TYPO3 12) stays in `C:\xampp_7.3\htdocs\leipzig1813` as a fallback
  (port 8083, PHP 8.3); it shares the database, which is now on the TYPO3 13 schema.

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
- **12.4.45 → 13.4.42 LTS** (local, 2026-12-20, PHP 8.4.29, moved to `C:\xampp`): converted to a Composer
  install (`public/` web root, `config/`, `var/`); tracked files moved with history (`fileadmin` →
  `public/fileadmin`, `.htaccess` → `public/.htaccess`, `typo3conf/sites` → `config/sites`;
  `PackageStates.php` dropped, not used with Composer). powermail 12.6.1 → 13.4.0. DB compare (add/change
  only; removals still not applied); no upgrade wizards were pending. Fixes needed for v13:
  - `config.baseURL` (the `<base href>` tag) no longer exists → `config.absRefPrefix = /` in `baseURL.ts`,
    `includeCSS` path made absolute in `setup.ts`, three `<img>` paths in `SubFooter.html` made root-relative.
  - DB: relative `src`/`href="fileadmin/…"` and `"uploads/…"` in `tt_content.bodytext` (87 rows) made
    root-relative (`/fileadmin/…`). **Repeat this on the live DB when going live:**
    `UPDATE tt_content SET bodytext = REPLACE(REPLACE(REPLACE(REPLACE(bodytext,'src="fileadmin/','src="/fileadmin/'),'src="uploads/','src="/uploads/'),'href="fileadmin/','href="/fileadmin/'),'href="uploads/','href="/uploads/');`
  - powermail static template `BootstrapClassesAndLayout` (gone) → `Powermail_Styling` in sys_template 73.
- **Old content images repaired** (local, 2026-12-20): 59 image paths in 32 content elements pointed to files
  that no longer exist (also broken on live): `fileadmin/_migrated/RTE/…` (moved to `fileadmin/uploads/rte/`)
  and RTEmagic `…_01`/`_02` copies (same image without suffix exists). Fixed by
  `db-fixes/2026-12-20-repair-rte-image-paths.sql` (run on the live DB after the root-relative path SQL above).
  Checked: all 1,635 images on the 114 visible content pages load.
  Still broken, also on live: the tt_news "Depeschen" pages (`/besucherinformation/depeschen/archiv`,
  `…/depeschen-ansicht`, HTTP 500) – tt_news is not installed.
