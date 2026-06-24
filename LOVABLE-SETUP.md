# Lovable setup — BDR Connect Commercial

## Step 1 — GitHub (one time)

1. Create an **empty** repo: [github.com/new?name=bdr-connect-commercial](https://github.com/new?name=bdr-connect-commercial&description=BDR+Connect+Portal+commercial+fleet+dashboard)
   - **Do not** add README, .gitignore, or license.
2. In PowerShell:

```powershell
cd "c:\Users\Daniel Bos\OneDrive - McKinsey & Company\Documents\22. Cursor\Connected Services\commercial-portal"
.\push-to-github.ps1
```

Repo URL: `https://github.com/danielrbos/bdr-connect-commercial`

## Step 2 — Lovable project

Lovable cannot import an existing GitHub repo directly. Use this workaround (same as other McKinsey demos):

### A. Start from Lovable (recommended)

1. Go to [lovable.dev](https://lovable.dev) → **New project** → pick any React/Vite starter.
2. **Settings → Git → Connect GitHub** → authorize **Lovable** on `danielrbos`.
3. **Connect project** → Lovable creates a repo (e.g. `danielrbos/lovable-xyz`).
4. Clone that Lovable repo locally, **replace all files** with this `commercial-portal` folder (keep `.git`), then:

```powershell
git add .
git commit -m "Replace with BDR Connect Portal commercial dashboard"
git push origin main
```

5. Lovable syncs from GitHub; open the project preview.

### B. Build with URL (quick seed)

Open this link to seed a matching project in Lovable, then connect GitHub and replace with this repo as in step A.4:

https://lovable.dev/?autosubmit=true#prompt=Create%20a%20dark%20navy%20BDR%20Connect%20Portal%20commercial%20fleet%20dashboard%20(INSTALLERHUB%20style)%20with%20React%2C%20Vite%2C%20Tailwind.%20Top%20bar%20CONNECT%20PORTAL%2C%204-step%20stepper%20(Overview%2FSites%2FMonitoring%2FOperations)%2C%20stat%20pills%2C%20action%20cards%2C%20portfolio%20map%2C%20alarms%20grid%2C%20AI%20assistant%20widget.%20Routes%20under%20%2Fcommercial.

## Step 3 — Share preview

After Lovable sync: use **Share → Publish** in Lovable for the live URL (hosted on Lovable, not GitHub Pages).

## What is already in this repo

- INSTALLERHUB-style dark UI (`#0b111b`, blue accent)
- Fleet data (Benelux sites, assets, alarms)
- Pages: Dashboard, Sites, Site detail, Alarms, Diagnostics
- `lovable-tagger` + port 8080 for Lovable dev
