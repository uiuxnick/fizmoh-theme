"""Adds the theme to the single-page apps, which do not read the desk CSS hooks, and brands the HR app."""

import re

import frappe

from fizmoh_theme.hooks import A, V

APPS = {"pos", "crm", "helpdesk", "hrms", "hr"}
EXTRA = {"pos": ("pos",), "hrms": ("hrms",)}
HR_NAME = "FizMoh HR"
NAVY = "#0a1b4d"


def links(app):
	tags = "".join(f'<link rel="stylesheet" href="{A}/css/{name}.css?v={V}">' for name in ("fonts", "spa", *EXTRA.get(app, ())))
	if app == "hrms":
		apk = ' data-apk="1"' if "fizmoh_hr" in frappe.get_installed_apps() else ""
		tags += f'<script src="{A}/js/hrms_install.js?v={V}"{apk}></script>'
	return tags


def brand_hr(html):
	"""Name, icons, splash screens and manifest of the installable HR app. Done here so HRMS updates keep it."""
	own = f"{A}/hrms"
	html = re.sub(r"<title>[^<]*</title>", f"<title>{HR_NAME}</title>", html, count=1)
	html = re.sub(r'(name="apple-mobile-web-app-title" content=")[^"]*', rf"\g<1>{HR_NAME}", html)
	html = re.sub(r'(name="theme-color" content=")[^"]*', rf"\g<1>{NAVY}", html)
	html = html.replace("/assets/hrms/manifest/favicon-196.png", f"{own}/favicon-196.png?v={V}")
	html = html.replace("/assets/hrms/manifest/apple-icon-180.png", f"{own}/apple-180.png?v={V}")
	html = re.sub(r"/assets/hrms/manifest/(apple-splash-[0-9-]+\.jpg)", rf"{own}/\1?v={V}", html)
	return re.sub(r'(rel="manifest" href=")[^"]*', rf"\g<1>{own}/manifest.webmanifest?v={V}", html)


def after_request(response=None, request=None):
	try:
		app = request.path.strip("/").split("/")[0]
		if app not in APPS:
			return
		if response.status_code != 200 or response.mimetype != "text/html":
			return
		html = response.get_data(as_text=True)
		tags = links(app)
		if tags not in html and "</head>" in html:
			if app == "hrms":
				html = brand_hr(html)
			response.set_data(html.replace("</head>", tags + "</head>", 1))
	except Exception:
		# a theme must never break a page
		pass
