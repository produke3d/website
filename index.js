document.addEventListener("DOMContentLoaded", async () => {

    // mobile container height
    // if (window.matchMedia("(pointer: coarse) and (hover: none)").matches) {
    //     const container = document.getElementById("container");
    //     const menu = document.getElementById("menu");
    //     const content = document.getElementById("content");
    //     if (container && menu && content) {
    //         const updateContainerHeight = () => {
    //             const activePanel = container.scrollLeft < container.clientWidth / 2 ? menu : content;
    //             container.style.height = `${activePanel.scrollHeight}px`;
    //         };
    //         container.scrollLeft = container.scrollWidth;
    //         updateContainerHeight();
    //         container.addEventListener("scroll", updateContainerHeight, { passive: true });
    //         window.addEventListener("load", updateContainerHeight);
    //         window.addEventListener("resize", updateContainerHeight);

    //         const panelResizeObserver = new ResizeObserver(updateContainerHeight);
    //         panelResizeObserver.observe(menu);
    //         panelResizeObserver.observe(content);
    //     }
    // }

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
        const href = document.querySelector(selector).href
        window.location.href = href;
    };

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

    // set current menu link
    const activeMenuLink = document.querySelector(`div#menu a[href="${window.location.href.replace(/#.*/g, "")}"]`)
    if (activeMenuLink) {
        activeMenuLink.parentNode.classList.add("active");
    }

    // back to top button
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