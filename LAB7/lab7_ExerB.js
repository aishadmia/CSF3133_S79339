document.addEventListener("DOMContentLoaded", function () {
 
  const fields = document.querySelectorAll(".form-field");
  const progressBar = document.getElementById("form-progress-bar");
  const progressPercent = document.getElementById("progress-percent");
  const readyMessage = document.getElementById("ready-message");

  function updateFormProgress() {
    let filledCount = 0;

    fields.forEach(function (field) {
      if (field.value.trim() !== "") {
        filledCount++;
      }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressPercent.textContent = percentage + "%";

    if (percentage === 100) {
      readyMessage.textContent = "Ready to submit!";
    } else {
      readyMessage.textContent = "";
    }
  }

  fields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
  });


  const contactBtn = document.getElementById("contact-btn");
  const contactInfo = document.getElementById("contact-info");

  contactBtn.addEventListener("click", function () {
    contactInfo.textContent = "Coach email: coach.leejeno@kampusfit.edu.my | Office hours: Mon–Thu, 4:30 PM – 6:00 PM";
  });

  
  const form = document.getElementById("membership-form");
  const submitFeedback = document.getElementById("submit-feedback");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitFeedback.textContent = "Thank you! Your KampusFit membership request has been recorded.";
  });
});
