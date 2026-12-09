
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  if (slides.length === 0) return;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

 
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();

document.addEventListener("DOMContentLoaded", function () {
  const bar = document.getElementById("bar");
  const progressText = document.getElementById("progress-text");
  const joinBtn = document.getElementById("join");
  const resetBtn = document.getElementById("reset");
  const fullMsg = document.getElementById("status-msg");

  let progress = 0;

  joinBtn.addEventListener("click", function () {
    if (progress < 100) {
      progress += 10;
      bar.style.width = progress + "%";
      progressText.textContent = progress + "%";
    }

    if (progress === 100) {
      fullMsg.textContent = "Registration full!";
      joinBtn.disabled = true;
    }
  });

  resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    progressText.textContent = "0%";
    fullMsg.textContent = "";
    joinBtn.disabled = false;
  });

 
  const collapsibles = document.querySelectorAll(".collapsible");

  collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {
      const panel = this.nextElementSibling;
      if (!panel) return;

      if (panel.style.display === "block") {
        panel.style.display = "none";
      } else {
        panel.style.display = "block";
      }
    });
  });
});