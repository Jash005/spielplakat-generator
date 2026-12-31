var externeSchriftart = new FontFace("myFont", "url('font/namederdatei.woff')");
window.onload = function() {
    externeSchriftart.load().then(function(loadedFont) { 
    document.fonts.add(loadedFont);

    // Variabeln
    var schriftart = "myFont";
    var srcHeim = "template/Spielplakat_Heim.png";
    var srcAusw = "template/Spielplakat_Auswaerts.png";
    var textAusrichtung = "center";
    var textGrundlinie = "middle";
    var farbeWeiss = "rgb(255, 255, 255)";
    var farbeBlau = "rgb(38, 31, 126)";
    var farbeRot = "rgb(254, 0, 0)";
    // php-Variabeln aus dem Formular sind in spielplakatAuswertungScript.php deklariert

    var datumDateiname = datum;
    var dateiname = "Spielplakat_" + datumDateiname + "_" + ort + "_" + gegner + ".png";

    var canvas = document.getElementById("spielplakatCanvas");
    var ctx = canvas.getContext("2d");

    // Definition ligaText und teamText für Ausgabe auf Plakat
    // ## Ligen ##
    switch (liga) {
        case "BBJ_LL":
            var ligaText = "Landesliga";
            var teamText = "Jugend";
            break;

        case "BB_VL":
            var ligaText = "Verbandsliga";
            var teamText = "1.Mannschaft";
            break;

        case "PK":
            var ligaText = "Pokalspiel";
            var teamText = "1.Mannschaft";
            break;
    }

    // Daten aus JSON lesen
    let adresseStrasse;
    let adresseStadt;
    let bildSrc;

    fetch("../gegnerInformationen.json")
        .then((response) => response.json())
        .then((data) => {
            const myData = data.find((item) => item.abk === gegner);
            adresseStrasse = myData.strasse;
            adresseStadt = myData.ort;
            bildSrc = myData.src;
            console.log(
                "Eingaben:   " + adresseStrasse + "   " + adresseStadt + "   " + bildSrc
        );
        weiterGehts();
    })
    .catch((error) => console.log(error));



    function weiterGehts() {
/* ====================================
    H E I M
==================================== */
        if (ort === "heim") {
        // Spielplakat einfügen
            var img = new Image();
            img.src = srcHeim;

            img.onload = function () {
                ctx.drawImage(img, 0, 0);


                //REVIEW - Variabeln zur Positionierung auf Spielplakat Heim
                var xMitte = canvas.width / 2;
                var xDatum = 800;
                var yDatum = 480;
                var xUhr = 800;
                var yUhr = 600;
                var xGegner = 85;
                var yGegner = 490;
                var xLiga = 780;
                var yLiga = 735;
                var xTeam = 760;
                var yTeam = 830;

            /* ====================================
                        Datum, Uhrzeit, Gegner  Text
            ==================================== */

                // Text Formatierung
                ctx.fillStyle = farbeWeiss;
                ctx.font = 'bold 100px "' + schriftart + '"'; // Schriftgröße 
                ctx.textAlign = textAusrichtung;
                ctx.textBaseline = textGrundlinie;
                // ctx.strokeStyle = farbeBlau;
                ctx.lineWidth = 10;

                /* ----------- DATUM -----------*/
                // ctx.strokeText(datum, xDatum, yDatum);
                ctx.fillText(datum, xDatum, yDatum);
                
                /* ----------- UHRZEIT -----------*/
                // ctx.strokeText(uhr, xUhr, yUhr);
                ctx.fillText(uhr, xUhr, yUhr);
                
                /* ----------- GEGENER -----------*/
                var imgGegner = new Image();
                imgGegner.src = bildSrc;
                imgGegner.onload = function () {
                ctx.drawImage(imgGegner, xGegner, yGegner);
                };

            /* ====================================
                        Liga Text
            ==================================== */
                var ctxRot = canvas.getContext("2d");
                ctxRot.fillStyle = farbeBlau;
                ctxRot.font = 'bold 50px "' + schriftart + '"'; // Schriftgröße 
                ctxRot.textAlign = textAusrichtung;
                ctxRot.textBaseline = textGrundlinie;

                /* ----------- LIGA -----------*/
                ctxRot.fillText(ligaText, xLiga, yLiga);

            /* ====================================
                        Mannschafts Text
            ==================================== */
                var ctxGelb = canvas.getContext("2d");
                ctxGelb.fillStyle = farbeBlau;
                ctxGelb.font = 'bold 70px "' + schriftart + '"'; // Schriftgröße 
                ctxGelb.textAlign = textAusrichtung;
                ctxGelb.textBaseline = textGrundlinie;

                /* ----------- TEAM -----------*/
                ctxGelb.fillText(teamText, xTeam, yTeam);
            }; // ENDE onload
        } else {
/* ====================================
    A U S W Ä R T S
==================================== */
            // Spielplakat einfügen
            var img = new Image();
            img.src = srcAusw;

            img.onload = function () {
                ctx.drawImage(img, 0, 0);
                
                //REVIEW - Variabeln zur Positionierung auf Spielplakat Auswärts
                var xMitte = canvas.width / 2;
                var xDatum = 300;
                var yDatum = 405;
                var xUhr = 300;
                var yUhr = 550;
                var xGegner = 720;
                var yGegner = 445;
                var xLiga = 222;
                var yLiga = 220;
                var xTeam = 190;
                var yTeam = 108;
                var xAdresseStrasse = 290;
                var yAdresseStrasse = 995;
                var xAdresseStadt = 290;
                var yAdresseStadt = 1050;

            /* ====================================
                        Datum, Uhrzeit, Gegner  Text
            ==================================== */
                // Text Formatierung
                ctx.fillStyle = farbeWeiss;
                ctx.font = 'bold 80px "' + schriftart + '"'; // Schriftgröße 
                ctx.textAlign = textAusrichtung;
                ctx.textBaseline = textGrundlinie;
                // ctx.strokeStyle = farbeBlau;
                ctx.lineWidth = 10;

                /* ----------- DATUM -----------*/
                // ctx.strokeText(datum, xMitte, yDatum);
                ctx.fillText(datum, xDatum, yDatum);
                
                /* ----------- UHRZEIT -----------*/
                // ctx.strokeText(uhr, xMitte, yUhr);
                ctx.fillText(uhr, xUhr, yUhr);
                
                /* ----------- GEGENER -----------*/
                var imgGegner = new Image();
                imgGegner.src = bildSrc;
                imgGegner.onload = function () {
                ctx.drawImage(imgGegner, xGegner, yGegner);
                };

            /* ====================================
                    Liga Text
            ==================================== */
                var ctxRot = canvas.getContext("2d");
                ctxRot.fillStyle = farbeRot;
                ctxRot.font = 'bold 78px "' + schriftart + '"'; // Schriftgröße 
                ctxRot.textAlign = textAusrichtung;
                ctxRot.textBaseline = textGrundlinie;

                /* ----------- LIGA -----------*/
                ctxRot.fillText(ligaText, xMitte, yLiga);

            /* ====================================
                        Mannschafts Text
            ==================================== */
                var ctxGelb = canvas.getContext("2d");
                ctxGelb.fillStyle = farbeRot;
                ctxGelb.font = 'bold 118px "' + schriftart + '"'; // Schriftgröße 
                ctxGelb.textAlign = textAusrichtung;
                ctxGelb.textBaseline = textGrundlinie;

                /* ----------- TEAM -----------*/
                ctxGelb.fillText(teamText, xMitte, yTeam);

            /* ====================================
                        Adressen Text
            ==================================== */
                var ctxWeiss = canvas.getContext("2d");
                ctxWeiss.fillStyle = farbeBlau;
                ctxWeiss.font = '50px "' + schriftart + '"'; // Schriftgröße 
                ctxWeiss.textAlign = textAusrichtung;
                ctxWeiss.textBaseline = textGrundlinie;

                /* ----------- ADRESSE -----------*/
                ctxWeiss.fillText(adresseStrasse, xAdresseStrasse, yAdresseStrasse);
                ctxWeiss.fillText(adresseStadt, xAdresseStadt, yAdresseStadt);
            
            }; // ENDE onload
        } // ENDE If-else Abfrage
    }




  /* ----------- Download Schaltfläche erstellen -----------*/
    var downloadBtn = document.getElementById("downloadBtn");
    downloadBtn.addEventListener("click", function () {

        var canvas = document.getElementById('spielplakatCanvas');

        /* Canvas Bild auf 1080x1080 px skalieren */
        var scaledCanvas = document.createElement('canvas');
        scaledCanvas.width = 1080;
        var ctx = scaledCanvas.getContext('2d');
        scaledCanvas.height = 1080;
        ctx.drawImage(canvas, 0, 0, 1080, 1080);


        // Link zum Herunterladen des Bilds erstellen
        var link = document.createElement("a");
        link.download = dateiname;
        link.href = canvas.toDataURL("image/png");

        // Link automatisch anklicken, um Download auszulösen
        link.click();
    });
}); // ENDE font loaded
}; // ENDE window.onload


