
lib.contentNavigation = COA
lib.contentNavigation.10 = HMENU
lib.contentNavigation.10{

    entryLevel = 1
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