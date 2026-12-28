/** Page transition: a subtle lift on arrival. Content stays visible and accessible from the first frame. */
import { gsap, prefersReducedMotion } from "./gsap.js";

export function pageEnter(el) {
  if (!el || prefersReducedMotion()) return null;
  return gsap.fromTo(
    el,
    { y: 10 },
    { y: 0, duration: 0.4, ease: "power2.out", clearProps: "transform" }
  );
}
