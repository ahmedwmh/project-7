document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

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

const tl = gsap.timeline({
  scrollTrigger:{
    trigger:stickySection,
    start:"top top",
    markers:true,
    scrub:1,
    pin:true,
  }
});

const animation = stickyHeader.offsetWidth - window.innerWidth;
tl.to(stickyHeader,{x:-animation,ease:"none"},0)

cards.forEach((card,index)=>{

    const delay = index * 0.11;
    const duration = 0.5;
    const Ypos = transform[index][0];//[] 
    const Rotation = transform[index][1];//[] 


   tl.fromTo(card,{
      xPercent:25,
      yPercent:Ypos[0],
      rotation:Rotation[0]

   },{
      ease:"none",
      duration:duration,
      xPercent:-650,
      yPercent:Ypos[Ypos.length  - 1],
      rotation:Rotation[Rotation.length - 1],
      keyframes : {
        duration,duration,
        yPercent:Ypos.slice(1,-1),
        rotation:Rotation.slice(1,-1),
        ease:'none'
      }
   },delay);
   
    });
  
});
