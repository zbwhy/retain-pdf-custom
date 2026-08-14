# RetainPDF Custom Fork

- `origin`: `https://github.com/zbwhy/retain-pdf-custom.git`
- `upstream`: `https://github.com/chocolatedesue/retain-pdf.git`
- The only maintained product difference is the visible `Custom OpenAI-compatible API` translation-provider configuration. DeepSeek remains the default.

## Sync

```powershell
git fetch upstream
git switch main
git merge --no-edit upstream/main
```

Keep conflicts limited to the Provider configuration path: `desktop/main.js`, `frontend/src/js/provider-config.js`, `frontend/src/js/config.js`, `frontend/src/js/components/dialogs/{browser-credentials-dialog,desktop-setup-dialog}.js`, `frontend/src/js/features/{app-actions,credentials/browser,workflow/controller}.js`, and `frontend/src/js/main.js`. Do not copy or modify upstream translation, OCR, rendering, or task-management logic.

## Before a release

Run the relevant frontend checks, Python provider tests, Rust tests, and `npm --prefix desktop run dist:win32-installer`. Keep `appId`, `productName`, and the Electron `userData` path unchanged.

Before every push, review `git status --short` and `git diff --cached --name-only`. This public Fork must never include API keys, tokens, `.env` files, or local Agent/Codex workflow files.
