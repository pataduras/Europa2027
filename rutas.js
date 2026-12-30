/* RUTAS A PIE calculadas con OpenStreetMap. TRAMOS: [minutos, metros]. TRAZOS: recorrido codificado. */
const TRAMOS={"plaza>patrick": [10, 784], "patrick>rock": [3, 206], "rock>bryant": [15, 1089], "bryant>nypl": [7, 492], "nypl>gct": [7, 520], "gct>summit": [2, 174], "summit>tsq": [15, 1124], "tsq>row": [6, 480], "whitehall>bull": [6, 486], "bull>wallst": [6, 415], "wallst>trinity": [5, 341], "trinity>brookfield": [11, 828], "brookfield>memorial": [7, 513], "memorial>oculus": [4, 263], "strawberry>bow": [7, 532], "bow>bethesda": [3, 240], "bethesda>mall": [6, 485], "mall>gapstow": [6, 459], "gapstow>halal": [12, 900], "halal>moma": [2, 144], "moma>tram": [21, 1549], "cityhall>dumbo": [29, 2183], "dumbo>timeout": [3, 227], "timeout>carousel": [2, 145], "carousel>promenade": [13, 963], "promenade>ferry": [11, 790], "esb>ktown": [4, 266], "e34>esb": [20, 1511], "vessel>highline": [12, 877], "highline>chelsea": [10, 726], "chelsea>starbucks": [3, 218], "starbucks>littleisland": [7, 537], "littleisland>friends": [20, 1481], "friends>washsq": [11, 850], "washsq>comedy": [5, 358], "soho>littleitaly": [9, 683], "littleitaly>chinatown": [9, 646], "flatiron>unionsq": [8, 632], "unionsq>strand": [5, 345], "cena50>radio": [4, 325], "amnh>shake": [7, 517], "shake>levain": [7, 492], "levain>belvedere": [17, 1287], "belvedere>met": [11, 852], "macys>rooftop": [11, 855], "hotel>lirr": [7, 543]};
const TRAZOS={
"plaza>patrick>rock>bryant>nypl>gct>summit>tsq>row": "mxxwFd|nbMh@aAdb@hXVw@eCzHrA`A`Aj@vAoEzZhSeB~G|AfAOd@l@`@oAvD]w@\\v@nAwDm@a@Ne@}AgAdBwGhBnAw@[v@ZiBwARu@c@YlEeNwAwAr@yBs@xBhBnB]dAmAnBeQnj@cLiDoEyB`An@wFtQTPuBvG",
"whitehall>bull>wallst>trinity>brookfield>memorial>oculus": "cnlwF~tvbMuCGq@_@qM~AaEAmFgEjBeGeEuBpAn@k@a@g@b@wBtEWQ[f@m@BIj@f@EsCIsAbDy@WeBfD_CzBmCzIiEKWx@_C{AFSGR~BzAVy@r@Rf@oBrAXfBiGgB[EkA\\eAL_@w@g@D}CeAa@nAqE",
"strawberry>bow>bethesda>mall>gapstow>halal>moma>tram": "__{wFthobMp@uBbCaAtA}DY}@{Aw@aATi@{FIUw@h@~B_CzBFjBoAI\\jSzF_@lBfAVz@NdAYz@|@jA_@nAl@bHL|@Z^nAHbBeAr@a@rDj@rAjIp@hV`PC\\xBiGnGiTyF{DNe@cBiAjBeGUO^oAeBkAlBeGmCgBPg@{B}AlHmUcBoA",
"cityhall>dumbo>timeout>carousel>promenade>ferry": "iunwFt_ubMh@r@TQxhAg|AcPu@KlOAhAyDG?Y?XdA@IdCXbAxC|CZ]fMxEnDfBG`A`@ZzK|DiKsDs@e@Pa@Oc@qR}HwA`D",
"esb>ktown": "esuwFpjqbMz@oCrChB{ArE",
"e34>esb": "}xtwFxmnbMOj@h@`@cMx`@tBhByHnV`@`@sGfSfBjAoA~D",
"vessel>highline>chelsea>starbucks>littleisland>friends>washsq>comedy": "gvvwFvptbMJwBvDrCfEiAvVxO`@sAlAt@zDfCRo@hUdOpBmGfBuFtCxAqHj\\hBd@p@\\rAeEg@GL}BbHaTrj@lDOcB`D}AeFoPrO_`@sAdEFpDrElF",
"soho>littleitaly>chinatown": "}}pwFvtsbMjDkKdX`IBORFJEhBp@zBhAn@iC~EdCFShIjEj@yD",
"flatiron>unionsq>strand": "_gtwF|brbMn@`@\\gAvCRdPnCvFnDL[~APt@GPI\\aAd@NNe@xG`AJY",
"cena50>radio": "erwwFv|obM[~@cBeAEPOICJWSuC|Ic@Y",
"amnh>shake>levain>belvedere>met": "q`|wFjynbMc@]Bk@zHdFyE~NAf@IGLh@rJlGiE`NhEaNeFgDNo@{B}AxEgOPu@KGbBaCs@Ym@s@a@kBu@_AOy@g@y@Zi@`@}AVGHa@@_Ac@o@r@qARLLODMb@TBKMw@x@qEjAsEd@]p@?|@gCz@k@H_CzAqCNaAmLuH",
"macys>rooftop": "_dvwFvzqbMj@gBdDZ\\eAt@^f]rDnA{DNH"
};
