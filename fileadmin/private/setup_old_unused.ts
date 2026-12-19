

<INCLUDE_TYPOSCRIPT: source="FILE:fileadmin/site/conf/meta.txt">
### <INCLUDE_TYPOSCRIPT> BEGIN:
page.includeJS.file1 = fileadmin/site/js/jquery-1.7.1.min.js

page.includeCSS.file2 = fileadmin/site/css/tt_news_1813.css
page.includeCSS.file3 = fileadmin/site/css/ext_srlanguagemenu.css

page.headerData.100.value (
    <script type="text/javascript">
    jQuery(document).ready(function($) {
        $("#anmeldungname").keyup(function(){
            $("#anmeldungsubject").val('Anmeldung – '+$("#anmeldungname").val())
        });
    });
</script>
)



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


        }
    }
}

