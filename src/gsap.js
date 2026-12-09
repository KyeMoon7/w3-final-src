import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { SplitText } from "gsap/SplitText";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Draggable, SplitText, ScrollToPlugin, ScrollTrigger);

export function gsapAnimations() {
  gsap.set(["#bg-2", "#imgOne", "#imgTwo"], {
    autoAlpha: 0,
  });

  const lockScroll = Observer.create({
    type: "wheel,touch,scroll",
    preventDefault: true,
  });

  const intro = gsap.timeline({
    onComplete: () => {
      lockScroll.kill();
    },
  });
  intro
    .to("#overlayLeft", {
      x: -1000,
      duration: 5,
      ease: "power1.inOut",
    })

    .to(
      "#overlayRight",
      {
        x: 1000,
        duration: 5,
        ease: "power1.inOut",
      },
      "<",
    )

    .to(
      "#background",
      {
        scale: 1.02,
        duration: 2,
        ease: "power1.inOut",
      },
      "<",
    )

    .to(["#overlayRight", "#overlayLeft"], {
      display: "none",
    })

    .to(
      "#background",
      {
        autoAlpha: 0,
        duration: 1,
        ease: "power1.inOut",
      },
      ">",
    );

  gsap.to("#scroll", {
    autoAlpha: 0,
    ease: "none",
    duration: 1,
    scrollTrigger: {
      trigger: "#hero-wrapper",
      start: "center center",
      pin: true,
      scrub: true,
      pinSpacing:false,
    },
  });

  const sceneTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#imgScroll",
      start: "top top",
      end: "+=200%",
      pin: true,
      scrub: true,
    },
  });
  sceneTimeline
    .to("#bg-2 ", {
      autoAlpha: 1,
      ease: "linear",
      duration: 1,
    })
    .to("#imgOne", {
      autoAlpha: 1,
      duration: 1,
      yPercent: 10,
      ease: "none",
    })
    .to(
      "#imgTwo",
      {
        autoAlpha: 1,
        duration: 1,
        yPercent: -10,
        ease: "none",
      },
      "<",
    );
}
