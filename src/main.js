
import './style.css';
import './contact.js';

import Typed from 'typed.js';
import monlogo from './assets/images/logo.png';
import hero from './assets/hero.png';

import { gsapAnimations } from './gsap.js';

const accueil = document.querySelector('#accueil');

if (accueil) {
  accueil.innerHTML = `
    <section class="relative min-h-dvh grid place-items-center overflow-hidden">

      <div class="absolute inset-0 bg-black/50"></div>

      <div class="relative text-center">

        <img src="${monlogo}" alt="Logo" id="hero-image">

        <h1 id="typed-title" class="text-white"></h1>

      </div>

    </section>
  `;

  // Animation GSAP
  gsapAnimations();

  // Animation du texte
  new Typed('#typed-title', {
    strings: [
      "Un jeu de magasinage",
      "Trouverez-vous tout à temps?"
    ],
    typeSpeed: 30,
    backSpeed: 20,
    loop: true
  });

} else {
  console.error("L'élément #accueil est introuvable !");
}
