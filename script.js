
"use strict";

/* =========================================
   PEDRAM PORTFOLIO — JAVASCRIPT
   Navigation, contact form, footer year
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (menuButton && navigation) {

    const closeMenu = () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }

  // FOOTER YEAR

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // CONTACT FORM

  const contactForm = document.getElementById("contact-form");
  const submitButton = document.getElementById("submit-button");
  const formStatus = document.getElementById("form-status");

  if (!contactForm || !submitButton || !formStatus) {
    return;
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    // Simple spam trap
    const honeypot = contactForm.querySelector(
      'input[name="_gotcha"]'
    );

    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "";
    formStatus.className = "form-status";

    try {

      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {

        formStatus.textContent =
          "Thank you! Your message has been submitted successfully.";

        formStatus.classList.add("success");

        contactForm.reset();

      } else {

        let errorMessage =
          "Your message could not be sent. Please try again.";

        try {
          const result = await response.json();

          if (
            result.errors &&
            Array.isArray(result.errors) &&
            result.errors.length > 0
          ) {
            errorMessage = result.errors
              .map((error) => error.message)
              .filter(Boolean)
              .join(" ");
          }
        } catch (_) {
          // Use the default error message.
        }

        formStatus.textContent = errorMessage;
        formStatus.classList.add("error");
      }

    } catch (error) {

      formStatus.textContent =
        "A connection error occurred. Please try again later.";

      formStatus.classList.add("error");

    } finally {

      submitButton.disabled = false;
      submitButton.textContent = "Send Message";

    }
  });

});
