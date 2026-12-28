# DeTLeng AI — public portfolio preview v0.6.10
Release checkpoint: 2026-12-28. Static public preview; real AI service is local-only and not enabled here.

## Publish
1. Preserve and privately back up the working local project, including local D1 and credentials. Do not copy this ZIP over that project.
2. Extract into a separate temporary folder. Review the ten files shown by the archive. Target: https://github.com/Navid-Ishaq/ai-detleng, main / root, intended domain ai.detleng.com. Verify the existing CNAME before replacing it; this package uses the recorded domain.
3. In a separate clean checkout, copy only the delivered public files, preserving directories. Inspect existing tracked files and history for private material before pushing; this package does not sanitize a previous commit. Review changes and commit the explicitly named files. Do not use git add . in the private project. Preserve unrelated files pending review.
4. Check GitHub Pages deployment, HTTPS, portal, demo, and disabled sign-in. No real API request is needed. A static preview is not a production client launch.

Public files contain no account implementation, database exports, live provider secrets or local state. The demo uses fictional accounts and simulated responses/prices. Mistral is shown only as a provider family in the demo; the local live pilot has it paused.

## Production follow-up (not included)
Use a separate private backend workflow; isolate staging and production databases; configure runtime secrets; review auth, permissions, session security, billing limits, recovery, monitoring, and rollback; test before enabling registered clients. Do not expose local lab endpoints. Add the project completion/template page after launch, as a separate task.
