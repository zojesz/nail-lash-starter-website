// You can add small interactions later.
// Example: preventing default form submit and showing an alert.

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("This is a demo template. In a real project, this form would send your message.");
    contactForm.reset();
  });
}
