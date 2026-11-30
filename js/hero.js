// ============================================================
// C1rkt Designs — homepage hero image swap
// The <img id="hero-image"> tag carries two data attributes,
// data-light-src and data-dark-src. This script swaps the image
// whenever the theme changes (including on first load).
// ============================================================

(function () {
    const heroImage = document.getElementById("hero-image");
    if (!heroImage) return;

    function updateHero(theme) {
        const src = theme === "dark" ? heroImage.dataset.darkSrc : heroImage.dataset.lightSrc;
        if (src && heroImage.getAttribute("src") !== src) {
            heroImage.setAttribute("src", src);
        }
    }

    // React to later theme changes (toggle clicks).
    document.documentElement.addEventListener("themechange", (e) => {
        updateHero(e.detail.theme);
    });

    // Set the correct image on first load (theme.js has already
    // set root.dataset.theme by the time this file runs, since it
    // is loaded first).
    updateHero(document.documentElement.dataset.theme);
})();
