# Go-live plan: leipzig1813.com on TYPO3 13 / PHP 8.4 (IONOS)

**LIVE since 2026-12-20**: `leipzig1813.com` targets `/lp13/public` on PHP 8.4 (staging was skipped; the
test subdomain was not ready). Checked after the switch: 114 visible pages OK, all 1,721 images/CSS/file links
load (44 via a `Presse`→`presse` redirect), backend login page, old redirects. Rollback still possible
(target `/`, PHP 7.4) as long as the old files in the webspace root and the old DB exist.

Original status 2026-12-20: the upgraded site (TYPO3 13.4.42 LTS, Composer, PHP 8.4) runs locally in
`C:\xampp\htdocs\leipzig1813`. Live is still TYPO3 10.4.3 on PHP 7.4.33. This plan moves the
local result to the IONOS webspace **next to** the old site, tests it on a staging address, and
then switches the domain over. The old site and its database stay untouched, so switching back
takes a minute.

No credentials, hostnames or user names belong in this file (the repository is public).

## Overview

```
 today                      staging                         go-live                 later
 ─────                      ───────                         ───────                 ─────
 domain ──> /  (TYPO3 10)   domain ──> /  (TYPO3 10)        domain ──> /lp13/public  remove old site
            old DB                     old DB                         new DB         after ~4 weeks
                            test subdomain ──> /lp13/public
                                       new DB (copy)
```

`/lp13/` stands for a new folder on the webspace (any name). Its `public/` subfolder becomes the
web root, the rest (`vendor/`, `config/`, `var/`) stays outside the web root.

## 1. Clarify first (IONOS control panel / support)

| # | Question | Why it matters |
|---|---|---|
| 1 | ~~Is the PHP version set per domain or for the whole webspace?~~ **Answered 2026-12-20: per domain.** | The leipzig1813 domains (`.com`, `.org`, `.eu`) and the IONOS default domain are on PHP 7.4 with paid "PHP Extended Support"; torhaus-doelitz.eu is already on PHP 8.5. So the PHP switch only affects the leipzig1813 domains and can be done together with the domain switch. Switching also ends the Extended Support fee. |
| 2 | ~~Is PHP 8.4 offered, with the needed extensions?~~ **Yes** (checked via SSH 2026-12-20): PHP 8.4.28 CLI has curl, exif, fileinfo, gd, intl, mbstring, mysqli, openssl, pdo_mysql, sodium, zip. Still to check after upload: the **web** PHP limits (`memory_limit` ≥ 256M, `max_execution_time` ≥ 240) in the Install Tool – CLI values are not representative. | TYPO3 13 supports PHP 8.2–8.5. Locally tested on 8.4 → use 8.4. Server CLI binary: `/usr/bin/php8.4-cli`. |
| 3 | ~~Is SSH available?~~ **Yes** (answered 2026-12-20): the main webspace user has SFTP + SSH (IONOS Webhosting Premium). `mysqldump`, `mysql` and `unzip` exist; **Composer is not installed** → build `vendor/` locally and upload it (or upload `composer.phar` and run it with `php8.4-cli`). Webspace currently uses ~31 GB. | Upload one zip and unpack it on the server, copy fileadmin on the server (`cp -a`), run `vendor/bin/typo3` commands and `mysqldump` there. |
| 4 | ~~Can the domain target folder be set?~~ **Yes** (answered 2026-12-20): IONOS → Domains → domain → target folder picker. `leipzig1813.com` currently targets the webspace root `/`; `torhaus-doelitz.eu` targets `/torhaus_doelitz`. Correction: `leipzig1813.eu` is the redirect to https://www.leipzig1813.com/; `leipzig1813.org` has its own DNS entry and answered HTTP 500 after the switch → set it to a redirect as well. | Web root must be `public/` → set the target to `/lp13/public`. Staging: point the IONOS default domain (`s<number>.online.de`, if nobody uses it) or a new subdomain to `/lp13/public`. Moving `.com` away from `/` does not affect torhaus, which has its own target folder. |
| 5 | ~~Can a second database be created?~~ **Yes** (answered 2026-12-20). | The new site gets its own DB; the old DB stays untouched as the rollback. |
| 6 | ~~Is ImageMagick available?~~ **Yes**: ImageMagick 7.1.1 (`/usr/bin/convert`, `/usr/bin/magick`). | Keep `GFX.processor = ImageMagick`, `processor_path = /usr/bin/`; check thumbnails in the Install Tool (Environment → Image processing) after upload. |
| 7 | ~~Are the old root folders (`presse/`, `material/`, `images/`, `de/`) still needed?~~ **Decided 2026-12-20: keep them reachable** → copy them into the new `public/` (section 3, step 2). | No name clash with `public/` (`_assets`, `fileadmin`, `typo3`, `typo3temp`, `uploads`, `index.php`); the `.htaccess` serves existing files directly. They are not in the local copy and not in git – they are copied on the server only. Check for `.php` files in them first: old scripts may fail on PHP 8.4. |

