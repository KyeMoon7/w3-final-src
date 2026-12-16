import "./style.css";
import { gsapAnimations } from "./gsap.js";
import "./galerie.js";
import "./contact.js";
import "photoswipe/style.css";

gsapAnimations();

const musique = document.querySelector("#musique");
const btnLecture = document.querySelector("#btn-lecture");

if (btnLecture && musique) {
  let isPlaying = false;

  const setAudioState = (play) => {
    if (play) {
      musique.muted = false;
      musique.volume = 0.4;
      musique
        .play()
        .then(() => {
          isPlaying = true;
          btnLecture.innerHTML = '<span class="icon-headphones"></span>';
        })
        .catch(() => {
          isPlaying = false;
          btnLecture.innerHTML = '<span class="icon-headphone-off"></span>';
        });
    } else {
      musique.pause();
      musique.muted = true;
      isPlaying = false;
      btnLecture.innerHTML = '<span class="icon-headphone-off"></span>';
    }
  };

  setAudioState(localStorage.getItem("musicMuted") === "false");

 
  btnLecture.addEventListener("click", (e) => {
    e.preventDefault();
    const nextState = !isPlaying;
    localStorage.setItem("musicMuted", nextState ? "false" : "true");
    setAudioState(nextState)
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      setAudioState(false)
    } else if (localStorage.getItem("musicMuted") === "false") {
      setAudioState(true)
    }
  });
}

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
