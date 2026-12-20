
page = PAGE
page {
    10 = FLUIDTEMPLATE
    10 {

        file = fileadmin/private/templates/template_content.html
        partialRootPath = fileadmin/private/partials
        layoutRootPath = fileadmin/private/layouts

        variables {
            main < styles.content.get
            main.select.where = colPos=0
            bild_unten < styles.content.get
            bild_unten.select.where = colPos=3
        }

    }



    shortcutIcon = fileadmin/favicon.ico
    includeCSS.style = /fileadmin/private/styles/layout.css
    # includeCSS.name = ...
    # includeJS.name = ...
    # includeJSFooter.name = ...
}

page.headerData.100 = TEXT
page.headerData.100.value (
<link rel="stylesheet" type="text/css" href="//cdnjs.cloudflare.com/ajax/libs/cookieconsent2/3.0.3/cookieconsent.min.css" />
<script src="//cdnjs.cloudflare.com/ajax/libs/cookieconsent2/3.0.3/cookieconsent.min.js"></script>
<script
  src="https://code.jquery.com/jquery-3.5.1.min.js"
  integrity="sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0="
  crossorigin="anonymous"></script>
<script>
    window.addEventListener("load", function(){
        window.cookieconsent.initialise({
            "palette": {
                "popup": {
                    "background": "#83412c",
                    "text": "#ffffff"
                },
                "button": {
                    "background": "#CCD4D9"
                }
            },
            "content": {
                "message": "Um die Webseite optimal gestalten und fortlaufend verbessern zu können, verwenden wir Cookies. Durch die weitere Nutzung der Webseite stimmen Sie der Verwendung von Cookies zu. Weitere Informationen erhalten Sie in der",
                "dismiss": "Akzeptieren",
                "link": "Datenschutzerklärung.",
                "href": "http://www.leipzig1813.com/de/verband/datenschutz.html"
            }
        })});
</script>
)

plugin.tx_powermail.settings.styles.bootstrap.addBootstrap = 1

// CONFIG
// Einstellungen für Standardsprache
config {
    linkVars = L
    uniqueLinkVars = 1
    htmlTag_langKey = de_DE
    sys_language_uid = 0
    language = de
  #locale_all = de_DE
    locale_all = de_DE.UTF8
    sys_language_mode = content_fallback
  #sys_language_overlay = hideNonTranslated

    simulateStaticDocuments = 0
    tx_realurl_enable = 1
    prefixLocalAnchors = all
}

// Language Englisch
[siteLanguage("languageId") == 1]
config.linkVars = L
config.sys_language_uid = 1
config.language = en
config.locale_all = en_GB
config.htmlTag_langKey = en_GB
    [global]

#russisch
    [siteLanguage("languageId") == 2]
config.language = ru
config.locale_all = ru_RU
config.htmlTag_langKey = ru
config.sys_language_uid = 2
    [global]

// Language Francais
    [siteLanguage("languageId") == 3]
config.linkVars = L
config.sys_language_uid = 3
config.language = fr
config.locale_all = fr_FR
config.htmlTag_langKey = fr_FR
    [global]