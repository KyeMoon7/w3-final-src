import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(
  SplitText,
  Observer,
  ScrollTrigger,
  DrawSVGPlugin,
  MotionPathPlugin,
);

// Accueil
export function gsapAnimations() {
  if (document.querySelector("#hero-wrapper")) {
    const lockScroll = Observer.create({
      type: "wheel,touch,scroll",
      preventDefault: true,
    });

    const video = document.getElementById("film");
    const musique = document.querySelector("#musique");
    const intro = gsap.timeline({
      onComplete: () => {
        lockScroll.kill();
      },
    });
    gsap.set(["#imgOne", "#imgTwo"], {
      autoAlpha: 0,
    });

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
          duration: 1,
          ease: "power1.inOut",
        },
        "<",
      )
      .fromTo(
        "#logoToDraw",
        { drawSVG: "0%", visibility: "visible" },
        { delay: 1.5, drawSVG: "100%", duration: 3, ease: "power2.inOut" },
        "<",
      )
      .to(
        "#logoToDraw",
        {
          opacity: 0.4,
          duration: 0.15,
          repeat: 3,
          yoyo: true,
          ease: "none",
        },
        ">",
      )
      .to("#logoToDraw", {
        delay: 0.5,
        opacity: 0.4,
        duration: 0.15,
        repeat: 3,
        yoyo: true,
        ease: "none",
      })
      .to(
        "#logoToDraw",
        { delay: 1, drawSVG: "0%", duration: 3, ease: "power2.inOut" },
        "<",
      )
      .to(["#overlayRight", "#overlayLeft", "#logoPath"], {
        display: "none",
      })

      .to(
        "#background",
        {
          autoAlpha: 0,
          duration: 1,
          ease: "power1.inOut",
          onComplete: () => {
            if (!musique.play()) {
              musique.play();
            }
          },
        },
        ">",
      )
      .to(
        video,
        {
          display: "block",
        },
        "<",
      );

    gsap.to("#arrowDown", {
      y: 15,
      duration: 0.5,
      yoyo: true,
      ease: "power2.in",
      repeat: -1,
    });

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
    gsap.set("#bg-2", {
      maskImage: "linear-gradiant(to right, black 40%, transparent 60%)",
      webkitMaskImage: "linear-gradient(to right, black 40%, transparent 60%)",
      maskSize: "250% 100%",
      webkitMaskSize: "250% 100%",
      maskPosition: "100% 0%",
      maskRepeat: "no-repeat",
      webkitMaskRepeat: "no-repeat",
    });

    gsap.to(["#scroll", "#playInfo"], {
      scale: 0.95,
      autoAlpha: 0,
      ease: "none",
      duration: 1,
      scrollTrigger: {
        trigger: "#hero-wrapper",
        start: "top top",
        pin: true,
        scrub: true,
        pinSpacing: false,
        end: "+=200%",
      },
    });

    gsap.set("#footerAccueil", { yPercent: 100 });

    const imgtimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#imgScroll",
        start: "top top",
        pin: true,
        scrub: true,
        end: "+=3000",
        pinSpacing: true,
      },
    });
    imgtimeline
      .to("#bg-2", {
        maskPosition: "0% 0%",
        webkitMaskPosition: "0% 0%",
        duration: 1,
        ease: "power2.out",
      })
      .to("#imgOne", {
        delay: 1,
        autoAlpha: 1,
        duration: 1,
        yPercent: 5,
        ease: "none",
      })
      .to("#imgTwo", {
        autoAlpha: 1,
        duration: 1,
        yPercent: -5,
        ease: "none",
      })

      .to("#footerAccueil", {
        yPercent: 0,
        duration: 1.5,
        ease: "power2.out",
      });
  }
  // Jeu

  if (document.querySelector("#scroll-bullet")) {
    gsap.set("#bloodSmall", {
      autoAlpha: 0,
      transformOrigin: "0% 50%",
      scale: 0,
      motionPath: {
        path: "#pathToFollow",
        align: "#pathToFollow",
        alignOrigin: [0, 0.5],
        start: 0.5,
        end: 0.5,
      },
    });
    gsap.set("#bloodBig", {
      autoAlpha: 0,
      transformOrigin: "50% 50%",
      scale: 0,
      motionPath: {
        path: "#pathToFollow",
        align: "#pathToFollow",
        alignOrigin: [0, 0.5],
        start: 0.5,
        end: 0.5,
      },
    });

    gsap.set(["#splatter", "#splatter2"], {
      autoAlpha: 0,
      transformOrigin: "50% 50%",
      scale: 0,
      motionPath: {
        path: "#pathToFollow",
        align: "#pathToFollow",
        alignOrigin: [0.5, 0.5],
        start: 0.75,
        end: 0.75,
      },
    });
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

    gsap.set(["#imgLogo", "#redOverlay"], {
      autoAlpha: 0,
    });
    const bulletTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#scroll-bullet",
        start: "top top",
        pin: true,
        scrub: true,
        pinSpacing: false,
      },
    });

    bulletTimeline

      .to("#imgLogo", {
        autoAlpha: 1,
        ease: "none",
        duration: 1,
      })
      .to("#description", {
        autoAlpha: 0,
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

      .to(
        "#bloodSmall",
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
        },
        "<50%",
      )

      .to(
        "#bloodBig",
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "<57%",
      )
      .to(
        "#splatter",
        {
          rotationZ: 180,
          xPercent: 5,
          autoAlpha: 0.5,
          scale: 0.5,
          duration: 0.8,
          ease: "back.out(1)",
        },
        "<57%",
      )
      .to(
        "#splatter2",
        {
          xPercent: 5,
          autoAlpha: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1)",
        },
        ">",
      )
      .to(["#bloodSmall", "#bloodBig"], {
        scale: 1.5,
        xPercent: 3,
        autoAlpha: 0,
        duration: 1,
        ease: "back.out(1.7)",
      })

      .to("#bullet", { autoAlpha: 0, duration: 0.5 }, "<-=1")
      .to(
        "#redOverlay",
        {
          autoAlpha: 0.8,
          duration: 2,
          ease: "none",
        },
        "-=3",
      )

      .to(["#imgLogo", "#redOverlay", "#splatter", "#splatter2"], {
        delay: 1,
        autoAlpha: 0,
        duration: 1.5,
      });

    const controlsEndTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#controls-container",
        start: "top top",
        pinSpacing: false,
        pin: true,
        scrub: true,
      },
    });

    controlsEndTimeline

      .fromTo(
        "#addition",
        {
          autoAlpha: 0,
          scale: 0.9,
        },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.5,
        },
      )

      .to(
        "#addition",
        {
          autoAlpha: 0,
          duration: 1,
        },
        "+=1",
      );

    gsap.set(
      ["#conceptLevels", "#levelOne", "#levelTT", "#levelFour", "#gallery a"],
      {
        autoAlpha: 0,
      },
    );
    gsap.set("#gallery a", {
      y: 30,
    });
    gsap.set("#footerJeu", { yPercent: 100 });

    const levelsTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".levels",
        start: "top top",
        pin: true,
        scrub: true,
        end: "+=700%",
      },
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
        yPercent: -35,
        stagger: 0.4,
        autoAlpha: 1,
        duration: 1,
      })

      .to(
        "#footerJeu",
        {
          yPercent: 0,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.5",
      );



    /*     let mm = gsap.matchMedia();
    mm.add("(max-width:767px)", () => {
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
          yPercent: -60,
          stagger: 0.4,
          autoAlpha: 1,
          duration: 1,
        })

        .to(
          "#footerJeu",
          {
            yPercent: 0,
            duration: 1,
            ease: "power2.out",
          },
          "-=0.5",
        );
    });

    mm.add("(min-width:768px)", () => {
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
        .to(
          "#gallery a",
          {
            yPercent: -30,
            stagger: 0.4,
            autoAlpha: 1,
            duration: 3,
          },
          ">",
        )
        .to(
          "#footerJeu",
          {
            yPercent: 0,
            duration: 1,
            ease: "power2.out",
          },
          "-=0.5",
        );
    });*/
  }

  if (document.querySelector("#bloodContact")) {
    const txt = SplitText.create("#cta", { type: "chars" });

    gsap.from(txt.chars, {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(2)",
      stagger: 0.05, // 👈 une lettre après l'autre
    });
  }
}
