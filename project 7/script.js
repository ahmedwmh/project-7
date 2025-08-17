document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);


  
  const stickySection = document.querySelector(".sticky");
  const stickyHeader = document.querySelector(".sticky-header");
  const cards = document.querySelectorAll(".card");
  
  
const transform = [
    [
      [10, 50, -10, 10], // y 
      [20, -10, -45, 20], //rotation
    ],
    [
      [0, 47.5, -10, 15],// y 
      [-25, 15, -45, 30],//rotation
    ],
    [
      [0, 52.5, -10, 5],// y 
      [15, -5, -40, 60],//rotation
    ],
    [
      [0, 50, 30, -80],// y 
      [20, -10, 60, 5],//rotation
    ],
    [
      [0, 55, -15, 30],// y 
      [25, -15, 60, 95],//rotation
    ],


];



});
