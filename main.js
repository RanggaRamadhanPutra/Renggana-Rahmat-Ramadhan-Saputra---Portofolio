// =============================================
// Renggana Rahmat Ramadhan Saputra — Portfolio JS
// main.js
// =============================================

// --- Navbar toggle (mobile) ---
function toggleMenu() {
    const links = document.querySelector('.nav-links');
    links.classList.toggle('open');
  }
  
  // Close menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.nav-links').classList.remove('open');
    });
  });
  
  // --- Navbar scroll effect ---
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 30) {
      nav.style.boxShadow = '0 4px 24px rgba(13,13,13,0.1)';
    } else {
      nav.style.boxShadow = 'none';
    }
  });
  
  // --- Contact form submit ---
  function submitForm(event) {
    event.preventDefault();
    const form = event.target;
    const successMsg = document.getElementById('formSuccess');
    const btn = form.querySelector('.btn-submit');
  
    // Animate button
    btn.innerHTML = '<span class="btn-text">Mengirim...</span>';
    btn.disabled = true;
  
    setTimeout(() => {
      successMsg.classList.add('show');
      btn.innerHTML = '<span class="btn-text">Terkirim ✓</span>';
      btn.style.background = '#28a745';
      form.reset();
  
      // Reset after 4 seconds
      setTimeout(() => {
        successMsg.classList.remove('show');
        btn.innerHTML = '<span class="btn-text">Kirim Pesan</span><span class="btn-icon">→</span>';
        btn.style.background = '';
        btn.disabled = false;
      }, 4000);
    }, 1200);
  }
  
  // --- Scroll reveal animation ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  
  document.querySelectorAll('.intro-card, .profil-section').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
  
  // --- Active nav on scroll (for single page) ---
  // Ensure current page nav is highlighted
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) {
      link.classList.add('active');
    }
  });