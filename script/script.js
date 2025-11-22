// const navLinks = document.querySelectorAll(".nav-link");
// const underline = document.querySelector(".underline");

// function moveUnderline(element) {
//   const { offsetLeft, offsetWidth } = element;
//   underline.style.left = `${offsetLeft}px`;
//   underline.style.width = `${offsetWidth}px`;
// }

// navLinks.forEach(link => {
//   link.addEventListener("click", e => {
//     e.preventDefault();
//     document.querySelector(".nav-link.active").classList.remove("active");
//     link.classList.add("active");
//     moveUnderline(link);
//   });
// });

// // Initialize underline on page load
// window.addEventListener("load", () => {
//   const active = document.querySelector(".nav-link.active");
//   moveUnderline(active);
// });


// //dropdown menu
//  // Toggle mobile menu
//  const toggle = document.getElementById("menu-toggle");
//  const navMenu = document.getElementById("nav-menu");
 
//  toggle.addEventListener("click", () => {
//    navMenu.classList.toggle("show");
//  });
 
//  // Active link highlight
//  const navLink = document.querySelectorAll(".nav-link");
//  navLink.forEach(link => {
//    link.addEventListener("click", () => {
//      document.querySelector(".nav-link.active")?.classList.remove("active");
//      link.classList.add("active");
//    });
 //});



 /* ---------- CLICK TO OPEN DROPDOWN (mobile support) ---------- */
document.querySelectorAll(".theme-btn").forEach((btn, index)=>{
  btn.addEventListener("click", function(e){
      e.stopPropagation();
      let parent = btn.parentElement;
      
      // Close other dropdowns
      document.querySelectorAll(".dropdown-theme").forEach(d => {
          if(d !== parent) d.classList.remove("open");
      });

      // Toggle this dropdown
      parent.classList.toggle("open");
  });
});

/* CLOSE WHEN CLICK OUTSIDE */
document.addEventListener("click", ()=> {
  document.querySelectorAll(".dropdown-theme").forEach(d => d.classList.remove("open"));
});

/* -------- UPDATE BUTTON TEXT WHEN RADIO CLICKED -------- */
document.querySelectorAll("input[type=radio]").forEach(radio=>{
  radio.addEventListener("change", ()=>{
      let name = radio.name; // d1 or d2
      let value = radio.value;

      if(name === "d1"){
          document.querySelector(".value1").textContent = value;
      }
      if(name === "d2"){
          document.querySelector(".value2").textContent = value;
      }
  });
});