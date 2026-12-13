import "./style.css";
import { gsapAnimations } from "./gsap.js";
import "./galerie.js"
import "./contact.js"
import "photoswipe/style.css";

gsapAnimations();


const musique = document.querySelector("#musique");
const btnLecture = document.querySelector("#btn-lecture");



if(btnLecture){
btnLecture.addEventListener("click", function lecture() {
  if (!musique.paused) {
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-headphone-off"></span>';
  } else {
    musique.play();
    btnLecture.innerHTML = '<span class="icon-headphones"></span>';
    musique.volume = 0.4;
  }
});



}