## 2. Prepare locally

1. **Done 2026-12-20** (package in section 3). **Composer build for the server**: `composer install --no-dev --optimize-autoloader` locally
   (server: PHP 8.4.28, local: 8.4.29 – same minor version, so no `config.platform` needed). Zip the project
   without `var/` and media, upload, `unzip` on the server.
   The build contains no absolute local paths, so it can be uploaded as-is.
2. **Done 2026-12-20** (placeholders for DB and staging host). **Production settings** – a server copy of `config/system/settings.php` (not in git):
   - DB section → the new IONOS database (credentials from the control panel).
   - `SYS.trustedHostsPattern` → `(www\.)?leipzig1813\.(com|eu)` (now `.*`), plus the staging host while testing.
   - Keep `SYS.encryptionKey` and the Install Tool password hash as they are.
   - `MAIL` (IONOS SMTP) stays; `GFX.processor_path` per answer 6.
3. **`.htaccess`**: download the live `.htaccess` with FileZilla and compare with `public/.htaccess`;
   carry over any redirects added on the server since 2020.
4. **Decide the "Depeschen" pages** (`/besucherinformation/depeschen/archiv`, `…/depeschen-ansicht`):
   they already fail on live (tt_news no longer installed). Hide them or replace with a normal page.
5. Optional: disable the inactive scheduler task "File Abstraction" (has not run since 2020, no cron).

## 3. Staging on IONOS

**Package** (built 2026-12-20, local only, contains secrets → never in git):
`C:\xampp\leipzig-run\deploy\`
- `lp13.zip` (49 MB): the site from git + `vendor/` (no dev packages exist) + `composer.phar` +
  `config/system/settings.php` for the server (DB values and staging host are placeholders) +
  `lp13/.htaccess`, which blocks `https://www.leipzig1813.com/lp13/…` while the old site still
  serves the webspace root. No fileadmin media, no `uploads/`, no `_assets` (built on the server).
- `leipzig1813-typo3-13.sql` (41 MB): dump of the upgraded local DB (caches flushed, MariaDB-only
  first line removed). Contains personal data (form mails, user hashes).
- Tested locally: unpacked, `dump-autoload` publishes the 30 asset folders, `site:list` and
  `upgrade:list` (no wizards) work.

**Steps** (SSH as the main webspace user; `~` is the webspace root = the live docroot!):

1. Create a private upload folder that the web never serves, then upload the two files into it
   with FileZilla:
   `mkdir ~/deploy-private && echo "Require all denied" > ~/deploy-private/.htaccess`
2. Unpack: `cd ~ && unzip -q deploy-private/lp13.zip && cd lp13`
   Check: `https://www.leipzig1813.com/lp13/composer.json` must return 404.
3. Create the new DB in IONOS. Fill in `config/system/settings.php` (`nano`): the four
   `DB_…_FROM_IONOS` values, and replace `STAGING_HOST` in `trustedHostsPattern` with the
   staging host name (dots as `\\.`).
4. Build autoloader and assets for the server paths:
   `php8.4-cli composer.phar dump-autoload -o --no-dev`
5. Media from the old site (originals stay; `-n` keeps the newer TypoScript/templates from the zip):
   `cp -an ~/fileadmin/. public/fileadmin/ && cp -a ~/uploads public/`
6. Old root folders (done as **relative symlinks** instead of copies, because `presse` is 19 GB and `material` 6.6 GB:
   `ln -s ../../presse public/presse` etc. → the folders in the webspace root must stay). Was: `find ~/presse ~/material ~/images ~/de -name '*.php' | head` (PHP scripts
   there may fail on 8.4), then `cp -a ~/presse ~/material ~/images ~/de public/`.
