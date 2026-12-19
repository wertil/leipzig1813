lib.footerLeftTitle= HMENU
lib.footerLeftTitle{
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


lib.footerLeftImage= HMENU
lib.footerLeftImage{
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

lib.footerLeftLinks = HMENU
lib.footerLeftLinks {
    special = directory
    special.value = 1
        # Home ausblenden
    excludeUidList = 76,78,151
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