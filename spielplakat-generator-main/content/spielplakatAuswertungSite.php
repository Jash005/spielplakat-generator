<!DOCTYPE html>
<html lang="de" dir="ltr">
    <head>
        <meta charset="utf-8">
        <meta name="description" content="#">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="../../styleGesamt.css">
        <script>
            // Formularauswertung
            var datum = "<?php echo $_GET['datum']; ?>";
            var uhr = "<?php echo $_GET['beginn']; ?> Uhr";
            var ort = "<?php echo $_GET['ort']; ?>";
            var liga = "<?php echo $_GET['liga']; ?>";
            var gegner = "<?php echo $_GET['gegner']; ?>";
        </script>
        <script src="script/spielplakatAuswertungScript.js"></script>

        <title>Spielplakat Generator</title>
    </head>
    <body id="auswertungSite">
        <nav id="ersteZeile">
            <span class="navElement"> Spielplakategenerator </span>
            <span class="navElement"> buymeacoffee | <a href='../../help.html'> &quest; </a></span>
        </nav>

        <h1>Spielplakate Generator</h1>

        <div class="startseiteBtn"><a href="../index.php"> &#60;&#60; Zurück</a></div>
        
        <canvas id="spielplakatCanvas" width="1080" height="1080"></canvas> <!-- Hier kann die Auflösung angepasst werden (1080px x 1080px eigent sich gut für einen Instagram-Beitrag) -->
        
        <button id="downloadBtn">Bild herunterladen</button>


        <div id="letzteZeile">Diese Website ist ein GitHub-Projekt (für das gesamte Projekt und das Repository wird keinerlei Haftung übernommen)</div>
        <!-- Skript SpielplakatAuswertung.js wird parrallel ausgeführt -->
    </body>
</html>
