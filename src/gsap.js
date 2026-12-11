import { gsap } from "gsap"; // Importe GSAP, une bibliothèque JavaScript qui permet de créer des animations.
import { ScrollTrigger } from "gsap/ScrollTrigger"; // Importe ScrollTrigger, une extension de GSAP qui permet de déclencher des animations selon le défilement de la page.
import musique from "./assets/audio/ambiance.mp3";

gsap.registerPlugin(ScrollTrigger); // Enregistre l'extension ScrollTrigger pour pouvoir l'utiliser avec GSAP.

export function gsapAnimations() {
  // Crée et exporte une fonction qui regroupe toutes les animations du site.

  // =========================
  // HERO (logo)
  // =========================
  const image = document.querySelector("#hero-image"); // Sélectionne le logo de la page d'accueil grâce à son identifiant.

  if (image) {
    // Vérifie que le logo existe avant de lancer son animation.
    gsap.fromTo(
      image, // Indique l'élément HTML à animer.
      { scale: 3, opacity: 0 }, // Définit l'état initial : le logo est trois fois plus grand que sa taille normale et complètement transparent.
      { scale: 1, opacity: 1, duration: 2, ease: "power3.out" }, // Définit l'état final : le logo retrouve sa taille normale et devient visible en 2 secondes avec un ralentissement progressif.
    );
  }

  // =========================
  // CARTES
  // =========================
  if (document.querySelector(".cartes-grid")) {
    // Vérifie que la section contenant les cartes existe sur la page.
    gsap.fromTo(
      ".carte", // Sélectionne tous les éléments qui possèdent la classe "carte".
      { y: 100, opacity: 0 }, // Définit l'état initial : les cartes sont décalées de 100 pixels vers le bas et invisibles.
      {
        y: 0, // Déplace les cartes jusqu'à leur position normale.
        opacity: 1, // Rend les cartes complètement visibles.
        duration: 1, // Définit la durée de l'animation à 1 seconde.
        stagger: 0.8, // Espace le début de l'animation de chaque carte de 0,8 seconde.
        ease: "none", // Utilise une progression constante sans accélération ni ralentissement.
        scrollTrigger: {
          // Permet de contrôler l'animation en fonction du défilement de la page.
          trigger: ".cartes-grid", // Définit la section des cartes comme élément qui déclenche l'animation.
          start: "top 85%", // Commence l'animation lorsque le haut de la section atteint 85 % de la hauteur de l'écran.
          end: "top 35%", // Termine l'animation lorsque le haut de la section atteint 35 % de la hauteur de l'écran.
          scrub: 1, // Lie la progression de l'animation au défilement avec un léger délai de suivi d'une seconde.
        },
      },
    );
  }

  // =========================
  // PARCOURS (timeline épinglée)
  // =========================
  if (document.querySelector("#parcours")) {
    // Vérifie que la section du parcours existe sur la page.
    gsap.set(".parcours-item", { opacity: 0, y: 15 }); // Place tous les éléments du parcours dans leur état initial : invisibles et décalés de 15 pixels vers le bas.

    const maTL = gsap.timeline({
      // Crée une timeline qui permet d'organiser plusieurs animations dans un ordre précis.
      defaults: { ease: "none" }, // Applique une progression constante à toutes les animations de la timeline, sauf si une autre valeur est précisée.
      scrollTrigger: {
        // Configure le déclenchement de la timeline selon le défilement de la page.
        trigger: "#parcours", // Définit la section du parcours comme point de référence pour déclencher les animations.
        start: "top top", // Commence lorsque le haut de la section atteint le haut de l'écran.
        end: "+=1800", // Définit une distance de défilement de 1800 pixels pour réaliser toutes les animations.
        scrub: 1, // Lie la progression de la timeline au défilement de la page avec un délai de suivi d'une seconde.
        pin: ".parcours-pin", // Épingle l'élément qui possède la classe "parcours-pin" pendant le déroulement de l'animation.
      },
    });

    [1, 2, 3].forEach((niveau) => {
      // Parcourt les trois niveaux du parcours : 1, 2 et 3.
      maTL.to("#barre-remplissage", {
        // Ajoute une animation à la timeline pour modifier la largeur de la barre de progression.
        attr: { width: niveau * 300 }, // Modifie progressivement l'attribut width de la barre : 300, 600 puis 900 pixels selon le niveau.
        duration: 1, // Définit la durée de cette étape de l'animation dans la timeline.
      });

      maTL.to(
        `.niveau-${niveau} .parcours-item`, // Sélectionne les éléments du parcours appartenant au niveau actuel.
        {
          opacity: 1, // Rend les éléments visibles.
          y: 0, // Ramène les éléments à leur position verticale normale.
          stagger: 0.15, // Fait apparaître les éléments un après l'autre avec un intervalle de 0,15 seconde.
          duration: 0.5, // Définit la durée de l'animation d'apparition.
          ease: "power2.out", // Ajoute un ralentissement progressif à la fin de l'animation.
        },
        "<", // Lance cette animation en même temps que l'animation précédente de la barre de progression.
      );
    });
  }
}

  // =========================
  // MUSIQUE DE FOND
  // =========================
const audio = new Audio(musique);
audio.loop = true;

const boutonMusique = document.querySelector("#bouton-musique");
const musiqueActive = localStorage.getItem("musiqueActive") === "true";
const positionMusique = Number(sessionStorage.getItem("positionMusique") || 0);

// La case suit l'état réel de la musique (coché = icône "son", décoché = icône "muet")
function majBouton() {
  if (boutonMusique) {
    boutonMusique.checked = !audio.paused;
  }
}

audio.addEventListener("play", majBouton);
audio.addEventListener("pause", majBouton);
majBouton();

audio.addEventListener("loadedmetadata", () => {
  if (positionMusique < audio.duration) {
    audio.currentTime = positionMusique;
  }

  if (musiqueActive) {
    audio.play().catch(() => {});
  }
});

// "change" et non "click", car c'est une case à cocher
if (boutonMusique) {
  boutonMusique.addEventListener("change", () => {
    if (boutonMusique.checked) {
      localStorage.setItem("musiqueActive", "true");
      audio.play().catch(() => {
        boutonMusique.checked = false;
      });
    } else {
      localStorage.setItem("musiqueActive", "false");
      audio.pause();
    }
  });
}

const sauvegarderPosition = () => {
  if (!audio.paused) {
    sessionStorage.setItem("positionMusique", audio.currentTime);
  }
};

setInterval(sauvegarderPosition, 500);
window.addEventListener("pagehide", sauvegarderPosition);