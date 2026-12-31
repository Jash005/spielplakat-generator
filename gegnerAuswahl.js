$(document).ready(function() {

    // DEFAULT AJAX-Abfrage an den Server, um alle Vereine anzuzeigen
    $.when(
      $.ajax({
        url: "liga/h_verbandsliga_1.php",
        type: "GET"
      }),
      $.ajax({
        url: "liga/j_landesliga_1.php",
        type: "GET"
      })
        // REVIEW: hier belibig ergänzen (ajax-Abfrage). Jede Liga-Datei muss hier aufgeführt werden
    ).done(function(response1, response2, response3) {
      // Inhalte #gegnerInhalt-Div zusammenführen und anzeigen
      const allResponses = response1[0] + response2[0];
      $("#gegnerInhalt").html(allResponses);
    }).fail(function(xhr, status, error) {
      console.log("Fehler beim Abrufen des Inhalts von PHP-Dateien:", error);
    });
  
    $("#selectOption").change(function() {
      const selectedOption = $(this).val();
  
      switch (selectedOption) {
        case "alle":
          // AJAX-Anfragen an den Server senden, um Inhalte abzurufen
          $.when(
            $.ajax({
              url: "liga/h_verbandsliga_1.php",
              type: "GET"
            }),
            $.ajax({
              url: "liga/j_landesliga_1.php",
              type: "GET"
            })
              // REVIEW: hier belibig ergänzen (ajax-Abfrage). Jede Liga-Datei muss hier aufgeführt werden
          ).done(function(response1, response2, response3) {
            // Inhalte #gegnerInhalt-Div zusammenführen und anzeigen
            const allResponses = response1[0] + response2[0] + response3[0];
            $("#gegnerInhalt").html(allResponses);
          }).fail(function(xhr, status, error) {
            console.log("Fehler beim Abrufen des Inhalts von PHP-Dateien:", error);
          });
          break;
  

        case "bb-vl1":
          // AJAX-Anfrage an den Server senden, um Inhalte zu erhalten
          $.ajax({
            url: "liga/h_verbandsliga_1.php", // Server-Skript, das die zusätzlichen Felder zurückgibt
            type: "POST",
            data: {
              option: selectedOption
            },
            success: function(response) {
              $("#gegnerInhalt").html(response); // in das #gegnerInhalt-Div einfügen
            },
            error: function(xhr, status, error) {
              console.log("Fehler beim Abrufen der zusätzlichen Felder:", error);
            }
          })
          break;
  
        case "bb-j-ll1":
          // AJAX-Anfrage an den Server senden, um Inhalte zu erhalte
          $.ajax({
            url: "liga/j_landesliga_1.php", // Server-Skript, das die zusätzlichen Felder zurückgibt
            type: "POST",
            data: {
              option: selectedOption
            },
            success: function(response) {
              $("#gegnerInhalt").html(response); // in das #gegnerInhalt-Div einfügen
            },
            error: function(xhr, status, error) {
              console.log("Fehler beim Abrufen der zusätzlichen Felder:", error);
            }
          });
          break;

        // REVIEW: hier belibig ergänzen (Case-Block). Jede Liga-Datei muss hier aufgeführt werden
  
        default:
          // Wenn keine Option ausgewählt ist -> i.d.R. nicht möglich
          $("#gegnerInhalt").html("");
  
      }
  
    });
  });
  
