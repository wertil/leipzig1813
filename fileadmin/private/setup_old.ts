page {
    shortcutIcon = fileadmin/favicon.ico
}

<INCLUDE_TYPOSCRIPT: source="FILE:fileadmin/site/conf/meta.txt">
### <INCLUDE_TYPOSCRIPT> BEGIN:
page.includeJS.file1 = fileadmin/site/js/jquery-1.7.1.min.js
page.includeCSS.file1 = fileadmin/site/css/layout.css
page.includeCSS.file2 = fileadmin/site/css/tt_news_1813.css
page.includeCSS.file3 = fileadmin/site/css/ext_srlanguagemenu.css
page.headerData.100 = TEXT
page.headerData.100.value (
    <script type="text/javascript">
    jQuery(document).ready(function($) {
        $("#anmeldungname").keyup(function(){
            $("#anmeldungsubject").val('Anmeldung – '+$("#anmeldungname").val())
        });
    });
</script>
<link rel="stylesheet" type="text/css" href="//cdnjs.cloudflare.com/ajax/libs/cookieconsent2/3.0.3/cookieconsent.min.css" />
<script src="//cdnjs.cloudflare.com/ajax/libs/cookieconsent2/3.0.3/cookieconsent.min.js"></script>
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
    baseURL = http://localhost/1813-7-6/
    tx_realurl_enable = 1
    prefixLocalAnchors = all
}

// Language Englisch
[globalVar = GP:L = 1]
config.linkVars = L
config.sys_language_uid = 1
config.language = en
config.locale_all = en_GB
config.htmlTag_langKey = en_GB
    [global]

#russisch
    [globalVar = GP:L = 2]
config.language = ru
config.locale_all = ru_RU
config.htmlTag_langKey = ru
config.sys_language_uid = 2
    [global]

// Language Francais
    [globalVar = GP:L = 3]
config.linkVars = L
config.sys_language_uid = 3
config.language = fr
config.locale_all = fr_FR
config.htmlTag_langKey = fr_FR
    [global]

temp.langmenu = HMENU
temp.langmenu{
# Ein Sprach-Menü wird erzeugt
    special = language
# Reihenfolge und Auswahl der Sprachen im Menü
# special.value = 0,1,2,3
    special.value = 0,1,2,3

    special.normalWhenNoLanguage = 0
    wrap =<ul id="language_switch">|</ul>
    1 = TMENU
    1 {
        noBlur = 1
# Standard Sprachen
        NO = 1
        NO {
            linkWrap =<li>|</li>
# Standard-Titel für den Link wäre Seitenttitel
# =&gt; anderer Text als Link-Text (Optionsschift)
            stdWrap.override = Deutsch || English || Русскии || Francais
# Standardmäßige Verlinkung des Menüs ausschalten
# Da diese sonstige GET-Parameter nicht enthält
            doNotLinkIt = 1
# Nun wird der Link mit den aktuellen GET-Parametern neu aufgebaut
            stdWrap.typolink.parameter.data = page:uid
            stdWrap.typolink.additionalParams = &L=0 || &L=1 || &L=2 || &L=3
#stdWrap.typolink.addQueryString = 1
#stdWrap.typolink.addQueryString.exclude = L,id,no_cache
#stdWrap.typolink.addQueryString.method = GET
#stdWrap.typolink.useCacheHash = 1
#stdWrap.typolink.no_cache = 0


        }
# Aktive Sprache
        ACT <.NO
        ACT.linkWrap =<li class="active">|</li>
# NO + Übersetzung nicht vorhanden
        USERDEF1 <.NO
# ACT + Übersetzung nicht vorhanden
        USERDEF2 < .ACT
    }
}
/*
 [globalVar = TSFE:id=76,TSFE:id=162]
 page {
 10 {
 template.file = fileadmin/site/html/index.html
 }
 }
 [global]
 */
### <INCLUDE_TYPOSCRIPT> END:

