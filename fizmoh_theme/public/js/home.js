// Adds a welcome banner, live figures and shortcuts above the app icons on the home screen.
(function () {
	const PATHS = {
		home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z",
		grid: "M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z",
		users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6 6 0 0 1 3.5 6",
		userplus: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6",
		file: "M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h5",
		cart: "M3 4h2l2.5 11h10L20 7H6.5M9 20h.01M17 20h.01",
		box: "M12 3 4 7v10l8 4 8-4V7ZM4 7l8 4 8-4M12 11v10",
		layers: "M12 3 3 8l9 5 9-5ZM3 13l9 5 9-5",
		database: "M12 8c4.4 0 8-1.1 8-2.5S16.4 3 12 3 4 4.1 4 5.5 7.6 8 12 8ZM4 5.5v13C4 19.9 7.6 21 12 21s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5",
		chart: "M5 20v-6M12 20V4M19 20v-10",
		gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",
		help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01",
		logout: "M10 4H5v16h5M15 8l4 4-4 4M19 12H9",
		chevron: "m9 6 6 6-6 6",
		gift: "M4 10h16v10H4ZM3 7h18v3H3ZM12 7v13M12 7C9 7 7.5 6 8 4.5S11 4 12 7ZM12 7c3 0 4.500-1 4-2.5S13 4 12 7Z",
		shop: "M4 17a8 8 0 0 1 16 0M3 20h18M12 9V6M10 6h4",
		cup: "M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4ZM16 10h2a2.500 2.500 0 0 1 0 5h-2M8 3v3M12 3v3",
		food: "M7 3v7M4.500 3v4a2.500 2.500 0 0 0 5 0V3M7 10v11M18 3c-2.500 2-3 6-3 9h3v9",
		phone: "M7 3h10v18H7ZM11 18h2",
		calendar: "M4 6h16v15H4ZM4 10h16M8 3v5M16 3v5",
		invoice: "M6 3h12v18l-3-2-3 2-3-2-3 2ZM9 8h6M9 12h6",
	};
	const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[name] || PATHS.file}"/></svg>`;
	const FIGURES = [
		{ label: "Active employees", doctype: "Employee", filters: { status: "Active" }, route: "/desk/employee", icon: "users", tone: "blue" },
		{ label: "Documents expiring", doctype: "Employee Document", filters: { status: ["in", ["Expiring Soon", "Expired"]] }, route: "/desk/query-report/Document%20Expiry", icon: "file", tone: "orange" },
		{ label: "Leave requests open", doctype: "Leave Application", filters: { status: "Open" }, route: "/desk/leave-application?status=Open", icon: "calendar", tone: "green" },
		{ label: "Unpaid sales invoices", doctype: "Sales Invoice", filters: { docstatus: 1, outstanding_amount: [">", 0] }, route: "/desk/sales-invoice", icon: "invoice", tone: "red" },
	];
	const SHORTCUTS = [
		["New employee", "/desk/employee/new", "Employee", "create", "userplus"],
		["Document gallery", "/desk/document-gallery", "Employee Document", "read", "file"],
		["New sales invoice", "/desk/sales-invoice/new", "Sales Invoice", "create", "invoice"],
		["Gratuity estimate", "/desk/query-report/Gratuity%20Estimate", "Employee Document", "read", "gift"],
		["Open POS", "/pos", "Sales Invoice", "create", "shop", "pos_next"],
		["Cafe floor", "/desk/cafe-floor", "Cafe Order", "create", "cup"],
		["Kitchen display", "/desk/kitchen-display", "Cafe Order", "read", "food"],
	];
	// side menu: [title, icon, [[label, route, doctype needed]]]
	const MENU = [
		["Employees", "users", [["Employee list", "/desk/employee", "Employee"], ["Attendance", "/desk/attendance", "Attendance"], ["Leave applications", "/desk/leave-application", "Leave Application"], ["Salary slips", "/desk/salary-slip", "Salary Slip"], ["Payroll", "/desk/payroll-entry", "Payroll Entry"]]],
		["Documents", "file", [["Employee documents", "/desk/employee-document", "Employee Document"], ["Document gallery", "/desk/document-gallery", "Employee Document"], ["Expiry report", "/desk/query-report/Document%20Expiry", "Employee Document"]]],
		["Sales", "cart", [["Sales invoices", "/desk/sales-invoice", "Sales Invoice"], ["Quotations", "/desk/quotation", "Quotation"], ["Sales orders", "/desk/sales-order", "Sales Order"], ["Customers", "/desk/customer", "Customer"]]],
		["Inventory", "box", [["Items", "/desk/item", "Item"], ["Stock entries", "/desk/stock-entry", "Stock Entry"], ["Warehouses", "/desk/warehouse", "Warehouse"]]],
		["Projects", "layers", [["Projects", "/desk/project", "Project"], ["Tasks", "/desk/task", "Task"], ["Timesheets", "/desk/timesheet", "Timesheet"]]],
		["Accounting", "database", [["Journal entries", "/desk/journal-entry", "Journal Entry"], ["Payments", "/desk/payment-entry", "Payment Entry"], ["Purchase invoices", "/desk/purchase-invoice", "Purchase Invoice"], ["Chart of accounts", "/desk/account/view/tree", "Account"]]],
		["Reports", "chart", [["General ledger", "/desk/query-report/General%20Ledger", "GL Entry"], ["Stock balance", "/desk/query-report/Stock%20Balance", "Stock Ledger Entry"], ["Monthly attendance", "/desk/query-report/Monthly%20Attendance%20Sheet", "Attendance"], ["Salary register", "/desk/query-report/Salary%20Register", "Salary Slip"]]],
		["Settings", "gear", [["Company", "/desk/company", "Company"], ["Users", "/desk/user", "User"], ["System settings", "/desk/system-settings", "System Settings"]]],
	];

	function sidebar(wrapper) {
		wrapper.find(".fz-side").remove();
		const esc = frappe.utils.escape_html;
		const groups = MENU.map(([title, icon, links]) => {
			const allowed = links.filter((l) => may(l[2], "read"));
			if (!allowed.length) return "";
			return `<details name="fz-menu"><summary>${svg(icon)}<span>${esc(__(title))}</span>${svg("chevron")}</summary>
				<div>${allowed.map((l) => `<a href="${l[1]}">${esc(__(l[0]))}</a>`).join("")}</div></details>`;
		}).join("");
		const side = $(`<aside class="fz-side" aria-label="${esc(__("Main menu"))}">
			<a class="fz-brand" href="/desk"><img src="/assets/fizmoh_theme/hrms/icon-192.png" alt=""><b>FizMoh <em>ERP</em></b></a>
			<nav>
				<a class="fz-item active" href="/desk">${svg("home")}<span>${esc(__("Dashboard"))}</span></a>
				<button type="button" class="fz-item fz-to-apps">${svg("grid")}<span>${esc(__("Applications"))}</span></button>
				${groups}
				<hr>
				${has("helpdesk") ? `<a class="fz-item" href="/helpdesk">${svg("help")}<span>${esc(__("Help & Support"))}</span></a>` : ""}
				<button type="button" class="fz-item fz-out">${svg("logout")}<span>${esc(__("Logout"))}</span></button>
			</nav>
		</aside>`);
		side.find(".fz-to-apps").on("click", () => wrapper.find(".fz-apps-title")[0]?.scrollIntoView({ behavior: "smooth", block: "start" }));
		side.find(".fz-out").on("click", () => frappe.app.logout());
		wrapper.append(side);
		wrapper.find(".desktop-navbar-modal-search").find("span").first().text(__("Search modules, employees, documents..."));
	}

	// optional features only appear when their app is installed
	const has = (app) => !!(frappe.boot && frappe.boot.versions && frappe.boot.versions[app]);
	const may = (doctype, type) => !frappe.model || !frappe.model.can_read || (type === "create" ? frappe.model.can_create(doctype) : frappe.model.can_read(doctype));
	const greeting = () => {
		const h = new Date().getHours();
		return h < 12 ? __("Good morning") : h < 17 ? __("Good afternoon") : __("Good evening");
	};

	function render() {
		const wrapper = $(".desktop-wrapper");
		if (!wrapper.length) return;
		wrapper.find(".fz-home").remove();
		const esc = frappe.utils.escape_html;
		const name = (frappe.session.user_fullname || "").split(" ")[0];
		const date = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
		const figures = FIGURES.filter((f) => may(f.doctype, "read"));
		const home = $(`<section class="fz-home">
			<div class="fz-hero">
				<div class="fz-who">
					<a class="fz-face" href="/desk/user/${encodeURIComponent(frappe.session.user)}" aria-label="${esc(__("My profile"))}">
						<span>${esc(frappe.get_abbr(frappe.session.user_fullname || name || "?"))}</span><i></i>
					</a>
					<div>
						<p class="fz-date">${esc(date)}</p>
						<h2>${esc(greeting())}${name ? ", " + esc(name) : ""}</h2>
						<p class="fz-chips"><span>${esc(frappe.session.user)}</span></p>
					</div>
				</div>
				<nav class="fz-actions">${SHORTCUTS.filter((s) => (!s[5] || has(s[5])) && may(s[2], s[3])).map((s) => `<a href="${s[1]}">${svg(s[4])}<span>${esc(__(s[0]))}</span></a>`).join("")}</nav>
			</div>
			<div class="fz-figures">${figures.map((f, i) => `<a href="${f.route}" data-i="${i}" class="fz-${f.tone}"><i>${svg(f.icon)}</i><div><b>&ndash;</b><span>${esc(__(f.label))}</span></div>${svg(f.icon)}</a>`).join("")}</div>
			<h3 class="fz-apps-title">${svg("grid")}${esc(__("Applications"))}</h3>
		</section>`);
		wrapper.find(".desktop-container").before(home);
		sidebar(wrapper);
		identity(home);
		android(home);
		attendance(home);
		figures.forEach((f, i) => {
			Promise.resolve(frappe.db.count(f.doctype, { filters: f.filters }))
				.then((n) => home.find(`[data-i="${i}"] b`).text(n))
				.catch(() => home.find(`[data-i="${i}"]`).remove());
		});
	}

	// Photo from the user profile, else from the linked employee. Initials stay if neither loads.
	function identity(home) {
		const esc = frappe.utils.escape_html;
		const show = (url) => {
			if (!url || home.find(".fz-face img").length) return;
			const img = new Image();
			img.alt = "";
			img.onload = () => home.find(".fz-face").addClass("has-photo").prepend(img);
			img.src = encodeURI(url);
		};
		show(frappe.user_info().image);
		Promise.resolve(frappe.db.get_value("Employee", { user_id: frappe.session.user, status: "Active" }, ["name", "designation", "department", "image"]))
			.then((r) => {
				const employee = r && r.message;
				if (!employee || !employee.name) return;
				show(employee.image);
				const chips = [employee.designation, (employee.department || "").replace(/ - [^-]+$/, ""), employee.name].filter(Boolean);
				home.find(".fz-chips").html(chips.map((c) => `<span>${esc(c)}</span>`).join(""));
			})
			.catch(() => {});
	}

	// Android app: a button in the banner, and a pop-up shown once for each new version.
	let app = null;
	function android(home) {
		if (!has("fizmoh_hr")) return;
		(app = app || frappe.call({ method: "fizmoh_hr.appdownload.info" }).then((r) => r.message)).then((file) => {
			if (!file || home.find(".fz-apk").length) return;
			let nav = home.find(".fz-actions");
			const button = $(`<a href="#" class="fz-apk">${svg("phone")}<span>${__("Android app")}</span></a>`).on("click", (e) => { e.preventDefault(); popup(file); });
			nav.append(button);
			const key = "fz-apk-seen:" + frappe.session.user;
			let seen = null;
			try { seen = localStorage.getItem(key); } catch (e) { /* private window */ }
			if (seen !== file.version) {
				try { localStorage.setItem(key, file.version); } catch (e) { /* private window */ }
				popup(file);
			}
		}).catch(() => { app = null; });
	}

	function popup(file) {
		const esc = frappe.utils.escape_html;
		const phone = /android/i.test(navigator.userAgent);
		const dialog = new frappe.ui.Dialog({ title: __("Get the FizMoh HR app") });
		dialog.$body.html(`<div class="fz-get">
			<img class="fz-get-icon" src="/assets/fizmoh_theme/hrms/icon-192.png" alt="">
			<h4>${esc(__("Check in, apply for leave and see payslips on your phone"))}</h4>
			<p class="text-muted">${esc(__("Android"))} · ${esc(__("Version {0}", [file.version]))} · ${file.size} MB</p>
			<a class="btn btn-primary btn-lg fz-get-button" href="/api/method/fizmoh_hr.appdownload.download">${esc(__("Download APK"))}</a>
			${phone ? "" : `<img class="fz-get-qr" src="${file.qr}" alt="${esc(__("QR code to download on your phone"))}">
			<p class="text-muted small">${esc(__("Or scan with your phone camera and sign in to download."))}</p>`}
			<p class="text-muted small">${esc(__("Open the downloaded file and allow installing from your browser. iPhone users: open /hrms in Safari and choose Add to Home Screen."))}</p>
		</div>`);
		dialog.show();
	}

	// Check in / out and app install, for anyone whose login is linked to an employee.
	function attendance(home) {
		if (!has("fizmoh_hr")) return;
		const call = (method, args) => frappe.call({ method: "fizmoh_hr.attendance." + method, args }).then((r) => r.message);
		call("status").then((state) => {
			if (!state) return;
			const out = state.next === "OUT";
			const last = state.last ? __("Last {0} at {1}", [state.last.log_type, frappe.datetime.str_to_user(state.last.time)]) : __("Not checked in yet");
			const card = $(`<div class="fz-punch">
				<div><b>${__("Attendance")}</b><span>${frappe.utils.escape_html(last)}</span></div>
				<button type="button" class="${out ? "is-out" : ""}">${out ? __("Check out") : __("Check in")}</button>
				<a href="/hrms?install=1">${__("Install app")}</a>
			</div>`);
			home.find(".fz-punch").remove();
			home.find(".fz-hero").after(card);
			const button = card.find("button");
			const send = (coords) => frappe.call({ method: "fizmoh_hr.attendance.punch", args: { log_type: state.next, latitude: coords.latitude, longitude: coords.longitude } })
				.then((r) => { if (r.message) frappe.show_alert({ message: out ? __("Checked out") : __("Checked in"), indicator: "green" }); })
				.always(() => attendance(home));
			button.on("click", () => {
				button.prop("disabled", true).text(__("Please wait..."));
				if (!state.location_needed) return send({});
				if (!navigator.geolocation) return frappe.msgprint(__("This device cannot share its location."));
				navigator.geolocation.getCurrentPosition((p) => send(p.coords), () => {
					frappe.msgprint(__("Allow location access for this site, then try again."));
					attendance(home);
				}, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
			});
		});
	}

	$(document).on("desktop_screen", () => setTimeout(render, 0));
	window.fizmoh_home = render;
})();
