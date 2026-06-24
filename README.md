# BDR Connect Portal — Commercial Fleet Dashboard

Lovable-ready React app for the BDR Thermea **Connect Portal** commercial fleet use case (INSTALLERHUB-style dark UI).

## Stack

- React 18 + Vite + TypeScript + Tailwind
- `lovable-tagger` for Lovable dev sync
- Dev server: port **8080**

## Local dev

```bash
npm install
npm run dev
```

## GitHub

Repository: [danielrbos/bdr-connect-commercial](https://github.com/danielrbos/bdr-connect-commercial)

```powershell
.\push-to-github.ps1
```

## Lovable

1. Open [Lovable](https://lovable.dev) and create a **new blank project** (any starter).
2. **Project → Settings → Git → Connect GitHub** and authorize the Lovable GitHub app.
3. Connect the project — Lovable creates a new repo. **Clone that repo locally**, then replace its contents with this codebase (keep `.git`), commit, and push.
4. Lovable will sync from GitHub; you can then edit in Lovable or push from Cursor.

Alternatively, after this repo exists on GitHub, use Lovable chat to iterate on the connected project once sync is established.

## Routes

| Path | Screen |
|------|--------|
| `/commercial` | Portfolio overview (map, alarms, action cards) |
| `/commercial/sites` | Site list |
| `/commercial/sites/:id` | Site detail + layout |
| `/commercial/alarms` | Monitoring |
| `/commercial/diagnostics` | Operations |
