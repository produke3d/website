document.addEventListener("DOMContentLoaded", async () => {

    // =================================================================================
    // lang
    // =================================================================================

    // supported languages
    const supportedLangs = ["en", "pt"];

    // user language
    const browserLang = navigator.language.split("-")[0];

    // current url language
    const urlLang = document.querySelector("html").lang;

    // lang suggestions
    const langSuggestions = {
        "en": "SWITCH TO ENGLISH",
        "pt": "MUDAR PARA PORTUGUÊS"
    };

    // shows a tooltip suggesting the user to change the language
    function suggestLanguage(lang) {
        document.querySelector("div#suggestion > span").innerHTML = langSuggestions[lang];
        document.querySelector("div#suggestion > img").style.visibility = "visible";
    }

    // if user is using a supported language
    if (supportedLangs.includes(browserLang)) {

        // if url language is not browser language
        if (urlLang !== browserLang) {
            // suggest user to use their language
            suggestLanguage(browserLang);
        }

    } else {

        // if we don't support user language
        // and user is not using english        
        if (urlLang !== "en") {
            // suggest user to use english
            suggestLanguage("en");
        }

    }

    // get lang selector
    const langElement = document.getElementById("lang");

    // set combobox language to current url language
    langElement.value = urlLang;

    // change language combobox event
    langElement.onchange = (e) => {
        const selector = `link[hreflang="${e.target.value}"]`;
        const params = new URL(window.location.href).searchParams;
        const targetUrl = new URL(document.querySelector(selector).href);
        params.forEach((value, key) => targetUrl.searchParams.append(key, value));
        window.location.href = targetUrl.href;
    };

    // =================================================================================
    // navbar highlight
    // =================================================================================

    // get current url
    const currentUrl = window.location.href;

    // set current navbar link
    if (currentUrl !== "{domain}/") {
        const links = Array.from(document.querySelectorAll('div#navbar a')).slice(1);        
        //const activeLink = links.find(link => link.href.split("/")[4] === currentUrl.split("/")[4]);
        const currentMainLink = currentUrl.split("{domain}/")[1].split("/")[1];
        const correspondingMainLink = links.find(link => link.href.split("{domain}/")[1].split("/")[1] === currentMainLink)
        if (correspondingMainLink) {
            correspondingMainLink.classList.add("active"); 
        } else {
            if (currentUrl !== "{domain}/") {
                document.querySelector('div#navbar a').classList.add("active"); 
            }
        }
    }

    // =================================================================================
    // menu highlight
    // =================================================================================

    // set current menu link
    const activeMenuLink = document.querySelector(`div#menu a[href="${window.location.href.split("?")[0].replace(/#.*/g, "")}"]`);

    if (activeMenuLink) {
        activeMenuLink.parentNode.classList.add("active");
    }

    // =================================================================================
    // anchor highlight
    // =================================================================================

    const content = document.querySelector("div#content");
    const sections = Array.from(document.querySelectorAll("div#content > section section"));
    const anchorItems = Array.from(document.querySelectorAll("div#anchors li"));
    let topMostSection = null;

    if (sections.length > 0) {

        const updateAnchorHighlight = () => {

            const isMobileLayout = window.matchMedia("(pointer: coarse) and (hover: none)").matches;

            if (isMobileLayout) {
                anchorItems.forEach(item => item.classList.remove("active"));
                return;
            }

            const topThreshold = 45+32+8;

            topMostSection = sections[0];

            for (const section of sections) {
                if (section.getBoundingClientRect().top > topThreshold) break;
                topMostSection = section;
            }

            const sectionRect = topMostSection.getBoundingClientRect();
            const isSectionVisible = sectionRect.bottom > 0 && sectionRect.top < window.innerHeight;
            const activeAnchor = isSectionVisible
                ? Array.from(document.querySelectorAll("div#anchors a")).find(anchor => anchor.getAttribute("href") === `#${topMostSection.id}`)
                : null;
            const activeItem = activeAnchor ? activeAnchor.parentElement : null;

            anchorItems.forEach(item => item.classList.toggle("active", item === activeItem));

        };

        window.addEventListener("scroll", updateAnchorHighlight, { passive: true });
        window.addEventListener("resize", updateAnchorHighlight);
        content.addEventListener("scroll", updateAnchorHighlight, { passive: true });

        updateAnchorHighlight();

    }
    
    // =================================================================================
    // back to top
    // =================================================================================

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {
        backToTop.onclick = e => {
            e.preventDefault(); 
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        };
    }

});

// make sure section anchoring works after img tags load
window.addEventListener('load', () => {

  const id = window.location.hash;

  if (!id) return;

  const target = document.querySelector(id);

  if (target) {
    target.scrollIntoView();
  }

});