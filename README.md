# Exam: the gala box office

A small web app in Node.js: a box office that sells tickets to one concert. In this exam you build its CI: tests that
catch a bug in version 2, a run on GitHub on every push, the fix, and three broken versions.

The exam runs in the REINS Edu chat. Its first message is the formula sheet (also here: `SHEET.md`) and your
personal values; then come the steps. Every command runs in the terminal, from this folder
(`cd "$CODESPACE_VSCODE_FOLDER"` brings you back here).

| Folder or file | What it is |
|---|---|
| `v1/`, `v2/` | The box office, versions 1.0.0 and 2.0.0. Version 2 has a bug that your tests will find |
| `Dockerfile` | Ready: the app's image, given |
| `v2/test/` | The tests, written: you fill one number in place of each `___` (step S1) |
| `ci.sh`, `ci/smoke.sh`, `.github/workflows/ci.yaml` | Yours to complete (steps S1 and S2) |
| `ci/breaks/` | Three broken versions of v2, as patches, for your CI to stop (step S4) |
| `exam` | A probe command that sends buyers to the app (not needed in this exam) |
| `SHEET.md` | The formula sheet of this exam: every command it needs, with its arguments, and the structure of every file you write |
