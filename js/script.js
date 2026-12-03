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

document.addEventListener("click", e => {
  if (!localeNav.contains(e.target) && !localeButton.contains(e.target)) {
    localeNav.setAttribute("data-visible", "false");
  }
})

localeButton.addEventListener("click", e => {
  const visible = localeNav.getAttribute("data-visible") === "true";

  localeNav.setAttribute("data-visible", (!visible).toString());
});

localeLinks.forEach(l => {
  l.onclick = e => {
    const locale = l.getAttribute("data-locale");
    
    document.cookie = `locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  }
});
