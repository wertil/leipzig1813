lib.footerRightTitle= HMENU
lib.footerRightTitle{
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


lib.footerRightImage= HMENU
lib.footerRightImage{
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





lib.footerRightContent = TEXT
lib.footerRightContent  {
    value =

}