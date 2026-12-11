import gsap from "gsap";

import { SplitText } from "gsap/SplitText";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";

import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(
  SplitText,
  Observer,
  ScrollTrigger,

  MotionPathPlugin,
);

// Accueil
export function gsapAnimations() {
  gsap.set(
    [
      "#blood-brown",
      "#blood-red",
      "#blood-light",
      "#blood-brown-game",
      "#blood-red-game",
      "#blood-light-game",
      "#blood-brown-gallery",
      "#blood-red-gallery",
      "#blood-light-gallery",
      "#blood-brown-contact",
      "#blood-red-contact",
      "#blood-light-contact",
      "#widget",
    ],
    {
      autoAlpha: 0,
      scale: 0,
    },
  );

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

  /*if (document.querySelector("#hero-wrapper")) {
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
  }*/
  const video = document.getElementById("film");


  gsap.to(video, {
    scrollTrigger: {
      trigger: video,
      start: "top center",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const duration = 12;
        video.currentTime = self.progress * duration;
      },
    },
  });
  const bloodTimeline = gsap.timeline({
   
    scrollTrigger: {
      trigger: "#hero-wrapper",
      start: "top top",
      pin: true,
      scrub: true,
      pinSpacing: false,
      markers: true,
    },
  });

  bloodTimeline
    .to("#playInfo", {
      autoAlpha: 0,
      ease: "none",
      duration: 2,
    })
    .to("#blood-brown", {
      scale: 1,
      autoAlpha: 1,
      ease: "none",
      duration: 1,
    })
    .to("#blood-red", {
      scale: 1,
      autoAlpha: 1,
      ease: "none",
      duration: 1,
    })
    .to("#blood-light", {
      scale: 1,
      autoAlpha: 1,
      ease: "none",
      duration: 1,
    })
    .to([ "#scroll", "#blood-light", "#blood-red", "#blood-brown"], {
      delay: 2,
      autoAlpha: 0,
      ease: "none",
      duration: 1,
    })
    .to(["#overlayVid", "#film"], {
      autoAlpha: 0,
      ease: "none",
      duration: 1,
    });

  const sceneTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#imgScroll",
      start: "top top",

      pin: true,
      scrub: true,
    },
  });
  sceneTimeline
    .to("#bg-2 ", {
      autoAlpha: 1,
      ease: "linear",
      duration: 1,
    },">")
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

  // Jeu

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
    const bulletTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#scroll-bullet",
        start: "top 8%",
        pin: true,
        scrub: true,
        pinSpacing: false,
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
      .to("#bullet", { autoAlpha: 0, duration: 0.5 }, "-=0.5")

      .to(
        "#blood-brown-game",
        {
          scale: 1,
          autoAlpha: 1,
          ease: "none",
          duration: 1,
        },
        "-=0.5",
      )
      .to("#blood-red-game", {
        scale: 1,
        autoAlpha: 1,
        ease: "none",
        duration: 1,
      })
      .to("#blood-light-game", {
        scale: 1,
        autoAlpha: 1,
        ease: "none",
        duration: 1,
      })

      .to(
        [
          "#imgLogo",
          "#blood-light-game",
          "#blood-red-game",
          "#blood-brown-game",
          "#description",
        ],
        { autoAlpha: 0, duration: 1 },
      );
  }

  if (document.querySelector("#controls")) {
    gsap.set(["#addition", "#les-controles"], {
      autoAlpha: 0,
    });

    gsap.fromTo(
      ".key",
      {
        scale: 0,
        autoAlpha: 0,
      },
      {
        scale: 1,
        autoAlpha: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.7)",
        transformOrigin: "(0 , 0)",
        scrollTrigger: {
          trigger: "#controls",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      },
    );

    const controlsEndTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#controls-container",
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: true,
        pinSpacing: false,
      },
    });

    controlsEndTimeline

      .to("#les-controles", {
        autoAlpha: 1,
        duration: 1,
      })
      .fromTo(
        "#addition",
        {
          autoAlpha: 0,
          y: 30,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
        },
      )

      .to(
        "#les-controles",
        {
          autoAlpha: 0,
          duration: 1,
          immediateRender: false,
        },
        "+=0.5",
      );
  }

  gsap.set(
    ["#conceptLevels", "#levelOne", "#levelTT", "#levelFour", "#gallery a"],
    {
      autoAlpha: 0,
    },
  );
  const levelsTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".levels",
      start: "top top",
      pin: true,
      scrub: true,
      end: "+=700%",
    },
  });

  gsap.set("#gallery a", {
    y: 30,
  });

  levelsTimeline
    .to("#conceptLevels", {
      autoAlpha: 1,
      duration: 1,
    })
    .to(
      "#conceptLevels",
      {
        autoAlpha: 0,
        duration: 1,
      },
      "+=0.5",
    )
    .to(
      "#levelOne",
      {
        autoAlpha: 1,
        duration: 1,
      },
      "<",
    )
    .to(
      "#levelOne",
      {
        autoAlpha: 0,
        duration: 1,
      },
      "+=0.5",
    )
    .to(
      "#levelTT",
      {
        autoAlpha: 1,
        duration: 1,
      },
      "<",
    )
    .to(
      "#levelTT",
      {
        autoAlpha: 0,
        duration: 1,
      },
      "+=0.5",
    )
    .to(
      "#levelFour",
      {
        autoAlpha: 1,
        duration: 1,
      },
      "<",
    )
    .to(
      "#levelFour",
      {
        autoAlpha: 0,
        duration: 1,
      },
      "+=0.5",
    )
    .to("#gallery a", {
      y: 0,
      stagger: 0.4,
      autoAlpha: 1,
      duration: 1,
    })
    .to(
      "#blood-brown-gallery",
      {
        scale: 1,
        autoAlpha: 1,
        ease: "none",
        duration: 1,
      },
      "+=0.5",
    )
    .to(
      "#blood-red-gallery",
      {
        scale: 1,
        autoAlpha: 1,
        ease: "none",
        duration: 1,
      },
      "+=0.5",
    )
    .to(
      "#blood-light-gallery",
      {
        scale: 1,
        autoAlpha: 1,
        ease: "none",
        duration: 1,
      },
      "+=0.5",
    );

  if (document.querySelector("#bloodContact")) {
    gsap.set(
      ["#blood-brown-contact", "#blood-red-contact", "#blood-light-contact"],
      {
        autoAlpha: 0,
        scale: 0,
      },
    );
    const contactTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#bloodContact",
        start: "top top",
        pin: true,
        scrub: true,
      },
    });

    contactTimeline
      .to("#blood-brown-contact", {
        scale: 1,
        autoAlpha: 1,
        ease: "none",
        duration: 1,
      })
      .to(
        "#blood-red-contact",
        {
          scale: 1,
          autoAlpha: 1,
          ease: "none",
          duration: 1,
        },
        "+=0.5",
      )
      .to(
        "#blood-light-contact",
        {
          scale: 1,
          autoAlpha: 1,
          ease: "none",
          duration: 1,
        },
        "+=0.5",
      );
  }

  const txt = SplitText.create("#cta", { type: "chars" });

  gsap.from(txt.chars, {
    y: -100,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(2)",
    stagger: 0.05, // 👈 une lettre après l'autre
  });
}
