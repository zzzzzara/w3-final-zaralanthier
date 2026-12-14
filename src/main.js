
import "./style.css";
import "./contact.js";

import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";

import Typed from "typed.js";
import monlogo from "./assets/images/logo.png";
import video from "./assets/images/video.mp4";

import { gsapAnimations } from "./gsap.js";

const accueil = document.querySelector("#accueil");
const interrupteur = document.querySelector("#theme");

if (accueil) {
  accueil.innerHTML = `
  <section
    class="relative grid min-h-dvh place-items-center overflow-hidden bg-black"
  >
    <video
      autoplay
      muted
      loop
      playsinline
      class="absolute inset-0 h-full w-full object-cover"
    >
      <source src="${video}" type="video/mp4">
    </video>

    <div class="absolute inset-0 bg-black/50"></div>

    <div class="relative z-10 px-8 text-center">
      <img
        src="${monlogo}"
        alt="Logo"
        id="hero-image"
        class="mx-auto mb-8 h-auto w-64 sm:w-80 lg:w-96"
      >
      <h1
        id="typed-title"
        class="text-4xl text-white sm:text-6xl lg:text-7xl"
      ></h1>
    </div>
  </section>
`;

  new Typed("#typed-title", {
    strings: ["Un jeu de magasinage", "Trouverez-vous tout à temps?"],
    typeSpeed: 50,
    backSpeed: 40,
    loop: true,
  });
}

// Animations GSAP
gsapAnimations();

const lightbox = new PhotoSwipeLightbox({
  gallery: "#gallery",
  children: "a",
  pswpModule: () => import("photoswipe"),
});

lightbox.init();

// Thème
if (interrupteur) {
  if (localStorage.getItem("theme") === "dark") {
    interrupteur.checked = true;
  }

  interrupteur.addEventListener("change", () => {
    localStorage.setItem(
      "theme",
      interrupteur.checked ? "dark" : "synthwave",
    );
  });
}
