const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("open");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const signalField = document.querySelector(".hero-art");
const canTrackPointer = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;

if (canTrackPointer) {
  signalField.addEventListener("pointermove", (event) => {
    const bounds = signalField.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 34;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 26;
    signalField.style.setProperty("--pointer-x", `${x.toFixed(1)}px`);
    signalField.style.setProperty("--pointer-y", `${y.toFixed(1)}px`);
  });

  signalField.addEventListener("pointerleave", () => {
    signalField.style.setProperty("--pointer-x", "0px");
    signalField.style.setProperty("--pointer-y", "0px");
  });
}
