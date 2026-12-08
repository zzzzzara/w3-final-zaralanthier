
import './style.css';
import './contact.js';

import Typed from 'typed.js';
import monlogo from './assets/images/logo.png';
import hero from './assets/hero.png';

import { gsapAnimations } from './gsap.js';

const accueil = document.querySelector('#accueil');

if (accueil) {
  accueil.innerHTML = `
    <section
      class="relative grid min-h-dvh place-items-center overflow-hidden bg-cover bg-center"
      style="background-image: url('${hero}')"
    >

      <div class="absolute inset-0 bg-black/50"></div>

      <div class="relative px-8 text-center">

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
  new Typed('#typed-title', {
    strings: [
      "Un jeu de magasinage",
      "Trouverez-vous tout à temps?"
    ],
    typeSpeed: 50,
    backSpeed: 40,
    loop: true
  });

} else {
  console.error("L'élément #accueil est introuvable !");
}
