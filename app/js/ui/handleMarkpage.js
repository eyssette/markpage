import { yaml } from "../processMarkdown/yaml";
import { displayMaths } from "./displayMaths";
import { getParams, handleLinks, loadCSS, redirectToUrl } from "../utils";
import { changeDisplayBasedOnParams } from "./changeDisplayBasedOnParams";
import { handleNavigation } from "./navigation";
import { handleSearch } from "./searchBar/handleSearch";
import { handleClicks } from "./handleClicks";
import { removeH2, removeH3, removeMenu } from "./removeElements";
import { showOnlyThisElement } from "./showOnlyThisElement";
import { CSSthemes } from "../config";
import { setTheme } from "./setTheme";
import { checkScrollListener } from "./checkScrollListener";
import { checkInitEditor } from "./editor/checkInitEditor";
import { resizeElements } from "./resize/resizeElements";
import { convertNavigationParam } from "./convertParam";
import { handlePrint } from "./handlePrint";

export let params;

function setUpRedirectListener() {
	document.addEventListener("click", (e) => {
		if (e.target.matches(".redirect-button")) {
			const input = document.querySelector(`#${e.target.dataset.inputId}`);
			if (input) redirectToUrl(input);
		}
	});

	document.addEventListener("keypress", (e) => {
		if (e.target.matches(".redirect-input") && e.key === "Enter") {
			redirectToUrl(e.target);
		}
	});
}

// Fonction pour rendre visible le contenu de la page après que tout le contenu a été chargé et traité
let contentVisible = false;
// Variable pour indiquer si on doit différer l'affichage du contenu jusqu'à ce que tout soit prêt (par exemple, si on attend le chargement d'un plugin)
let deferContentDisplay = false;
function makeContentVisible() {
	if (!contentVisible) {
		document.body.style.visibility = "visible";
		contentVisible = true;
	}
}

