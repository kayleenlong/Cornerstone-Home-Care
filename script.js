/* Cornerstone Home Care website interactions. */
document.addEventListener("DOMContentLoaded", function () {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      navigation.classList.toggle("is-open", !isExpanded);
    });
  }

  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");
  const submitButton = document.querySelector("#submit-inquiry");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      if (formStatus) formStatus.textContent = "Sending your inquiry…";
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending…";
      }

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { "Accept": "application/json" }
        });

        const result = await response.json();
        if (!response.ok || result.success !== "true") {
          throw new Error("The form service did not confirm receipt.");
        }

        contactForm.reset();
        if (formStatus) {
          formStatus.textContent = "Thank you! Your inquiry has been submitted. Cornerstone Home Care will follow up using the contact details you provided.";
        }
      } catch (error) {
        if (formStatus) {
          formStatus.textContent = "We couldn't submit your inquiry right now. Please call 631-566-8292 or email info.cornerstonehomecare@gmail.com.";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "Send inquiry";
        }
      }
    });
  }
});
