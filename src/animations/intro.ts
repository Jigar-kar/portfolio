import gsap from "gsap";
import { mouse } from "../three/objects/room/mouse";
import { isFeatureEnabled } from "../utils/features";

import { introCameraOffset } from "./scenes";
let motion: gsap.MatchMedia | undefined;

const play = () => {
  if (isFeatureEnabled("introWave")) mouse.enabled.value = true;
  if (window.scrollY > 1 || window.location.pathname !== "/") return;

  motion = gsap.matchMedia();
  motion.add("(prefers-reduced-motion: no-preference)", () => {
    const timeline = gsap.timeline();
    timeline.fromTo(introCameraOffset, { value: 1 }, { value: 0, duration: 1.35, ease: "power2.out" });
    timeline.from(".hero-role, .hero-title, .hero-stack, .hero-content-button", {
      y: 12,
      opacity: 0,
      duration: 0.48,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "transform,opacity",
    }, 0.08);
    return () => { introCameraOffset.value = 0; };
  });
};

const destroy = () => {
  motion?.revert();
  motion = undefined;
  introCameraOffset.value = 0;
};

export const intro = { play, destroy };
