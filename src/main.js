import './style.css'
import { setupCounter } from './counter.js'
import '@fontsource/berkshire-swash'
import "./gsap.js"


const musique = document.querySelector("#musique")
const btnLecture = document.querySelector("#btn-lecture")
const video = document.querySelector("#film")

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
video.addEventListener("play", function () {
  if (!musique.paused) {
    musique.pause();
    btnLecture.innerHTML = '<span class="icon-headphones"></span>';
  } 
})

video.addEventListener("pause", function () {
  if (musique.paused) {
   musique.play();
    btnLecture.innerHTML = '<span class="icon-headphone-off"></span>';
    musique.volume = 0.4;
  } 
})
setupCounter(document.querySelector('#counter'))
