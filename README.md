# IPS Group (IPS-EGY) — Website

Website project for **Innovation Platform Solutions (IPS-EGY)**, part of IPS Group, served with GitHub Pages.

- **Live site:** https://ips-egy.com
- **Custom domain:** set by the `CNAME` file (`ips-egy.com`)
- **Branch:** `main`

## Related projects

| Project | Repository | Live site |
|---|---|---|
| Website | `ips-egy-site` (this repo) | https://ips-egy.com |
| Company profile | `ips-egy-profile` (private) | — |

Profile versions and Canva links are tracked in the private `ips-egy-profile` repository. Never put Canva edit links in this public repository.

## Structure (published files — do not move or rename)

```text
ips-egy-site/
├── README.md   # This file
├── CNAME       # Custom domain — do not delete
├── index.html  # Home page
└── i18n.js     # Translations
```

## Editing and deploying

1. Edit files on the `main` branch.
2. Commit — GitHub Pages redeploys automatically.
3. Check https://ips-egy.com after deploying.

## Do not break the live site

- Do not rename this repository or the `main` branch.
- Do not delete or change `CNAME` or the Pages settings (**Settings → Pages**) unless the domain is intentionally changing.
- Do not move, rename, or delete published files without updating every link that points to them in the same change.

## Scalable company structure

| Company | Website project | Profile project (private) | Live site |
|---|---|---|---|
| TurboTechnik | `turbotechnik-site` | `turbotechnik-profile` | https://turbotechnikmt.com |
| IPS Group (IPS-EGY) | `ips-egy-site` | `ips-egy-profile` | https://ips-egy.com |
| Smart Cloud | `smart-cloud-site` | `smart-cloud-profile` | _To launch (page currently in `turbotechnik-site`)_ |

To add a company: create `<company>-site` and `<company>-profile` (private), copy this README structure, and add a row to the table in every README.
