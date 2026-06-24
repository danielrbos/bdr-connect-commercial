# Lovable setup — BDR Connect Commercial

Source code: [github.com/danielrbos/bdr-connect-commercial](https://github.com/danielrbos/bdr-connect-commercial)

Lovable cannot import an existing GitHub repo directly. Use this 3-step flow:

## 1. Create the Lovable project

Open [this Build-with-URL link](https://lovable.dev/?autosubmit=true#prompt=Create%20project%20named%20BDR%20Connect%20Commercial.%20Dark%20navy%20INSTALLERHUB-style%20commercial%20fleet%20dashboard.%20React%20Vite%20TypeScript%20Tailwind.%20Routes%20under%20%2Fcommercial.) and sign in if prompted.

## 2. Connect GitHub (in Lovable)

In the project editor: **GitHub icon (top right)** → **Connect project** → choose `danielrbos` → **Transfer anyway**.

Lovable creates a new repo (e.g. `danielrbos/some-name`). Copy that repo URL.

## 3. Sync this codebase into Lovable

```powershell
cd "c:\Users\Daniel Bos\OneDrive - McKinsey & Company\Documents\22. Cursor\Connected Services\commercial-portal"
.\sync-to-lovable.ps1 -LovableRepoUrl "https://github.com/danielrbos/YOUR-LOVABLE-REPO.git"
```

Refresh the Lovable editor — your full dashboard appears. No publish required.

## Optional: Lovable MCP in Cursor

`.cursor/mcp.json` is configured. Reload Cursor → authenticate Lovable MCP → ask the agent to create or manage the project from chat.
