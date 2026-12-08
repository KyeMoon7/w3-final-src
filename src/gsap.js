import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import { SplitText } from "gsap/SplitText"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(Draggable, SplitText, ScrollToPlugin, ScrollTrigger)


export function gsapAnimations() {

    gsap.timeline()
        .to("#overlayLeft", {
            x: -1000,
            duration: 5,
            ease: "power1.inOut",
        })

        .to("#overlayRight", {
            x: 1000,
            duration: 5,
            ease: "power1.inOut",
        }, "<")



        .to("#black", {
            autoAlpha: 0,
            duration: 7
        }, "<")
        .to("#background", {
            scale: 1.05,
            duration: 5,
            ease: "power1.inOut"
        }, "<")
        .to("#overlayRight", {
            display: "none"
        })
        .to("#background", {
            scale: 1,
            autoAlpha: 0,
            duration: 1,
            ease: "power1.inOut"
        })
}