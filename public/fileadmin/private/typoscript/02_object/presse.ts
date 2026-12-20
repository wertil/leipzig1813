lib.presseTitel = HMENU
lib.presseTitel {
    special = list
    special.value = 185
        #wrap = <h3>|</h3>
    1 = TMENU
    1 {
        NO = 1
        NO.linkWrap = <h3>|</h3>
    }
}


lib.presse = COA
lib.presse.10 = HMENU
lib.presse.10{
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
lib.presseLink = TEXT
#presseLink.value= 231
lib.presseLink.typolink {
    parameter = 231
    ATagParams = class="button-link"
#        wrap = <button type="button"> | </button>
}