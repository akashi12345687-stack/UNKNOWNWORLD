# UW-NOVEL-RELEASE-GATE-20261222
Date: 2026-12-22 JST
Base: 433a0c91d81247bd27dc232d9a35e5b5b6b59e56
Status: handoff pending; integration pending; release blocked.
Entry: www/novel-stage.html
Dependencies: novel-stage.css, novel-effects.css, novel-cast.css, novel-journal.css, novel-music.js, novel-cast.js, novel-stage-runtime.js, novel-prototype.js (all fetched successfully); backdrop assets/images/184830de300f5745.webp not verified.
QA: previous graph audit 66 reachable scenes, 32 paths. Preview push run 50801541933 success; novel head push runs empty at inspection. PR status not refreshed.
## Integration procedure
1. Use a dedicated branch from the current novel PR head; compare this base before applying changes. Keep RPG entry and saves intact.
2. Run syntax checks on all four JS files; serve www locally and open novel-stage.html. Capture actual screenshots in landscape and portrait.
3. Test all choices, typing completion, auto stop, diary and people unlocks, save/load at choice and terminal scenes, invalid save handling, offline restart and music toggle.
4. Preserve uw.novel.prototype.v1. Test with synthetic saves only; back up user data before migration. Do not delete old saves.
5. Build debug APK via existing android.yml after tests. Compare package ID and signing certificate with installed APK before upgrade. Test update on disposable device/emulator first. Never publish keys or user saves.
6. Require actual novel CI results, screenshots, APK artifact and device verification before release. No merge, Pages publication or signing changes without approval.
## Known gaps
Dedicated cast art absent; original reference not inspected in this run. Diary subtitle and progress aria label still say prologue; update to chapter-neutral labels. No browser, audio, Android or Pages test performed. No direct Codex invocation verified.
