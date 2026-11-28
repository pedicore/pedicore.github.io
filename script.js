'use strict';
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
const progress = document.getElementById('scrollProgress');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = (max > 0 ? Math.min(100,window.scrollY / max * 100) : 0) + '%';
};
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll('.section-head, .about-grid, .skill-card, .project-card, .focus-list > div, .process-grid article, .contact');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, {threshold: .09});
  targets.forEach((el, i) => {el.classList.add('reveal'); el.style.transitionDelay = `${Math.min(i % 4 * 80, 240)}ms`; observer.observe(el);});
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const sendButton = document.getElementById("sendButton");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    sendButton.disabled = true;
    sendButton.textContent = "Sending...";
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
          "Message sent successfully! Thank you for reaching out.";
        formStatus.classList.add("success");
        contactForm.reset();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      formStatus.textContent =
        "Unable to send your message. Please try again.";
      formStatus.classList.add("error");
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "Send Message ↗";
    }
  });
}
