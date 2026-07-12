/* 
  Joy Guru Kitchen Appliances - JavaScript Interactions
  Author: Antigravity AI
  Aesthetics: Premium, Modern, Showroom-Inspired, High-Converting
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- ELEMENTS ---
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const menuOverlay = document.querySelector('.menu-overlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.querySelector('.back-to-top');
  const faqHeaders = document.querySelectorAll('.faq-header');
  const contactForm = document.getElementById('whatsapp-contact-form');
  const formSuccess = document.querySelector('.form-success-state');
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const galleryFilterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  // --- STICKY HEADER ---
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      backToTop.classList.add('visible');
    } else {
      header.classList.remove('scrolled');
      backToTop.classList.remove('visible');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run initially in case page is refreshed while scrolled

  // --- BACK TO TOP ---
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // --- MOBILE NAVIGATION DRAWER ---
  const toggleMobileMenu = () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
    menuOverlay.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : 'auto';
  };

  const closeMobileMenu = () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  hamburger.addEventListener('click', toggleMobileMenu);
  menuOverlay.addEventListener('click', closeMobileMenu);

  // Close mobile menu when clicking navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // --- ACTIVE SECTION HIGHLIGHT ON SCROLL ---
  const sections = document.querySelectorAll('section[id]');
  const highlightSection = () => {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - (header.offsetHeight + 40);
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
      }
    });
  };
  window.addEventListener('scroll', highlightSection);

  // --- SCROLL REVEAL ANIMATIONS (Intersection Observer) ---
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Animates only once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => {
      el.classList.add('active');
    });
  }

  // --- FAQ ACCORDION ---
  faqHeaders.forEach(faqHeader => {
    faqHeader.addEventListener('click', () => {
      const faqItem = faqHeader.parentElement;
      const faqContent = faqItem.querySelector('.faq-content');
      const isActive = faqItem.classList.contains('active');

      // Close all other FAQ items first for exclusive toggle feel
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-content').style.maxHeight = null;
      });

      if (!isActive) {
        faqItem.classList.add('active');
        // Set max-height equal to scrollHeight for smooth transition
        faqContent.style.maxHeight = faqContent.scrollHeight + 'px';
      }
    });
  });

  // --- GALLERY FILTER FUNCTIONALITY ---
  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all filter buttons
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          // Force a reflow to trigger opacity animation
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          // Wait for CSS transition to finish before hiding display
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // --- CONTACT FORM VALIDATION & WHATSAPP REDIRECT ---
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('form-name');
      const phoneInput = document.getElementById('form-phone');
      const productSelect = document.getElementById('form-product');
      const messageInput = document.getElementById('form-message');

      let isValid = true;

      // Clean styles
      [nameInput, phoneInput, productSelect, messageInput].forEach(input => {
        input.classList.remove('invalid');
      });

      // Name validation
      if (!nameInput.value.trim()) {
        nameInput.classList.add('invalid');
        isValid = false;
      }

      // Phone validation (10 digit numeric check)
      const phoneValue = phoneInput.value.trim().replace(/\D/g, '');
      if (phoneValue.length !== 10) {
        phoneInput.classList.add('invalid');
        isValid = false;
      }

      // Product validation
      if (!productSelect.value) {
        productSelect.classList.add('invalid');
        isValid = false;
      }

      // Message validation
      if (!messageInput.value.trim()) {
        messageInput.classList.add('invalid');
        isValid = false;
      }

      if (isValid) {
        // WhatsApp Redirect configuration
        const recipientNumber = '919851930870'; // Official number: 098519 30870
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const product = productSelect.value;
        const userMsg = messageInput.value.trim();
        
        // Prefilled professional message text
        const waText = `Hello, I am interested in ${product}. My name is ${name}. Phone: ${phone}. Message: ${userMsg}. Please contact me.`;
        const waUrl = `https://wa.me/${recipientNumber}?text=${encodeURIComponent(waText)}`;

        // Show elegant success animation
        formSuccess.classList.add('active');

        // Redirect after short delay to let user see success state
        setTimeout(() => {
          window.open(waUrl, '_blank');
          contactForm.reset();
          // Reset success state screen
          setTimeout(() => {
            formSuccess.classList.remove('active');
          }, 1000);
        }, 1500);
      }
    });

    // Real-time input cleaning for Phone field (only allow digits)
    const phoneInput = document.getElementById('form-phone');
    if (phoneInput) {
      phoneInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').substring(0, 10);
      });
    }
  }
});
