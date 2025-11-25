import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

window.addEventListener('DOMContentLoaded', ()=> {
  gsap.registerPlugin(ScrollTrigger);

  const animationTargets = document.querySelectorAll("[data-animation]");

  if( animationTargets ) {
    animationTargets.forEach( target => {
      if( target.dataset.animation == 'fade' ) {
        gsap.to(target, {
          scrollTrigger: {
            trigger: target,
            start: 'top center+=10%',

            onEnter: ()=> {
              target.classList.add('is-animated');
            }
          }
        })
      }
    })
  }
})