// Smooth scroll for nav links
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: "smooth"
      });
    }
  });
});

// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.style.background = "rgba(0, 0, 0, 0.9)";
    nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
  } else {
    nav.style.background = "rgba(0, 0, 0, 0.7)";
    nav.style.boxShadow = "none";
  }
});

// Animate stats counter
const counters = document.querySelectorAll(".stat h3");
const speed = 200;

counters.forEach(counter => {
  const animate = () => {
    const value = +counter.getAttribute("data-target");
    const data = +counter.innerText;
    const increment = value / speed;

    if (data < value) {
      counter.innerText = Math.ceil(data + increment);
      setTimeout(animate, 20);
    } else {
      counter.innerText = value;
    }
  };
  if (counter.getAttribute("data-target")) animate();
});

// Ripple effect on buttons
document.querySelectorAll(".hero-buttons a, .contact a").forEach(button => {
  button.addEventListener("click", function (e) {
    const circle = document.createElement("span");
    circle.classList.add("ripple");
    circle.style.left = e.clientX - this.offsetLeft + "px";
    circle.style.top = e.clientY - this.offsetTop + "px";
    this.appendChild(circle);

    setTimeout(() => {
      circle.remove();
    }, 600);
  });
});