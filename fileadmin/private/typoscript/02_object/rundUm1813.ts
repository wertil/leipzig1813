lib.rundUm1813Titel= HMENU
lib.rundUm1813Titel{
    special = list
    special.value = 271
        #wrap = <h3>|</h3>
    1 = TMENU
    1 {
        NO = 1
        NO.linkWrap = <h3>|</h3>
    }
}



lib.rundUm1813 = COA
lib.rundUm1813.10 = HMENU
lib.rundUm1813.10{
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
lib.rundUm1813Link = TEXT
#lib.rundUm1813Link.value= alle Themen
lib.rundUm1813Link.typolink {
# parameter verlinkt auf seite mit verweis, zwecks mehrsprachigkeit
    parameter = 232
    ATagParams = class="button-link"
        #wrap = <button type="button"> | </button>
}