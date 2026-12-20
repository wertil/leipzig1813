lib.depeschenTitel= HMENU
lib.depeschenTitel {
    special = list
    special.value = 184
        #wrap = <h3>|</h3>
    1 = TMENU
    1 {
        NO = 1
        NO.linkWrap = <h3>|</h3>
    }
}



# tt_news auf DEPESCHEN platzieren #
lib.depeschen  = COA
lib.depeschen  < plugin.tt_news
lib.depeschen  {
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
    # HTML Template fur tt_news
    templateFile = fileadmin/private/templates/tt_news_1813.html
}
