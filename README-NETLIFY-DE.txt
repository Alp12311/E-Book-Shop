VORTEX E-BOOK-SHOP – NETLIFY VERSION

WAS DIESE VERSION MACHT
- Die Website ist für Netlify vorbereitet.
- Der Shop zeigt ein E-Book für 19 EUR als Basispreis.
- EUR, USD und GBP können ausgewählt werden.
- Der Preis wird serverseitig berechnet.
- Stripe Checkout wird über eine Netlify Function gestartet.
- Der geheime Stripe-Schlüssel bleibt in Netlify und steht nicht im Browsercode.

SO VERÖFFENTLICHST DU DIE WEBSITE (EMPFOHLEN: GITHUB + NETLIFY)
1. ZIP auf deinem PC entpacken.
2. Öffne https://github.com/ und erstelle ein kostenloses Konto, falls du noch keines hast.
3. Erstelle ein neues Repository (Projekt) und lade ALLE entpackten Dateien und den Ordner "netlify" hoch. Wichtig: netlify.toml und netlify/functions müssen mit hochgeladen werden.
4. Öffne https://app.netlify.com/ und melde dich an.
5. Wähle "Add new project" -> "Import an existing project" -> GitHub.
6. Wähle dein eben erstelltes Repository und starte das Deployment. Netlify erkennt netlify.toml und veröffentlicht die Website samt Functions.

STRIPE IN NETLIFY EINTRAGEN
1. Öffne in Netlify deine Website.
2. Gehe zu Site configuration / Environment variables (je nach Netlify-Oberfläche auch Project configuration -> Environment variables).
3. Lege STRIPE_SECRET_KEY an und trage dort deinen NEUEN Stripe-Geheimschlüssel ein.
4. Lege EUR_TO_USD mit Wert 1.08 an.
5. Lege EUR_TO_GBP mit Wert 0.84 an.
6. Speichern und anschließend eine neue Bereitstellung auslösen (Redeploy).
7. Zuerst mit einem Stripe-TEST-Schlüssel (sk_test_...) und Testkartendaten testen. Erst danach über Livebetrieb nachdenken.

WICHTIGE GRENZEN – BITTE VOR LIVEBETRIEB BEACHTEN
- Die Umrechnungskurse 1.08 und 0.84 sind nur Beispielwerte und werden NICHT automatisch aktuell gehalten. Vor Livebetrieb durch zuverlässige Kurse ersetzen.
- Das Paket enthält noch keine PDF-Datei des E-Books.
- Die automatische E-Book-Zustellung nach bestätigter Zahlung ist noch NICHT eingerichtet. Dafür müssen die tatsächliche E-Book-Datei und ein sicherer Versand-/Downloadablauf (inklusive verifiziertem Stripe-Webhook) ergänzt und getestet werden.
- Die Danke-Seite weist ausdrücklich darauf hin; sie behauptet nicht, dass bereits ein Download versendet wurde.
- Der geheime Stripe-Schlüssel niemals in HTML, JavaScript oder in die ZIP-Datei schreiben.
- Ein zuvor im Chat geteilter Live-Schlüssel muss im Stripe-Dashboard widerrufen und ersetzt werden.

PREIS
19,00 EUR als Basispreis. USD/GBP werden anhand der oben genannten konfigurierten Beispielkurse berechnet.
