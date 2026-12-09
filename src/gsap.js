import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { SplitText } from "gsap/SplitText";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(
  Draggable,
  SplitText,
  ScrollToPlugin,
  ScrollTrigger,
  MorphSVGPlugin,
  MotionPathPlugin,
);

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

  if (document.querySelector("#hero-wrapper")) {
    intro
      .to("#overlayLeft", {
        xPercent: -200,
        duration: 5,
        ease: "power1.inOut",
      })

      .to(
        "#overlayRight",
        {
          xPercent: 200,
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
  }

  gsap.to("#scroll", {
    autoAlpha: 0,
    ease: "none",
    duration: 1,
    scrollTrigger: {
      trigger: "#hero-wrapper",
      start: "center center",
      pin: true,
      scrub: true,
      pinSpacing: false,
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

  if (document.querySelector("#scroll-bullet")) {
    gsap.set("#bullet", {
      autoAlpha: 0,
      transformOrigin: "50% 50%",
      motionPath: {
        path: "#pathToFollow", // un <path> SVG
        align: "#pathToFollow",
        end: 0,
        alignOrigin: [0, 1],
      },
    });

    gsap.set("#imgLogo", {
      autoAlpha: 0,
    });
  }

  const bulletTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#scroll-bullet",
      start: "top 8%",
      pin: true,
      scrub: true,
    },
  });

  bulletTimeline
    .to("#imgLogo", {
      autoAlpha: 0.65,
      ease: "none",
      duration: 1,
    })

    .to("#bullet", {
      autoAlpha: 1,
      duration: 0.5,
    })
    .to(
      "#bullet",
      {
        autoAlpha: 1,
        duration: 3,
        ease: "none",
        motionPath: {
          start: 0,
          end: 1,
          path: "#pathToFollow",
          align: "#pathToFollow",
          alignOrigin: [0.5, 0, 5],
        },
      },
      ">",
    )

    .to("#bullet", { autoAlpha: 0, duration: 0.5 }, "-=0.5");

  gsap.set(["#addition", "#controls", "#controls-container"], {
    autoAlpha: 0,
  });
  const additional = gsap.timeline();

  if (document.querySelector("#controls")) {
    additional
    
      .fromTo(
        ".key",
        {
          scale: 0,
          autoAlpha: 0,
          transformOrigine: "center center",
        },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: "#controls",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )
      .to("#addition", {
        duration: 0.5,
        scrollTrigger: {
          trigger: "#controls-container",
          start: "top top",
          markers: true,
          scrub: true,
          pin: true,
        },
      });
  }
}
