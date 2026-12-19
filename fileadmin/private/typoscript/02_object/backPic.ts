// old script:
lib.backPic = COA
lib.backPic {
    10 = TEXT
    10.data = levelmedia:-1,slide
    10.split {
        token = ,
            cObjNum = 1
        1 {
            10 = IMG_RESOURCE
            10.file {
            import.current = 1
            import = uploads/media/
            import.listNum = 0
                // beispiel breite höhe
            #maxW = 644
             #maxH = 415
            }
            10.stdWrap.wrap = <img src="|" />
        }
    }
}
// https://wiki.typo3.org/TypoScript_Header_Image
lib.headerImageText = COA
lib.headerImageText {
    10 = IMG_RESOURCE
    10.file.import {
        cObject = TEXT
        cObject.value = dummy.gif
        cObject.override {
            required = 1
            data = levelmedia: -1, slide
            wrap = uploads/media/|
            listNum = 0
        }
    }
}
lib.headerImageText.wrap = <br>Text<br><img src=" | ">