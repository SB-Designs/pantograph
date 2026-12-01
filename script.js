/* Page-specific destinations live here so the buttons stay easy to configure. */
const SITE_CONFIG = {
  HERO_IMAGE_URL: "image 27.png",
  NEWSLETTER_URL: "mailto:hello@pantograph.uk?subject=Pantograph%20newsletter",
  SB_DESIGNS_URL: "https://github.com/SB-Designs"
};

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.style.setProperty(
    "--hero-image",
    `url("${SITE_CONFIG.HERO_IMAGE_URL.replaceAll('"', '\\"')}")`
  );

  document.getElementById("newsletter-link").href = SITE_CONFIG.NEWSLETTER_URL;
  document.getElementById("sb-designs-link").href = SITE_CONFIG.SB_DESIGNS_URL;
});
