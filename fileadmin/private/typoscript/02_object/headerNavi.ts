lib.headerNavi = HMENU
lib.headerNavi {
    20.special = list
    20.special.value = 76,77,271,78,151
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