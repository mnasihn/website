const captions = [
  "yeah that's the one",
  "random.jpg",
  "found this on my desktop",
  "image description: yes",
  "i have no idea what this is",
  "-- this is the image --",
  "confirmed: image exists",
];

const caption = document.getElementById("caption");
if (caption) {
  caption.textContent = captions[Math.floor(Math.random() * captions.length)];
}

const effects = [
  "invert(1) brightness(0.85)",
  "hue-rotate(90deg) saturate(2)",
  "hue-rotate(180deg) saturate(1.5) brightness(0.9)",
  "sepia(1) brightness(0.9)",
  "grayscale(1) contrast(1.4)",
  "invert(1) hue-rotate(45deg) saturate(3)",
  "saturate(0) brightness(1.3) contrast(0.8)",
  "hue-rotate(270deg) saturate(2.5) brightness(0.85)",
  "invert(0.7) sepia(0.5) hue-rotate(120deg)",
  "contrast(2) brightness(0.7) saturate(0.5)",
];

const img = document.getElementById("main-img");
let currentEffect = effects[0];

if (img) {
  img.style.filter = currentEffect;
  img.style.transition = "filter 0.3s";

  img.addEventListener("click", () => {
    let next;
    do { next = effects[Math.floor(Math.random() * effects.length)]; } while (next === currentEffect);
    currentEffect = next;
    img.style.filter = currentEffect;

    if (caption) {
      let idx;
      do { idx = Math.floor(Math.random() * captions.length); } while (captions[idx] === caption.textContent);
      caption.style.opacity = "0";
      setTimeout(() => {
        caption.textContent = captions[idx];
        caption.style.opacity = "1";
      }, 150);
    }
  });

  img.addEventListener("mouseenter", () => {
    img.style.filter = "none";
  });

  img.addEventListener("mouseleave", () => {
    img.style.filter = currentEffect;
  });
}

const emailBtn = document.getElementById("emailBtn");
const emailLabel = document.getElementById("emailLabel");

if (emailBtn) {
  emailBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("thenasihn@gmail.com").then(() => {
      emailBtn.classList.add("copied");
      emailLabel.textContent = "copied!";
      setTimeout(() => {
        emailBtn.classList.remove("copied");
        emailLabel.textContent = "thenasihn@gmail.com";
      }, 2000);
    });
  });
}
