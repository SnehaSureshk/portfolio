
/* TYPING */

var typed = new Typed("#typing", {
  strings: [
    "Python Full Stack Developer",
    "Django Developer",
    "React Developer",
    "Web Developer",
  ],
  typeSpeed: 70,
  backSpeed: 40,
  loop: true,
});

/* PARTICLES */

particlesJS("particles-js", {
  particles: {
    number: { value: 60 },
    color: { value: "#ff2e2e" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    move: { speed: 3 },
  },
});

/* COUNTER */

const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  counter.innerText = "0";

  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const c = +counter.innerText;
    const increment = target / 100;

    if (c < target) {
      counter.innerText = `${Math.ceil(c + increment)}`;
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
}); // ← IMPORTANT SEMICOLON


/* EMAIL JS */

(function () {
  emailjs.init("Wskx9MxTGqZ6VrjGk");
})();

document
  .getElementById("contactForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs
      .sendForm("service_8716h6h", "template_ncj272p", this)
      .then(
        function () {
          alert("Message Sent Successfully!");
          document.getElementById("contactForm").reset();
        },
        function (error) {
          alert("Failed to send message: " + error.text);
        }
      );
  });
