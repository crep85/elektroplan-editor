# Elektroplan Editor (Firmen-Version)

Web-App zum Bearbeiten von Elektro-Installationsplänen auf Tablet, Handy und PC.
Projekte werden im gemeinsamen OneDrive-Ordner der Firma gespeichert (Microsoft Graph, Anmeldung mit Firmenkonto).

- `config.js`: Anwendungs-ID und Mandanten-ID aus der App-Registrierung in Microsoft Entra ID
- `index.html`: die App
- `sw.js`, `manifest.webmanifest`, `icons/`: Installation als App und Offline-Start
- `vendor/`: MSAL, jsPDF, JSZip, pdf.js (lokal, damit die App offline startet)

In diesem Repository liegt nur Programmcode, keine Projekte oder Kundendaten.
