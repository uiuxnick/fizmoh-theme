// "Install app" button for the HR app. Android and desktop Chrome can prompt; iPhone needs the Share menu.
(function () {
	if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
	const asked = new URLSearchParams(location.search).has("install");
	const apk = !!(document.currentScript && document.currentScript.dataset.apk);
	let prompt = null;
	// loaded before the app, so this also stops its own pop-up from covering the sign-in form
	window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); e.stopImmediatePropagation(); prompt = e; });

	function sheet() {
		const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
		const steps = ios
			? ["Open this page in Safari", "Tap the Share button", "Choose Add to Home Screen, then Add"]
			: ["Open this page in Chrome", "Tap the menu (three dots)", "Choose Install app or Add to Home screen"];
		const box = document.createElement("div");
		box.className = "fz-sheet";
		box.innerHTML = `<div role="dialog" aria-label="Install FizMoh HR"><img src="/assets/fizmoh_theme/hrms/icon-192.png" alt=""><h2>Install FizMoh HR</h2>
			<ol>${steps.map((s) => `<li>${s}</li>`).join("")}</ol>${ios || !apk ? "" : '<a href="/api/method/fizmoh_hr.appdownload.download">Download Android app (APK), after signing in</a>'}<button type="button">Close</button></div>`;
		box.addEventListener("click", (e) => { if (e.target === box || e.target.tagName === "BUTTON") box.remove(); });
		document.body.appendChild(box);
	}

	function install() {
		if (!prompt) return sheet();
		prompt.prompt();
		prompt = null;
	}

	document.addEventListener("DOMContentLoaded", () => {
		const button = document.createElement("button");
		button.type = "button";
		button.className = "fz-install";
		button.textContent = "Install app";
		button.addEventListener("click", install);
		document.body.appendChild(button);
		window.addEventListener("appinstalled", () => button.remove());
		if (asked) sheet();
	});
})();
