
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


const navCollapse = document.getElementById("navMenu");
const navLinks = document.querySelectorAll("#navMenu .nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navCollapse && navCollapse.classList.contains("show")) {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    }
  });
});

const form = document.getElementById("enquiryForm");
const successAlert = document.getElementById("successAlert");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    form.classList.add("was-validated");
    if (successAlert) {
      successAlert.classList.remove("d-none");
    }
  });
}
