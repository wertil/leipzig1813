lib.navigationBottom= HMENU
lib.navigationBottom{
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