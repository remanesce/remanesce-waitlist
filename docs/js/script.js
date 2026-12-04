const headlinesTrack = document.querySelector(".headlines-track");
const originalHeadlines = Array.from(document.querySelectorAll(".headline"));

originalHeadlines.forEach((h, i) => {
  // Alternating vertical spacing
  if (i % 2 == 0) {
    h.style.marginBottom = "4rem";
  } else {
    h.style.marginTop = "4rem";
  }
  
  // Random rotation from -10 to 10 deg
  const randomDeg = (Math.random() * 20) - 10;
  h.style.transform = `rotateZ(${randomDeg}deg)`;
})

// Clones that allow infinite autoscrolling
const clonedHeadlines = originalHeadlines.map(h => h.cloneNode(true));

headlinesTrack.append(...clonedHeadlines)

const shareButton = document.querySelector("#share");
const shareButtonPopup = shareButton.querySelector(".popup");

shareButton.onclick = e => {
  const url = shareButton.getAttribute("data-url");

  navigator.clipboard.writeText(url)
    .then(() => {
      shareButtonPopup.setAttribute("data-visible", "true");
      setTimeout(() => shareButtonPopup.setAttribute("data-visible", "false"), 1000);
    })
    .catch(err => console.error("Failed to copy!", err));
}

const localeButton = document.querySelector(".locale-button");
const localeNav = document.querySelector(".locale-nav");
const localeLinks = document.querySelectorAll("[data-locale]");

// Keep the declared destination (e.g. "/pt/") so links can be re-synced safely
const localeHrefs = new Map(
  Array.from(localeLinks, l => [l, l.getAttribute("href")])
);

// Carry the current query string over to the locale links
function syncLocaleLinks() {
  const { search } = location;

  localeHrefs.forEach((href, link) => {
    const url = new URL(href, location.origin);

    url.search = search;

    link.href = url.href;
  });
}

syncLocaleLinks();

document.addEventListener("click", e => {
  if (!localeNav.contains(e.target) && !localeButton.contains(e.target)) {
    localeNav.setAttribute("data-visible", "false");
    localeNav.inert = true;
  }
})

localeButton.addEventListener("click", e => {
  const visible = localeNav.getAttribute("data-visible") === "true";

  localeNav.setAttribute("data-visible", (!visible).toString());
  localeNav.inert = false;

  if (!visible) {
    syncLocaleLinks();
  }
});

localeLinks.forEach(l => {
  l.onclick = e => {
    const locale = l.getAttribute("data-locale");
    
    document.cookie = `locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  }
});
