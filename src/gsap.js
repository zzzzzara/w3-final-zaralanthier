import gsap from "gsap"

export function gsapAnimations() {



import gsap from "gsap";

export function gsapAnimations() {
  gsap.fromTo(
    "#hero-image",
    {
      scale: 3,
      opacity: 0,
    },
    {
      scale: 1,
      opacity: 1,
      duration: 2,
      ease: "power3.out",
      delay: 0.3,
    }
  );
}


}

