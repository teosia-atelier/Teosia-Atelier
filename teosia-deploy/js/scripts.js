


document.addEventListener('DOMContentLoaded', () => {
  // --- Année automatique dans le footer ---
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // --- Menu mobile (si présent) ---
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  // --- Lightbox pour la galerie (si tu l'utilises) ---
  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
  const lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  if (galleryGrid && lightbox && lightboxImg && lightboxCaption && lightboxClose) {
    galleryGrid.addEventListener('click', (e) => {
      const figure = e.target.closest('.gallery-item');
      if (!figure) return;

      const img = figure.querySelector('img');
      const caption = figure.querySelector('figcaption');

      if (!img) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || '';
      lightboxCaption.textContent = caption ? caption.textContent : '';

      lightbox.style.display = 'flex';
      lightbox.setAttribute('aria-hidden', 'false');
    });

    function closeLightbox() {
      lightbox.style.display = 'none';
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImg.src = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // --- FORMULAIRE FORMSPREE + ANIMATION + REDIRECTION ---
  const form = document.getElementById('contactForm');
  const status = document.querySelector('.form-status');
  const submitBtn = document.getElementById('contactSubmitBtn');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); // Empêche la redirection Formspree par défaut

      // Activer l'animation sur le bouton
      if (submitBtn) {
        submitBtn.classList.add('is-loading');
        submitBtn.disabled = true;
      }
      if (status) {
        status.textContent = 'Envoi en cours...';
      }

      const data = new FormData(form);

      try {
        const response = await fetch(form.action, {
          method: form.method,
          body: data,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          // ✅ Envoi réussi → redirection vers ta page merci
          window.location.href = '/merci.html';
        } else {
          if (status) {
            status.textContent = "Une erreur est survenue, veuillez réessayer.";
          }
          if (submitBtn) {
            submitBtn.classList.remove('is-loading');
            submitBtn.disabled = false;
          }
        }
      } catch (error) {
        if (status) {
          status.textContent = "Problème de connexion, veuillez réessayer.";
        }
        if (submitBtn) {
          submitBtn.classList.remove('is-loading');
          submitBtn.disabled = false;
        }
      }
    });
  }
});