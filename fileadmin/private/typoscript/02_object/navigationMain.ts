lib.topNavi = HMENU
lib.topNavi {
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
