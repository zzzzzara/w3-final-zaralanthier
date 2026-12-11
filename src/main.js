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

    <!-- Vidéo en arrière-plan -->
    <video
      autoplay
      muted
      loop
      playsinline
      class="absolute inset-0 h-full w-full object-cover"
    >
      <source src="${video}" type="video/mp4">
    </video>

    <!-- Voile sombre -->
    <div class="absolute inset-0 bg-black/50"></div>

    <!-- Contenu -->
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
  // Animation GSAP
  gsapAnimations();

  // Animation du texte
  new Typed("#typed-title", {
    strings: ["Un jeu de magasinage", "Trouverez-vous tout à temps?"],
    typeSpeed: 50,
    backSpeed: 40,
    loop: true,
  });
} else {
  console.error("L'élément #accueil est introuvable !");
}

const lightbox = new PhotoSwipeLightbox({
  gallery: "#gallery",
  children: "a",
  pswpModule: () => import("photoswipe"),
});

lightbox.init();

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(
  ".carte",
  {
    y: 100,
    opacity: 0,
  },
  {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.8,
    ease: "none",

    scrollTrigger: {
      trigger: ".cartes-grid",
      start: "top 85%",
      end: "top 35%",
      scrub: 1,
    },
  },
);

gsap.registerPlugin(ScrollTrigger);

// État initial des pastilles
gsap.set(".parcours-item", {
  opacity: 0,
  y: 15,
});

// CRÉATION DE LA TIMELINE
let maTL = gsap.timeline({
  defaults: {
    ease: "none",
  },

  scrollTrigger: {
    trigger: "#parcours",
    start: "top top",
    end: "+=1800",
    scrub: 1,
    pin: ".parcours-pin",
  },
});

// ==========================
// NIVEAU 1
// ==========================

maTL.to("#barre-remplissage", {
  attr: { width: 300 },
  duration: 1,
});

maTL.to(
  ".niveau-1 .parcours-item",
  {
    opacity: 1,
    y: 0,
    stagger: 0.15,
    duration: 0.5,
    ease: "power2.out",
  },
  "<",
);

// ==========================
// NIVEAU 2
// ==========================

maTL.to("#barre-remplissage", {
  attr: { width: 600 },
  duration: 1,
});

maTL.to(
  ".niveau-2 .parcours-item",
  {
    opacity: 1,
    y: 0,
    stagger: 0.15,
    duration: 0.5,
    ease: "power2.out",
  },
  "<",
);

// ==========================
// NIVEAU 3
// ==========================

maTL.to("#barre-remplissage", {
  attr: { width: 900 },
  duration: 1,
});

maTL.to(
  ".niveau-3 .parcours-item",
  {
    opacity: 1,
    y: 0,
    stagger: 0.15,
    duration: 0.5,
    ease: "power2.out",
  },
  "<",
);



if (localStorage.getItem("theme") === "dark") {
  interrupteur.checked = true;
}

// Au changement, on sauvegarde
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "synthwave");
  }
});