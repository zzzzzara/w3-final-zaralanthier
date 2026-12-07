
import gsap from "gsap";

export function gsapAnimations() {
  const image = document.querySelector("#hero-image");

  if (!image) {
    console.error("Image #hero-image introuvable");
    return;
  }

  gsap.fromTo(
    image,
    {
      scale: 3,
      opacity: 0
    },
    {
      scale: 1,
      opacity: 1,
      duration: 2,
      ease: "power3.out"
    }
  );
}