page = PAGE
page {
    config.doctype = html_5
    bodyTag >
    bodyTagCObject = TEXT
    bodyTagCObject.dataWrap = <body class="body-page-{TSFE:id}">

    10 = TEMPLATE
    10 {
        template = FILE
        template.file = fileadmin/site/html/content.html
        workOnSubpart = DOKUMENT
        marks {

            CONTENTMAIN < styles.content.get
            CONTENTLEFT < styles.content.getLeft
            CONTENTRIGHT < styles.content.getRight
            CONTENTPIC < styles.content.getBorder

      # tt_news auf DEPESCHEN platzieren #
      DEPESCHEN  = COA
            DEPESCHEN  < plugin.tt_news
            DEPESCHEN  {
                code >
                code = LATEST
                catImageMode = 0
                catTextMode = 1
                latestLimit = 2
                useSubCategories = 1
                displaySubCategories = 1
                categoryMode = 1
                tt_news.latestLimit = 2
                pid_list = 18
                singlePid = 221
                backPid = 184
                archiveTypoLink.parameter = 207
                archiveTypoLink.ATagParams = class = "button-link"
                excludeAlreadyDisplayedNews = 0
        # nur eine spezielle kategorie ausgeben-> hier DEPESCHEN #
        categorySelection = 8
        # ——————— # EXT TT_NEWS # ——————— # HTML Template fur tt_news
                templateFile = fileadmin/site/html/tt_news_1813.html
            }

            PRESSE = COA
            PRESSE.10 = HMENU
            PRESSE.10{
                special = directory
                special.value = 185,199
        #download als namen ausblenden
                excludeUidList = 199
                wrap = <ul class='home-links'>|</ul>
                1 = TMENU
                1 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <li>|</li>

                }
                1.CUR < .1.NO
                1.CUR.wrapItemAndSub = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.wrapItemAndSub = <li class="active">|</li>
                2 = TMENU
                2 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <li>|</li>

                }
                2.CUR < .1.NO
                2.CUR.wrapItemAndSub = <li class="active">|</li>
                2.ACT < .1.NO
                2.ACT.wrapItemAndSub = <li class="active">|</li>
            }
      #link zu download anhängen
            PRESSELINK = TEXT
      #PRESSELINK.value= 231
            PRESSELINK.typolink {
                parameter = 231
                ATagParams = class="button-link"
#        wrap = <button type="button"> | </button>
            }

      # tt_news auf RUNDUM1813 #
      RUNDUM1813 = COA
            RUNDUM1813.10 = HMENU
            RUNDUM1813.10{
                special = directory
                special.value = 271
        #excludeUidList = 148,156,157
                wrap = <ul class='home-links'>|</ul>
                1 = TMENU
                1 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <li>|</li>

                }
                1.CUR < .1.NO
                1.CUR.wrapItemAndSub = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.wrapItemAndSub = <li class="active">|</li>
            }
      #link zu download anhängen
            RUNDUM1813LINK = TEXT
      #RUNDUM1813LINK.value= alle Themen
            RUNDUM1813LINK.typolink {
            # parameter verlinkt auf seite mit verweis, zwecks mehrsprachigkeit
                parameter = 232
                ATagParams = class="button-link"
        #wrap = <button type="button"> | </button>
            }

            BACKPIC = COA
            BACKPIC {
                10 = TEXT
                10.data = levelmedia:-1,slide
                10.split {
                    token = ,
                        cObjNum = 1
                    1 {
                        10 = IMG_RESOURCE
                        10.file {
                        import.current = 1
                        import = uploads/media/
                        import.listNum = 0
                            // beispiel breite höhe
                        #maxW = 644
               #maxH = 415
                        }
                        10.stdWrap.wrap = <img src="|" />
                    }
                }
            }

            LANGNAVI < temp.langmenu

            /*LANGNAVI = HMENU
             LANGNAVI {
             special =language
             special.value = 0,1
             wrap = <ul>|</ul>
             1 = TMENU
             1 {
             #expAll = 1
             #noBlur = 1
             NO = 1
             NO.wrapItemAndSub = <li>|</li>

             }
             1.CUR < .1.NO
             1.CUR.wrapItemAndSub = <li class="active">|</li>
             1.ACT < .1.NO
             1.ACT.wrapItemAndSub = <li class="active">|</li>
             }
             */

            TOPNAVI = HMENU
            TOPNAVI {
                special = directory
                special.value = 243
       #excludeUidList = 148,156,157
                wrap = <ul>|</ul>
                1 = TMENU
                1 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <li>|</li>

                }
                1.CUR < .1.NO
                1.CUR.wrapItemAndSub = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.wrapItemAndSub = <li class="active">|</li>
            }

            HEADERNAVI = HMENU
            HEADERNAVI {
                special = directory
                special.value = 73
                wrap = <ul class="nav-level-1">|</ul>
                1 = TMENU
                1 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <li>|</li>

                }
                1.CUR < .1.NO
                1.CUR.wrapItemAndSub = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.wrapItemAndSub = <li class="active">|</li>

                2 = TMENU
                2.wrap = <ul class="nav-level-2">|</ul>
                2 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <li>|</li>
                }
                2.CUR < .2.NO
                2.CUR.wrapItemAndSub = <li>|</li>
                2.ACT < .2.NO
                2.ACT.wrapItemAndSub = <li>|</li>

                3 = TMENU
                3.wrap = <ul class="nav-level-3">|</ul>
                3 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <li>|</li>
                }
                3.CUR < .2.NO
                3.CUR.wrapItemAndSub = <li>|</li>
                3.ACT < .2.NO
                3.ACT.wrapItemAndSub = <li>|</li>
                4 = TMENU
                4.wrap = <ul class="nav-level-4">|</ul>
                4 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <li>|</li>
                }
                4.CUR < .2.NO
                4.CUR.wrapItemAndSub = <li>|</li>
                4.ACT < .2.NO
                4.ACT.wrapItemAndSub = <li>|</li>

            }

            NAVIGATIONBOTTOM= HMENU
            NAVIGATIONBOTTOM{
                special = directory
                special.value = 74
                wrap = <ul>|</ul>
                1 = TMENU
                1 {
                    NO = 1
                    NO.linkWrap = <li>|</li>
                }
                1.CUR < .1.NO

                1.CUR.ATagParams = class="active"
                1.CUR.linkWrap = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.linkWrap = <li class="active">|</li>
            }

            MENU_COMMUNITY = HMENU
            MENU_COMMUNITY {
                special = directory
                special.value = 75
                1 = GMENU
                1 {
                    NO {
                        ATagParams = target="_blank"
                        format = png
                        XY=20,20
                        stdWrap.htmlSpecialChars = 1
                        4 = IMAGE
                        4.file {
                        import.field = media
                        import = uploads/media/
                        import.listNum = 0
                        }
                    }
                }
            }

            ZONELINKS = HMENU
            ZONELINKS {
                special = directory
                special.value = 73
        # Home ausblenden
                excludeUidList = 76
                entryLevel=0
        #wrap=<ul>|</ul>
                1 = TMENU
                1 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <ul>|</ul>
                    NO.linkWrap = <li><h4>|</h4></li> |*| <li><h4>|</h4></li> |*| <li><h4>|</h4></li> |*| <li><h4>|</h4></li>
                }
                1.CUR < .1.NO
                1.CUR.ATagParams = class="active"
                1.CUR.linkWrap = <li class="active"><h4>|</h4></li>
                1.ACT < .1.NO
                1.ACT.linkWrap = <li class="active"><h4>|</h4></li>

                2 = TMENU
                2 {
                    NO = 1
                    NO.linkWrap = <li>|</li> |*| <li>|</li> |*| <li>|</li>
                }
                2.CUR < .1.NO

                2.CUR.ATagParams = class="active"
                2.CUR.linkWrap = <li class="active">|</li>
                2.ACT < .1.NO
                2.ACT.linkWrap = <li class="active">|</li>
            }

            ZONEMITTE = HMENU
            ZONEMITTE {
                special = directory
                special.value = 175
                entryLevel=0
        #wrap=<ul>|</ul>
                1 = TMENU
                1 {
                    expAll = 1
                    noBlur = 1
                    NO = 1
                    NO.wrapItemAndSub = <ul>|</ul>
                    NO.linkWrap = <li><h4>|</h4></li> |*| <li><h4>|</h4></li> |*| <li><h4>|</h4></li>
                }
                1.CUR < .1.NO
                1.CUR.ATagParams = class="active"
                1.CUR.linkWrap = <li class="active"><h4>|</h4></li>
                1.ACT < .1.NO
                1.ACT.linkWrap = <li class="active"><h4>|</h4></li>

                2 = TMENU
                2 {
                    NO = 1
                    NO.linkWrap = <li>|</li> |*| <li>|</li> |*| <li>|</li>
                }
                2.CUR < .1.NO

                2.CUR.ATagParams = class="active"
                2.CUR.linkWrap = <li class="active">|</li>
                2.ACT < .1.NO
                2.ACT.linkWrap = <li class="active">|</li>
            }

            ZONERECHTS = TEXT
            ZONERECHTS {
                value =

            }

            DEPESCHENTITEL= HMENU
            DEPESCHENTITEL{
                special = list
                special.value = 184
        #wrap = <h3>|</h3>
                1 = TMENU
                1 {
                    NO = 1
                    NO.linkWrap = <h3>|</h3>
                }
            }


            RUNDUM1813TITEL= HMENU
            RUNDUM1813TITEL{
                special = list
                special.value = 271
        #wrap = <h3>|</h3>
                1 = TMENU
                1 {
                    NO = 1
                    NO.linkWrap = <h3>|</h3>
                }
            }

            PRESSETITEL= HMENU
            PRESSETITEL{
                special = list
                special.value = 185
        #wrap = <h3>|</h3>
                1 = TMENU
                1 {
                    NO = 1
                    NO.linkWrap = <h3>|</h3>
                }
            }

            PICBLOCKTITELPIC= HMENU
            PICBLOCKTITELPIC{
                special = list
                special.value = 100
                wrap = <ul>|</ul>
                1 = TMENU
                1 {
                    NO = 1
                    NO.linkWrap = <li>|</li>
                }
                1.CUR < .1.NO

                1.CUR.ATagParams = class="active"
                1.CUR.linkWrap = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.linkWrap = <li class="active">|</li>
            }

            PICBLOCKTITELMOVIE= HMENU
            PICBLOCKTITELMOVIE{
                special = list
                special.value = 102
                wrap = <ul>|</ul>
                1 = TMENU
                1 {
                    NO = 1
                    NO.linkWrap = <li>|</li>
                }
                1.CUR < .1.NO

                1.CUR.ATagParams = class="active"
                1.CUR.linkWrap = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.linkWrap = <li class="active">|</li>
            }
            PICBLOCKTITELTICKET= HMENU
            PICBLOCKTITELTICKET{
                special = list
                special.value = 103
                wrap = <ul>|</ul>
                1 = TMENU
                1 {
                    NO = 1
                    NO.linkWrap = <li>|</li>
                }
                1.CUR < .1.NO

                1.CUR.ATagParams = class="active"
                1.CUR.linkWrap = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.linkWrap = <li class="active">|</li>
            }
            PICBLOCKPICPIC= HMENU
            PICBLOCKPICPIC{
                special = list
                special.value = 105
                1 = GMENU
                1 {
                    NO {
                        ATagParams = target="_blank"
                        format = png
                        XY=280,190
                        stdWrap.htmlSpecialChars = 1
                        4 = IMAGE
                        4.file {
                        import.field = media
                        import = uploads/media/
                        import.listNum = 0
                        }
                    }
                }
            }
            PICBLOCKPICMOVIE= HMENU
            PICBLOCKPICMOVIE{
                special = list
                special.value = 106
                1 = GMENU
                1 {
                    NO {
                        ATagParams = target="_blank"
                        format = png
                        XY=280,190
                        stdWrap.htmlSpecialChars = 1
                        4 = IMAGE
                        4.file {
                        import.field = media
                        import = uploads/media/
                        import.listNum = 0
                        }
                    }
                }
            }
            PICBLOCKPICTICKET= HMENU
            PICBLOCKPICTICKET{
                special = list
                special.value = 107
                1 = GMENU
                1 {
                    NO {
                        ATagParams = target="_blank"
                        format = png
                        XY=280,190
                        stdWrap.htmlSpecialChars = 1
                        4 = IMAGE
                        4.file {
                        import.field = media
                        import = uploads/media/
                        import.listNum = 0
                        }
                    }
                }
            }

            CONTENTNAVIGATION = COA
    ##CONTENTNAVIGATION.wrap = <ul id="menu_left">|</ul>
            CONTENTNAVIGATION.10 = HMENU
            CONTENTNAVIGATION.10{
            # [treelevel = 1,2,3,4]
     # special=directory
     # special.value.data = leveluid:-1
     # [treelevel = 3]
     #
      entryLevel = 2
    #  [end]
      #entryLevel = leveluid: 2
                wrap = <ul>|</ul>

                1 = TMENU
                1 {
                    NO = 1
                    NO.linkWrap = <li>|</li> |*| <li>|</li> |*| <li>|</li>
                }
                1.CUR < .1.NO
                1.CUR.ATagParams = class="active"
                1.CUR.linkWrap = <li class="active">|</li>
                1.ACT < .1.NO
                1.ACT.linkWrap = <li class="active">|</li>

                2 = TMENU
                2 {
                    wrap =<ul class='content-navi-sublink'>|</ul>
                    NO = 1
        #NO.wrapItemAndSub = <ul class='content-navi-sublink'>|</ul>
                    NO.linkWrap = <li class="ebene-2">|</li> |*| <li class="ebene-2">|</li> |*| <li class="ebene-2">|</li>
                }
                2.CUR < .1.NO
                2.CUR.ATagParams = class="active"
                2.CUR.linkWrap = <li class="ebene-2 active">|</li>
                2.ACT < .1.NO
                2.ACT.linkWrap = <li class="ebene-2 active">|</li>

                3 = TMENU
                3 {
                    NO = 1
                    NO.linkWrap = <li class="ebene-3">|</li> |*| <li class="ebene-3">|  </li> |*|  <li class="ebene-3">|</li>
                }
                4 = TMENU
                4 {
                    NO = 1
                    NO.linkWrap = <li class="ebene-4">|</li> |*| <li class="ebene-4">|  </li> |*|  <li class="ebene-4">|</li>
                }

            }

      # ID der Startseite = 4
            LOGOLINK= COA
            LOGOLINK {
                10 = TEXT
                10.value = <img src="fileadmin/site/img/layout/header_logos.png" />
                10.typolink {
                    parameter = 76
                    wrap = <div id="logo"> | </div>
                }
            }
        }
    }
}

### <INCLUDE_TYPOSCRIPT> BEGIN:

[globalVar = TSFE:id=76]
page {
    10 {
        template.file = fileadmin/site/html/index.html
    }
}
[global]

### <INCLUDE_TYPOSCRIPT> END:
