const picker = document.querySelector(".section-picker");
const currentSection = picker.querySelector(".current-section");
const links = [...picker.querySelectorAll('a[href^="#"]')];
const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
const compact = matchMedia("(max-width: 780px)");

let currentIndex = -1;

function setCurrent(index) {
  if (currentIndex === index) return;
  currentIndex = index;
  links.forEach((link, position) => {
    link.classList.toggle("active", position === index);
    if (position === index) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  currentSection.textContent = links[index].textContent;
}

function updateCurrent() {
  const readingLine = picker.querySelector("summary").getBoundingClientRect().height + 60;
  const next = sections.findIndex((section) => section.getBoundingClientRect().top > readingLine);
  setCurrent(next < 0 ? sections.length - 1 : Math.max(0, next - 1));
}

function updateLayout() {
  picker.open = !compact.matches;
}

function focusSection() {
  const index = links.findIndex((link) => link.hash === location.hash);
  if (index >= 0) {
    sections[index].querySelector("h2").focus({ preventScroll: true });
    setCurrent(index);
  }
}

links.forEach((link) => {
  link.addEventListener("click", () => {
    if (compact.matches) picker.open = false;
    requestAnimationFrame(focusSection);
  });
});

let frame = 0;
window.addEventListener("scroll", () => {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    updateCurrent();
  });
}, { passive: true });
window.addEventListener("hashchange", focusSection);
compact.addEventListener("change", updateLayout);
updateLayout();
updateCurrent();
window.addEventListener("load", () => requestAnimationFrame(focusSection), { once: true });

document.querySelectorAll(".skill-video").forEach((video) => {
  const player = video.querySelector("[data-skill-video]");
  video.addEventListener("toggle", () => {
    if (!video.open || player.firstElementChild) return;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${player.dataset.skillVideo}`;
    iframe.title = player.dataset.videoTitle;
    iframe.allowFullscreen = true;
    player.append(iframe);
  });
});
