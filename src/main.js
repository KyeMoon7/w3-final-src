import "./style.css";
import { gsapAnimations } from "./gsap.js";
import "./galerie.js";
import "./contact.js";
import "photoswipe/style.css";

gsapAnimations();

const musique = document.querySelector("#musique");
const btnLecture = document.querySelector("#btn-lecture");

if (btnLecture && musique) {
  const isMuted = localStorage.getItem("muted") === "true";

  if (isMuted) {
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-headphone-off"></span>';
  } else {
    musique.play();
    btnLecture.innerHTML = '<span class="icon-headphones"></span>';
    musique.volume = 0.4;
  }
}

btnLecture.addEventListener("click", function lecture() {
  const isMuted = localStorage.getItem("muted") === "true";
  if (!isMuted) {
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-headphone-off"></span>';
    localStorage.setItem("muted", "true");
  } else {
    musique.play();
    btnLecture.innerHTML = '<span class="icon-headphones"></span>';
    localStorage.setItem("muted", "false");
  }
});

document.addEventListener("visibilitychange", () =>{
   const isMuted = localStorage.getItem("muted") === "true";
   if(document.hidden){
    musique.pause();
   }else{
    if(!isMuted){
      musique.play();
    }
   }
})

const interrupteur = document.querySelector(".theme-controller");

// Au chargement, on vérifie le contenu du localStorage
// et on coche le theme controller selon la condition
if (localStorage.getItem("theme") === "dark") {
  interrupteur.checked = true;
}

// Au changement, on sauvegarde
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
