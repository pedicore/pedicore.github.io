
document.getElementById('year').textContent =
  new Date().getFullYear();

const progress = document.getElementById('scrollProgress');

function updateProgress() {
  const h = document.documentElement;
  const total = h.scrollHeight - h.clientHeight;

  progress.style.width =
    (total ? 100 * h.scrollTop / total : 0) + '%';
}

addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const form = document.getElementById('contactForm');

if (form) {
  const button = document.getElementById('sendButton');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', async event => {
    event.preventDefault();

    if (!form.reportValidity()) return;
    if (form.elements['_gotcha'].value) return;

    button.disabled = true;
    button.textContent = 'Sending...';

    status.className = '';
    status.textContent = '';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Form submission failed');
      }

      form.reset();

      status.textContent =
        'Message sent successfully. Thank you!';

      status.className = 'success';

    } catch (error) {
      status.textContent =
        'Could not send your message. Please try again or use the email link.';

      status.className = 'error';

    } finally {
      button.disabled = false;
      button.textContent = 'Send Message ↗';
    }
  });
}
