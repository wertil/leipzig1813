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
    # TYPO3 12: GMENU was removed. Same result with a TMENU that links the page's first "media" image (FAL).
    1 = TMENU
    1 {
        NO = 1
        NO {
            ATagParams = target="_blank"
            stdWrap.cObject = FILES
            stdWrap.cObject {
                references {
                    table = pages
                    uid.data = field:uid
                    fieldName = media
                }
                maxItems = 1
                renderObj = IMAGE
                renderObj {
                    file.import.data = file:current:uid
                    file.treatIdAsReference = 1
                    file.width = 280c
                    file.height = 190c
                    altText.data = field:title
                }
            }
        }
    }
}





lib.footerRightContent = TEXT
lib.footerRightContent  {
    value =

}