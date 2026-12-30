export function scrollToSection(event) {
	event.preventDefault();

	const anchor = event.currentTarget?.getAttribute("href");
	const hash = anchor?.startsWith("/#") ? anchor.substring(1) : anchor;

	if (!hash?.startsWith("#")) {
		return;
	}

	if (window.location.pathname !== "/") {
		window.location.assign(`/${hash}`);
		return;
	}

	if (window.location.hash !== hash) {
		window.history.pushState(null, "", hash);
	}

	const section = document.querySelector(hash);
	section?.scrollIntoView({ behavior: "smooth" });
}
