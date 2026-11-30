# FizMoh Theme: modern ERPNext v16 theme for Frappe Desk

A clean blue **ERPNext theme** for **Frappe / ERPNext version 16**: a new home dashboard with side menu, redesigned login page, forms, lists, workspaces, POS and styling for the Frappe HR, CRM and Helpdesk apps. It is a normal Frappe app. **No core files are changed**, and it can be removed at any time.

![ERPNext theme home dashboard with side menu, welcome banner, figures and app tiles](screenshots/erpnext-theme-home-dashboard.jpg)

## Features

- **Home dashboard**: welcome banner with the user's photo, permission-aware shortcut buttons, coloured figure cards and a tidy app grid.
- **Side menu** on wide screens: Employees, Documents, Sales, Inventory, Projects, Accounting, Reports and Settings. Each user sees only what their roles allow.
- **Desk styling**: sidebar, navbar, buttons, forms, list views, reports, dialogs and workspaces.
- **Login page** redesign.
- **Frappe HR mobile app (PWA)**: new sign-in screen, colours, icons, splash screens and an *Install app* button.
- **CRM, Helpdesk and POS** pages share the same look.
- **Arabic friendly typography** (IBM Plex Sans Arabic) with Plus Jakarta Sans headings.
- **Responsive** layout for phones, tablets and desktops.

## Screenshots

| Login page | HR workspace |
|---|---|
| ![ERPNext custom login page theme](screenshots/erpnext-theme-login-page.jpg) | ![Frappe HR workspace with ERPNext theme](screenshots/erpnext-theme-hr-workspace.jpg) |

| List view | Frappe HR app sign-in |
|---|---|
| ![ERPNext list view theme](screenshots/erpnext-theme-list-view.jpg) | ![Frappe HR PWA sign-in screen on desktop](screenshots/frappe-hr-app-login.jpg) |

<img src="screenshots/frappe-hr-app-mobile.jpg" alt="Frappe HR mobile app sign-in screen with the theme" width="300">

*Screenshots use demonstration data. Optional shortcuts (cafe, gratuity, document gallery, Android app) appear only when the matching apps are installed.*

## Requirements

| Component | Version |
|---|---|
| Frappe Framework | v16 |
| ERPNext | v16 |
| Frappe HR, CRM, Helpdesk, POS | optional |

Developed and used on ERPNext 16. Older versions are not supported.

## Installation

Take a backup first, then run inside your bench folder:

```bash
bench get-app https://github.com/uiuxnick/fizmoh-theme
```

```bash
bench --site your-site.example.com install-app fizmoh_theme
```

```bash
bench build --app fizmoh_theme
```

```bash
bench --site your-site.example.com clear-cache
```

```bash
bench restart
```

Then reload the browser with `Ctrl+Shift+R` (`Cmd+Shift+R` on macOS).

## How to use

Nothing to configure. After installation:

1. Open `/desk` to see the new home dashboard.
2. Use the side menu (windows 1100 px and wider) to move between modules.
3. Sign out to see the new login page.
4. Open `/hrms` on a phone, if Frappe HR is installed, and tap **Install app**.

## Use your own brand

This repository ships with the FizMoh name and logo. Replace them before using it for your company:

| What | File |
|---|---|
| Logo and icon | `fizmoh_theme/public/images/logo.png`, `icon.png` |
| Mobile app icons and splash screens | `fizmoh_theme/public/hrms/` |
| Side menu name ("FizMoh ERP") | `fizmoh_theme/public/js/home.js` |
| HR app name | `fizmoh_theme/inject.py`, `public/hrms/manifest.webmanifest` |
| Side menu items and shortcuts | `MENU` and `SHORTCUTS` in `public/js/home.js` |
| Colours | `--fz-*` variables and hex values in `public/css/` |

After changing a file in `public/`, increase `V` in `fizmoh_theme/hooks.py`, then restart the bench and clear the cache.

The HR app sign-in heading is translated text. To change it, add a **Translation** record for "Login to Frappe HR".

## Update

```bash
bench update --apps fizmoh_theme
```

## Uninstall

```bash
bench --site your-site.example.com uninstall-app fizmoh_theme
```

## Troubleshooting

| Problem | Fix |
|---|---|
| Old design still showing | Hard refresh, then `bench --site your-site clear-cache` |
| Images or styles missing | `bench build --app fizmoh_theme`, then `bench restart` |
| Side menu hidden | Window must be at least 1100 px wide |

## Contributing

Issues and pull requests are welcome: [open an issue](https://github.com/uiuxnick/fizmoh-theme/issues) with your ERPNext version and a screenshot.

## License

Code: [MIT](LICENSE). Fonts: [SIL Open Font License](fizmoh_theme/public/fonts/OFL.txt). The FizMoh name and logo are brand assets and are not licensed for reuse: see [NOTICE](NOTICE.md).

---

**Keywords:** ERPNext theme, Frappe theme, ERPNext v16 theme, Frappe Desk UI, ERPNext custom dashboard, ERPNext login page, Frappe HR theme, ERPNext dark blue sidebar, ERPNext Arabic font, ERPNext Oman GCC.

Made by [FizMoh](https://fizmoh.cloud), Muscat, Oman.
