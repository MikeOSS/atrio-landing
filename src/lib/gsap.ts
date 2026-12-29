"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
    registered = true;
  }
  return gsap;
}

export { gsap, ScrollTrigger, useGSAP };
