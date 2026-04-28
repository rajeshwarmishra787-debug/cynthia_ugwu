
console.log("JS chal raha hai");

const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});
function firstpageanim() {
    var tl = gsap.timeline();

    tl.from("#nav", {
        opacity: 0,
        y: '-10',
        duration: 1.5,
        ease: "Expo.easeInOut"                                   
    });
    tl.to(" .boundingelem", {
        y: 0,
        ease: "Expo.easeInOut", 
        duration: 2,
        stagger: 0.2,
       
        
        
    });
      tl.from("#herofooter", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        delay:  -1,
        ease: "Expo.easeInOut"
    });
}

firstpageanim();

function movecircle() {
    window.addEventListener("mousemove", function (dets) {
        this.document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px)`


    })

}
movecircle()

document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;


   elem.addEventListener("mouseleave", function (dets) {
    // Handle mouse move event

    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease:"power1.out",
      duration: 0.5,
      


    });
  
  });
  elem.addEventListener("mousemove", function (dets) {
    // Handle mouse move event
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;

    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease:"power1.out",
      duration: 0.5,
      top:diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20,20,diffrot * 0.5)



    });
  
  });
  
});


