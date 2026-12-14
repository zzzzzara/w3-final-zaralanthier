
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import musique from "./assets/audio/ambiance.mp3";

// Enregistrement des plugins GSAP
gsap.registerPlugin(ScrollTrigger, SplitText);


// ==================================================
// ANIMATIONS GSAP
// ==================================================

export function gsapAnimations() {

  // =========================
  // HERO (logo)
  // =========================

  const image = document.querySelector("#hero-image");  //va chercher l'image du hero

  if (image) { // "if" vérifie si l'élément est dans la page car un gsap.js pour 3 pages html
    gsap.fromTo( // définit l'état initial et la destination dans la même commande
      image,
      { scale: 3, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 2,
        ease: "power3.out",
      },
    );
  }


  // =========================
  // CARTES
  // =========================

  if (document.querySelector(".cartes-grid")) {
    gsap.fromTo(
      ".carte",
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.8,
        ease: "none",
        scrollTrigger: {
          trigger: ".cartes-grid",
          start: "top 85%", //animation débute quand haut de l'élément atteint 85 % de la hauteur de l'écran.
          end: "top 35%", // animation termine quand haut de l'élément atteint 35 % de la hauteur de l'écran.
          scrub: 1, // On rembobine en remontant
        },
      },
    );
  }


  // =========================
  // PARCOURS (timeline épinglée)
  // =========================

  if (document.querySelector("#parcours")) {

    gsap.set(".parcours-item", { //état initial de tous les éléments du parcours
      opacity: 0,
      y: 15,
    });

    const maTL = gsap.timeline({
      defaults: { ease: "none" }, // progression constante de toutes les animations par défaut
      scrollTrigger: {
        trigger: "#parcours", // définit la section du parcours comme élément qui déclenche l'animation
        start: "top top",
        end: "+=1800", //distance de défilement de 1800 pixels
        scrub: 1,
        pin: ".parcours-pin", //élément épinglé au défilement
      },
    });

    [1, 2, 3].forEach((niveau) => { //créer les niveaux 1,2 et 3 ; va exécuter le code suivant avec niveau = 1, une deuxième fois avec niveau = 2 et une troisième fois avec niveau = 3

      maTL.to("#barre-remplissage", {   // ajoute une animation à la timeline pour modifier la largeur de la barre de progression.
        attr: { width: niveau * 300 },  // modifie progressivement le width de la barre : 300 pixels au niveau 1, 600 au niveau 2 et 900 au niveau 3
        duration: 1,
      });

      maTL.to(
        `.niveau-${niveau} .parcours-item`, // sélectionne les éléments avec la classe "parcours-item" dans le niveau actuel.
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.5,
          ease: "power2.out",
        },
        "<", // lance l'animation des éléments en même temps que l'animation de la barre de progression
      );

    });
  }


  // =========================
  // TEXTE ANIMÉ (SplitText)
  // =========================

const texte = document.querySelector(".texte-anime");

  if (texte) {

    const split = new SplitText(texte, {
      type: "lines",
      linesClass: "ligne",
    });

    gsap.from(split.lines, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",

      scrollTrigger: {
        trigger: texte,
        start: "top 85%",
        toggleActions: "play none none none",  //l’animation se joue seulement lorsque l’élément entre dans la zone trigerred et ne rejoue pas en remmontant
      },
    });

  }

}


// ==================================================
// MUSIQUE DE FOND
// ==================================================

const audio = new Audio(musique); // crée le lecteur audio avec le fichier de musique
audio.loop = true; 

const boutonMusique = document.querySelector("#bouton-musique"); 

const musiqueActive = localStorage.getItem("musiqueActive") === "true"; // récupère l'état de la musique !même après avoir fermé le navigateur!
const positionMusique = Number(sessionStorage.getItem("positionMusique") || 0); // récupère la dernière position de lecture !pendant la session de navigation!


// Met à jour le bouton selon l'état de la musique.
function majBouton() {
  if (boutonMusique) {
    boutonMusique.checked = !audio.paused; // Coche si la musique joue, décoche si elle est en pause.
  }
}

// Met à jour le bouton lorsque l'état de la musique change.
audio.addEventListener("play", majBouton);
audio.addEventListener("pause", majBouton);


// Attend le chargement des informations audio avant de reprendre la lecture.
audio.addEventListener("loadedmetadata", () => {

  if (positionMusique < audio.duration) {
    audio.currentTime = positionMusique; // Reprend à la dernière position.
  }

  if (musiqueActive) {
    audio.play().catch(() => {}); // Relance la musique si elle était activée.
  }

});


// Active ou désactive la musique avec le bouton.
if (boutonMusique) {
  boutonMusique.addEventListener("change", () => {

    localStorage.setItem("musiqueActive", boutonMusique.checked); // Enregistre l'état du bouton.

    if (boutonMusique.checked) {
      audio.play().catch(() => {
        boutonMusique.checked = false;
      });
    } else {
      audio.pause();
    }

  });
}


// Sauvegarde la position de lecture toutes les 500 ms et lorsque l'utilisateur quitte la page.
function sauvegarderPosition() {
  if (!audio.paused) {
    sessionStorage.setItem("positionMusique", audio.currentTime);
  }
}

setInterval(sauvegarderPosition, 500);
window.addEventListener("pagehide", sauvegarderPosition);
