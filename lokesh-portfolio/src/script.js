// Contact form handler
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("✅ Thank you, your message has been sent!");
});

// Highlight active link when scrolling
window.addEventListener("scroll", () => {
  let sections = document.querySelectorAll("section");
  let navLinks = document.querySelectorAll(".nav-links a");

  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 100;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if(top >= offset && top < offset + height){
      navLinks.forEach(link => {
        link.classList.remove("active");
        document.querySelector(".nav-links a[href*=" + id + "]").classList.add("active");
      });
    }
  });
});
