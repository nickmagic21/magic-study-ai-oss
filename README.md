# Magic Study AI — offline transcript review

This standalone edition implements the transcript review workflow from Magic Study AI.
It accepts text you already have. There is no media decoding, speech recognition,
model inference, account, database or synchronization.

## Start

Download and extract the source archive into a clean folder. Keep the four app
files together. Open index.html directly in a modern desktop browser with
JavaScript enabled. No installation, server or environment settings are needed.
If local scripts are blocked, check browser policy before proceeding.

Try these synthetic lines:

    [00:10] A triangle has three sides.
    [00:25] A square has four equal sides.

Start a session, correct a passage, add a note and type a question.
Search by time or text. Switch to practice, recall the answer, reveal the
passage and mark it reviewed. Editing a card resets its review status.
Export writes all current passages and notes as plain text, including hidden
search results. Original wording is available in the editor until replacement
or reload. Export is for reading and does not restore a session.

Use up to 200,000 UTF-16 units, 1,000 nonblank lines and 4,000 units per
trimmed line. Notes and questions each allow 500 units per passage.
For responsive editing, split long transcripts into smaller sessions.

## Privacy and design

study.js parses lines, searches and formats text. app.js manages the DOM
and in-memory state. index.html sets the content policy and loads style.css.
No package install or build step is required. The app makes no API requests.
Browser extensions, clipboard history, form recovery, synchronized folders
and downloaded files can retain data. Use a trusted browser and avoid sensitive
input. Treat exported content as untrusted text.

Developers can run node test.js with Node.js 24 from the project directory.
See CONTRIBUTING.md and SECURITY.md before sharing examples.
