app_name = "fizmoh_theme"
app_title = "Fizmoh Theme"
app_publisher = "FizMoh"
app_description = "Modern desk theme for ERPNext v16 and Frappe: home dashboard, side menu, login page and mobile apps"
app_email = "support@fizmoh.cloud"
app_license = "mit"
required_apps = ["erpnext"]

# raise V after editing a stylesheet so browsers fetch the new file
V = "19"
A = "/assets/fizmoh_theme"

app_include_css = [f"{A}/css/fonts.css?v={V}", f"{A}/css/desk.css?v={V}", f"{A}/css/pages.css?v={V}", f"{A}/css/home.css?v={V}", f"{A}/css/modules.css?v={V}"]
app_include_js = [f"{A}/js/home.js?v={V}", f"{A}/js/modules.js?v={V}"]
web_include_css = [f"{A}/css/fonts.css?v={V}", f"{A}/css/login.css?v={V}"]

app_logo_url = f"{A}/images/logo.png"
website_context = {"favicon": f"{A}/images/icon.png", "splash_image": f"{A}/images/logo.png"}

after_request = ["fizmoh_theme.inject.after_request"]
