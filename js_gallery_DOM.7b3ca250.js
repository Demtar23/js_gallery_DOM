"use strict";var gallery=document.querySelector(".gallery__list"),largeImg=document.getElementById("largeImg");gallery.addEventListener("click",function(e){e.preventDefault();var t=e.target.closest("a");if(t){var r=t.href;largeImg.setAttribute("src",r)}});
//# sourceMappingURL=js_gallery_DOM.7b3ca250.js.map
