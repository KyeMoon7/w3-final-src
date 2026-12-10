import PhotoSwipeLightbox from "photoswipe/lightbox"
import PhotoSwipe from "photoswipe"
import "photoswipe/style.css"



  if (document.querySelector("#gallery")) {
    const lightbox = new PhotoSwipeLightbox({
      gallery: "#gallery",
      children: "a",
      arrowKeys:true,
      pswpModule:PhotoSwipe,
    });

    lightbox.init();
  }

