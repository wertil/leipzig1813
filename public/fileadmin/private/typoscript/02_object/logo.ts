obj.logo = IMAGE
obj.logo {
    file=fileadmin/private/images/header_logo.png
    stdWrap.replacement {
        10 {
            search = # width="[0-9]*?"#i
            replace =
                useRegExp = 1
        }
        20 {
            search = # height="[0-9]*?"#i
            replace =
                useRegExp = 1
        }
    }
}

