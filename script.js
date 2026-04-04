document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // Load prices from precios.json
  const servicioCards = document.querySelectorAll('[data-servicio]');
  if (servicioCards.length > 0) {
    fetch('precios.json')
      .then(res => res.json())
      .then(data => {
        data.servicios.forEach(servicio => {
          const card = document.querySelector(`[data-servicio="${servicio.id}"]`);
          if (!card) return;
          const priceEl = card.querySelector('.price');
          if (!priceEl) return;
          if (servicio.precio !== null) {
            const precioFormateado = servicio.precio.toLocaleString('es-ES');
            priceEl.textContent = servicio.formato.replace('{precio}', precioFormateado);
          } else {
            priceEl.textContent = servicio.formato;
          }
        });
      })
      .catch(() => {
        // Keep the static prices in the HTML as fallback
      });
  }

  // Header shadow on scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Contact form: submit via fetch, show inline success message
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      })
        .then((res) => {
          if (res.ok) {
            contactForm.style.display = 'none';
            document.getElementById('form-success').style.display = 'block';
            document.getElementById('form-success').scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        })
        .catch(() => {
          alert('Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.');
        });
    });
  }
});
