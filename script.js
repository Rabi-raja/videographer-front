

// let Home = document.querySelector(".home").addEventListener("click", ()=>
// {
//     let homeMenu= document.querySelector(".homemenu");
// homeMenu.classList.add("active");
// });

// const Subsection1 = document.querySelector('.subsection1');
// const Subhover = document.querySelector('.subhover');

// Subsection1.EventListener('mouseenter', () => {
//   Subhover.style.display = 'block';
// });

// Subsection1.addEventListener('mouseleave', () => {
//   Subhover.style.display = 'none';
// });
 const track = document.getElementById('carouselTrack');
    const items = document.querySelectorAll('.carousel-item');
    let index = 0;

    function moveToNextSlide() {
      index = (index + 1) % items.length;
      const offset = -index * 100;
      track.style.transform = `translateX(${offset}%)`;
    }

    setInterval(moveToNextSlide, 2000); // Change every 3 secondsVYJY
    // --------------------------------------------------------------
   
  // document.addEventListener("DOMContentLoaded", function () {
    let MobMenu = document.querySelector(".mobMenu");
    let hamburger = document.querySelector(".bars");
    let cross = document.querySelector(".cross");

    hamburger.addEventListener("click", function () {
      if (MobMenu.style.display === "none" || MobMenu.style.display === "") {
        MobMenu.style.display = "block";
      } else {
        MobMenu.style.display = "none";
      }
    });

    cross.addEventListener("click", function () {
      MobMenu.style.display = "none";
    });
  // );

 