7. Import the DB: `mysql -h <host> -u <user> -p <dbname> < ~/deploy-private/leipzig1813-typo3-13.sql`,
   then `php8.4-cli vendor/bin/typo3 cache:flush`.
8. IONOS: point the staging domain (IONOS default domain or a new subdomain) to `/lp13/public`,
   PHP 8.4.
9. Before testing the contact form, redirect its mails to yourself (backend → Template → page
   with the form → Setup:
   `plugin.tx_powermail.settings.setup.receiver.overwrite.email = <your address>`; remove before go-live).
10. Test (checklist in section 6), Install Tool → Environment Status green (PHP limits for the web,
    ImageMagick, writable folders).
11. Delete `~/deploy-private/` contents after the import (`lp13.zip` and the dump contain secrets).

## 4. Go-live day (about 1–2 hours)

1. **Content freeze**: tell editors not to change content (last content change was 2026-10-20,
   so this is easy).
2. **Fresh live DB dump** (IONOS: phpMyAdmin export, or `mysqldump` via SSH). Keep it as the
   rollback backup.
3. **Bring over what changed since the local copy** (backup of 2026-12-19):
   - Compare `max(tstamp)` of `pages`, `tt_content`, `sys_file`, `be_users`, `fe_users` in the
     fresh dump with the local DB. If nothing changed: only copy the new **powermail mails**
     (`tx_powermail_domain_model_mail` and `…_answer` rows created after 2026-12-17 04:01) into
     the new DB.
   - If content did change: re-run the local upgrade chain on the fresh dump (10.4.37 → 11.5 → 12.4
     → 13.4: schema compare + upgrade wizards at each step, cores are kept in the backup folders),
     then the SQL fixes below. Allow ~1 extra hour.
4. **SQL fixes** (already applied locally; only needed if the DB was re-migrated in step 3):
   - root-relative content paths: the `UPDATE tt_content …` in `README.md`,
   - `db-fixes/2026-12-20-repair-rte-image-paths.sql`,
   - sys_template 73: static template `BootstrapClassesAndLayout` → `Powermail_Styling`.
5. Import the final DB into the new database; clear caches (`vendor/bin/typo3 cache:flush` via SSH,
   or Install Tool → Maintenance → Flush caches).
6. **Switch**: set the domain targets of `leipzig1813.com`, `www.` and `.eu` to `/lp13/public` (`.org` only redirects);
   PHP 8.4 for these domains (per-domain setting in the IONOS PHP overview). Remove the staging receiver override.
7. Run the checklist (section 6) on the real domain. End the content freeze.

## 5. Rollback

Set the domain targets back to `/` (and PHP back to 7.4 if it was changed). The old files and the
old database were not touched. Contact-form mails received on the new site in between are in the
new DB and can be copied back if needed.

## 6. Test checklist (staging and after the switch)

- [ ] Homepage and all main menu pages load (69 internal links), no "Oops, an error occurred".
- [ ] Images load (1,635 on 114 visible pages locally); new image upload creates a thumbnail.
- [ ] Stylesheet loads on subpages (e.g. `/verband/kontakt`).
- [ ] Contact form `/verband/kontakt`: submit, mail arrives (staging: to your own address), entry in backend.
- [ ] Backend login, page module, list module, file list, editing and saving a content element.
- [ ] Redirects from `.htaccess` still work; `http://` → `https://`, `.eu` and non-www variants.
- [ ] Install Tool reachable only with password; Environment Status green.
- [ ] Old URLs in `/presse/`, `/material/`, `/images/`, `/de/` load (per answer 7).

## 7. After go-live

- After ~2 weeks without problems: apply TYPO3's remaining "remove" schema changes
  (Install Tool → Analyze Database Structure: rename/drop obsolete fields and tables).
- Optional: convert the 13 remaining latin1 tables to utf8mb4 (incl. `sys_file`, `sys_file_reference`,
  `sys_file_metadata`, `sys_category`; matters for file names/metadata with special characters).
- After ~4 weeks: archive the old site folder and old DB (download, then delete on the server).
- Keep TYPO3 13 updated (patch releases); free support until 31 Dec 2027, then plan TYPO3 14.
