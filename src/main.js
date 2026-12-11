import "./style.css";
import { gsapAnimations } from "./gsap.js";
import "./galerie.js"
import "./contact.js"
import "photoswipe/style.css";

gsapAnimations();


const musique = document.querySelector("#musique");
const btnLecture = document.querySelector("#btn-lecture");
const video = document.querySelector("#film");
const btnglitch = document.querySelector("#btn-glitch");
const glitch = document.querySelector("#glitch")

if(btnglitch){
btnLecture.addEventListener("click", function lecture() {
  if (!musique.paused) {
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-headphones"></span>';
  } else {
    musique.play();
    btnLecture.innerHTML = '<span class="icon-headphone-off"></span>';
    musique.volume = 0.4;
  }
});
/*video.addEventListener("play", function () {
  if (!musique.paused) {
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-headphones"></span>';
  }
});

video.addEventListener("pause", function () {
  if (musique.paused) {
    musique.play();
    btnLecture.innerHTML = '<span class="icon-headphone-off"></span>';
    musique.volume = 0.4;
  }
});*/

btnglitch.addEventListener("click", function glitchSound() {
    glitch.play();
    glitch.currentTime = 0;
})

}