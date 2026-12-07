import './style.css'
import "./contact.js"

import Typed from 'typed.js';

//import mavideo from "./assets/video-optimise.webm"
import monlogo from "./assets/images/logo.png"

document.querySelector('#accueil').innerHTML = `
<section class="relative min-h-dvh grid place-items-center">
  <video autoplay loop muted playsinline class="absolute inset-0 size-full object-cover">
    <source src="${mavideo}" type="video/webm">
  </video>

  <div class="absolute inset-0 bg-black/50"></div>
  <div class="relative text-center inline-bloc">
    <img src="${monlogo}" alt="">
    <h1 class="text-white">
    Collège Montmorency
    </h1>
  </div>

</section>

`
var typed = new Typed('h1', {
  strings: ["un jeu de magasinage", "Trouverez-vous tout À temps?"],
  typeSpeed: 30
});


