import "./style.css"; // Importe le fichier CSS qui contient les styles du site.
import "./contact.js"; // Importe le fichier JavaScript qui gère les fonctionnalités du formulaire de contact.

import PhotoSwipeLightbox from "photoswipe/lightbox"; // Importe PhotoSwipe pour créer une galerie d'images avec affichage en plein écran.
import "photoswipe/style.css"; // Importe les styles nécessaires au fonctionnement de PhotoSwipe.

import Typed from "typed.js"; // Importe Typed.js pour créer une animation de texte qui s'écrit automatiquement.
import monlogo from "./assets/images/logo.png"; // Importe l'image du logo pour pouvoir l'utiliser dans le HTML.
import video from "./assets/images/video.mp4"; // Importe la vidéo qui sera affichée en arrière-plan de la page d'accueil.

import { gsapAnimations } from "./gsap.js"; // Importe la fonction qui contient les animations GSAP du site.

const accueil = document.querySelector("#accueil"); // Sélectionne l'élément HTML qui possède l'identifiant "accueil".
const interrupteur = document.querySelector("#theme"); // Sélectionne l'interrupteur qui permet de changer le thème du site.

if (accueil) {
  // Vérifie que l'élément "accueil" existe avant d'exécuter le code suivant.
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

  // Animation du texte avec Typed.js.
  new Typed("#typed-title", {
    // Crée une nouvelle animation sur l'élément qui possède l'identifiant "typed-title".
    strings: ["Un jeu de magasinage", "Trouverez-vous tout à temps?"], // Contient les deux phrases qui seront affichées successivement.
    typeSpeed: 50, // Définit la vitesse à laquelle les lettres apparaissent (en millisecondes).
    backSpeed: 40, // Définit la vitesse à laquelle les lettres disparaissent.
    loop: true, // Permet de recommencer l'animation en boucle après avoir affiché les deux phrases.
  });
}

gsapAnimations(); // Appelle la fonction qui lance les animations GSAP présentes sur la page.

const lightbox = new PhotoSwipeLightbox({
  // Crée une nouvelle instance de PhotoSwipe pour gérer l'affichage des images en grand format.
  gallery: "#gallery", // Indique l'identifiant de la galerie d'images à utiliser.
  children: "a", // Indique que les liens <a> à l'intérieur de la galerie sont les éléments cliquables.
  pswpModule: () => import("photoswipe"), // Importe le module PhotoSwipe lorsque la galerie est ouverte.
});

lightbox.init(); // Initialise PhotoSwipe pour rendre la galerie fonctionnelle.

// Thème
if (interrupteur) {
  // Vérifie que l'interrupteur de changement de thème existe sur la page.
  if (localStorage.getItem("theme") === "dark") {
    // Vérifie si le thème sombre est enregistré dans le stockage local du navigateur.
    interrupteur.checked = true; // Active visuellement l'interrupteur si le thème enregistré est sombre.
  }

  interrupteur.addEventListener("change", () => {
    // Détecte lorsque l'utilisateur active ou désactive l'interrupteur.
    localStorage.setItem("theme", interrupteur.checked ? "dark" : "synthwave"); // Enregistre le thème choisi dans le stockage local : "dark" si l'interrupteur est activé, sinon "synthwave".
  });
}