export function handleMarkpage(markpageData) {
	const baseURL = window.location.origin + window.location.pathname;
	const hash = window.location.hash.substring(1);
	const actualURL = window.location.search;
	params = getParams(actualURL, hash);
	params = convertNavigationParam(params, markpageData);

	// Gestion des maths
	if (yaml && yaml.maths) {
		displayMaths(baseURL, hash, markpageData);
	}
	// Gestion des add-ons
	if (yaml && yaml.plugins && yaml.plugins.includes("copycode")) {
		deferContentDisplay = true;
		const interval = setInterval(() => {
			// On attend que le script copycode.js et le CSS copycode.css soient chargés avant d'exécuter la fonction copycode()
			if (
				typeof window.copycode === "function" &&
				document.querySelector('link[href*="copycode.css"]')
			) {
				clearInterval(interval);
				window.copycode();
				makeContentVisible();
			}
		}, 200);
	}
	if (yaml && yaml.plugins && yaml.plugins.includes("kroki")) {
		deferContentDisplay = true;
		const interval = setInterval(() => {
			if (window.processKroki) {
				clearInterval(interval);
				document.getElementById("content").innerHTML = window.processKroki(
					document.getElementById("content").innerHTML,
				);
				document.getElementById("initialMessage").innerHTML =
					window.processKroki(
						document.getElementById("initialMessage").innerHTML,
					);
				makeContentVisible();
			}
		}, 200);
	}
	const useMermaid = markpageData[4].includes("```mermaid");
	if (useMermaid) {
		deferContentDisplay = true;
		const interval = setInterval(() => {
			if (window.pele) {
				clearInterval(interval);
				for (const el of document.querySelectorAll("pre .mermaid"))
					window.pele.mount(el, el.textContent);
				makeContentVisible();
			}
		}, 200);
	}
	if (yaml && yaml.plugins && yaml.plugins.includes("lightbox")) {
		const interval = setInterval(() => {
			if (window.lightbox) {
				clearInterval(interval);
				window.lightbox();
				const linksWithNoLightbox = document.querySelectorAll(
					"a:not(.lightboxPlugin):not(.navigationLink)",
				);
				handleLinks(linksWithNoLightbox);
			}
		}, 500);
	} else {
		const linksWithNoLightbox = document.querySelectorAll(
			"a:not(.navigationLink)",
		);
		handleLinks(linksWithNoLightbox);
	}
	if (yaml && yaml.plugins && yaml.plugins.includes("text2quiz")) {
		deferContentDisplay = true;
		const interval = setInterval(() => {
			if (window.processText2quiz) {
				clearInterval(interval);
				document.getElementById("content").innerHTML = window.processText2quiz(
					document.getElementById("content").innerHTML,
				);
				makeContentVisible();
			}
		}, 200);
	}
	if (yaml && yaml.plugins && yaml.plugins.includes("highlight")) {
		const interval = setInterval(() => {
			if (window.hljs) {
				clearInterval(interval);
				window.hljs.configure({
					ignoreUnescapedHTML: true,
				});
				window.hljs.highlightAll();
			}
		}, 200);
	}
	if (yaml && yaml.plugins && yaml.plugins.includes("chatmd")) {
		deferContentDisplay = true;
		const interval = setInterval(() => {
			if (window.processChatMD) {
				clearInterval(interval);
				document.getElementById("content").innerHTML = window.processChatMD(
					document.getElementById("content").innerHTML,
				);
				makeContentVisible();
			}
		}, 200);
	}
	if (yaml && yaml.plugins && yaml.plugins.includes("myMarkmap")) {
		deferContentDisplay = true;
		const interval = setInterval(() => {
			if (window.processMyMarkmap) {
				clearInterval(interval);
				document.getElementById("content").innerHTML = window.processMyMarkmap(
					document.getElementById("content").innerHTML,
				);
				makeContentVisible();
			}
		}, 200);
	}
	if (yaml && yaml.plugins && yaml.plugins.includes("flashmd")) {
		const interval = setInterval(() => {
			deferContentDisplay = true;
			if (window.processFlashMD) {
				clearInterval(interval);
				document.getElementById("content").innerHTML = window.processFlashMD(
					document.getElementById("content").innerHTML,
				);
				makeContentVisible();
			}
		}, 200);
	}
	if (
		yaml &&
		!yaml.lightpad &&
		yaml.plugins &&
		yaml.plugins.includes("titleLinks")
	) {
		deferContentDisplay = true;
		const interval = setInterval(() => {
			if (window.titleLinks) {
				clearInterval(interval);
				window.titleLinks();
				makeContentVisible();
			}
		}, 200);
	}

	if (!deferContentDisplay) {
		makeContentVisible();
	} else {
		setTimeout(() => {
			makeContentVisible();
		}, 1000);
	}

	// S'il y a un paramètre dans l'URL pour définir un thème, on définit le thème via ce paramètre
	if (params.theme) {
		const styleThemeElement = document.getElementById("styleTheme");
		setTheme(params.theme, CSSthemes, styleThemeElement);
	}
	if (!yaml.padScroll && params.padscroll && params.padscroll == 1) {
		// Cas où on veut que le scroll se fasse colonne par colonne dans le mode pad
		loadCSS(
			"<style>body{height:100vw;overflow-y:hidden;}</style>",
			"padScrollColumnByColumn",
		);
		yaml.padScroll = true;
		params.pad = true;
	}
	if (!yaml.pad && params.pad && params.pad == 1) {
		loadCSS("./css/pad.min.css", "pad");
		yaml.pad = true;
		// On supprime les styles oneByOne si on utilise le mode pad
		const styleOneByOneElement = document.querySelector(
			'link[href*="oneByOne.min.css"]',
		);
		if (styleOneByOneElement) {
			styleOneByOneElement.remove();
		}
	}

	changeDisplayBasedOnParams(params, markpageData);
	handleClicks(baseURL, hash, markpageData);

	window.addEventListener("popstate", function () {
		const isLightbox = document.querySelector("#lightbox.lightbox-open");
		// Gestion des retours en arrière dans l'historique du navigateur
		if (isLightbox) {
			// Cas où on revient en arrière alors qu'on vient d'ouvrir une lightbox
			isLightbox.style.display = "none";
			// Le retour en arrière a changé l'URL, mais on voulait en fait juste fermer la lightbox, donc on revient à l'URL précédente dans l'historique pour éviter d'avoir une URL qui ne correspond pas à l'affichage
			history.go(1);
		} else {
			let actualURL = window.location.search;
			params = getParams(actualURL, hash);
			changeDisplayBasedOnParams(params, markpageData);
		}
	});

	// Affichage si yamlLinkToHomePage d'un lien supplémentaire vers la page d'accueil en haut à droite
	let linkToHomePageElement;
	if (yaml && yaml.linkToHomePage) {
		linkToHomePageElement = document.getElementById("linkToHomePage");
		linkToHomePageElement.style.display = "block";
		linkToHomePageElement.addEventListener("click", function (e) {
			e.preventDefault();
			delete params.sec;
			delete params.subsec;
			showOnlyThisElement(undefined, "sections");
			showOnlyThisElement(undefined, "subsections");
			history.pushState(
				{ path: baseURL + "#" + hash.replace("?footnote", "") },
				"",
				baseURL + "#" + hash.replace("?footnote", ""),
			);
			changeDisplayBasedOnParams(params, markpageData);
		});
	}
	// On peut ajouter un paramètre dans l'URL pour cacher le menu du bas et l'icône de page d'accueil

	if (params.focus != undefined) {
		params.menu = "0";
		params.h2 = "0";
		params.h3 = "0";
	}

	if (params.menu && params.menu == 0) {
		removeMenu(linkToHomePageElement);
	}
	// On peut enlever les titres h2
	if (params.h2 && params.h2 == 0) {
		removeH2();
	}
	// On peut enlever les titres h3 sur le côté
	if (params.h3 && params.h3 == 0) {
		removeH3(params);
	}

	handleSearch(hash, markpageData);

	handleNavigation(baseURL, hash, params, markpageData);

	if (yaml && yaml.pad && yaml.padScroll) {
		setTimeout(() => {
			resizeElements();
			const titleElement = document.getElementById("title");
			if (window.textFit) {
				window.textFit(titleElement, { minFontSize: 16, multiLine: true });
			}
		}, 10);
		const headerElement = document.body.querySelector("header");
		const titleElement = document.getElementById("title");
		headerElement.querySelectorAll("img").forEach((img) => {
			img.addEventListener("load", () => {
				setTimeout(() => {
					resizeElements();
					if (window.textFit) {
						window.textFit(titleElement, { minFontSize: 16, multiLine: true });
					}
				}, 300);
			});
		});
		let resizeTimeout;
		window.addEventListener("resize", () => {
			clearTimeout(resizeTimeout);
			resizeTimeout = setTimeout(() => {
				resizeElements();
				const titleElement = document.getElementById("title");
				if (window.textFit) {
					window.textFit(titleElement, { minFontSize: 16, multiLine: true });
				}
			}, 200);
		});
	}
	if (yaml && yaml.lightpad) {
		const titleElement = document.getElementById("title");
		const interval = setInterval(() => {
			if (window.textFit) {
				clearInterval(interval);
				window.textFit(titleElement, { minFontSize: 16, multiLine: true });
			}
		}, 10);
	}

	setUpRedirectListener();
	checkScrollListener();
	checkInitEditor(params, markpageData);
	handlePrint();
}
