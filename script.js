document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------- */
  /* CUSTOM CURSOR                                                    */
  /* ---------------------------------------------------------------- */
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('customCursorFollower');
  
  let mouseX = 0, mouseY = 0; // Current mouse coords
  let cursorX = 0, cursorY = 0; // Current dot coords
  let followerX = 0, followerY = 0; // Current follower coords

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor follow loop using lerp (linear interpolation)
  function animateCursor() {
    // Lerp values: dot is fast (0.25), follower is slower (0.1) for drag effect
    cursorX += (mouseX - cursorX) * 0.25;
    cursorY += (mouseY - cursorY) * 0.25;
    
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;

    if (cursor) {
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
    }
    if (follower) {
      follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
    }
    
    requestAnimationFrame(animateCursor);
  }
  
  // Start loop on desktop screens
  if (window.innerWidth > 768) {
    animateCursor();
  }

  // Hover state detection
  const interactives = document.querySelectorAll('a, button, .service-vertical-card, .accordion-trigger, input, select, textarea, .scroll-down-arrow, .gallery-card, .principle-item');
  
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-interactive');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-interactive');
    });
  });


  /* ---------------------------------------------------------------- */
  /* HERO PERSPECTIVE MOUSE PARALLAX                                  */
  /* ---------------------------------------------------------------- */
  const heroSection = document.getElementById('hero');
  const perspectiveWrapper = document.querySelector('.hero-perspective-wrapper');
  
  if (heroSection && perspectiveWrapper && window.innerWidth > 768) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      // Calculate normalized mouse coords from -0.5 to 0.5
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      // Calculate rotations: max rotation is 4 degrees
      const rotX = -y * 8; // tilting vertically
      const rotY = x * 8;  // tilting horizontally
      
      perspectiveWrapper.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    heroSection.addEventListener('mouseleave', () => {
      // Smoothly snap back to default angle
      perspectiveWrapper.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }


  /* ---------------------------------------------------------------- */
  /* MOBILE MENU TOGGLE                                               */
  /* ---------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when link is clicked
    const navLinks = document.querySelectorAll('.nav-item');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }


  /* ---------------------------------------------------------------- */
  /* CAPABILITIES ACCORDION                                           */
  /* ---------------------------------------------------------------- */
  const accordionItems = document.querySelectorAll('.accordion-item');
  
  accordionItems.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    const content = item.querySelector('.accordion-content');
    
    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all open items
      accordionItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.accordion-content').style.maxHeight = null;
      });
      
      // Toggle the clicked one
      if (!isActive) {
        item.classList.add('active');
        // Set height dynamically based on content scroll height
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Open first item by default
  if (accordionItems.length > 0) {
    accordionItems[0].classList.add('active');
    const firstContent = accordionItems[0].querySelector('.accordion-content');
    firstContent.style.maxHeight = firstContent.scrollHeight + 'px';
  }


  /* ---------------------------------------------------------------- */
  /* HERO CARDS LINK TO ACCORDION & SCROLL                            */
  /* ---------------------------------------------------------------- */
  const serviceCards = document.querySelectorAll('.service-vertical-card');
  
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      const serviceKey = card.getAttribute('data-service');
      const targetAccordion = document.querySelector(`.accordion-item[data-accordion="${serviceKey}"]`);
      
      if (targetAccordion) {
        // Scroll to capabilities section smoothly
        const capabilitiesSection = document.getElementById('services');
        capabilitiesSection.scrollIntoView({ behavior: 'smooth' });
        
        // Open the matching accordion item
        setTimeout(() => {
          // Trigger click event on the target accordion's trigger
          const trigger = targetAccordion.querySelector('.accordion-trigger');
          if (trigger) trigger.click();
        }, 800); // Wait for scroll animation to proceed
      }
    });
  });


  /* ---------------------------------------------------------------- */
  /* SCROLL TRIGGERS: REVEALS, ACCENTS & STAT COUNTERS                */
  /* ---------------------------------------------------------------- */
  // Create wrap elements dynamically for reveal animation
  const sectionsToReveal = [
    document.querySelector('.about-section'),
    document.querySelector('.about-grid'),
    document.querySelector('.principles-track'),
    document.querySelector('.systems-section'),
    document.querySelector('.systems-grid'),
    document.querySelector('.stats-grid'),
    document.querySelector('.gallery-section'),
    document.querySelector('.gallery-grid'),
    document.querySelector('.services-section-detail'),
    document.querySelector('.capabilities-accordion'),
    document.querySelector('.contact-canvas-wrapper')
  ];

  sectionsToReveal.forEach(section => {
    if (section) {
      section.classList.add('fade-in-reveal');
    }
  });

  // Function to animate numbers
  function animateNumber(element) {
    const target = parseInt(element.getAttribute('data-value'));
    const duration = 2000; // 2s duration
    const stepTime = Math.abs(Math.floor(duration / target));
    let current = 0;
    
    const timer = setInterval(() => {
      current += 1;
      element.textContent = current;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      }
    }, Math.max(stepTime, 15));
  }

  // Set up intersection observer
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  let statsAnimated = false;

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If it's the systems section, trigger SVG circle draw
        if (entry.target.classList.contains('systems-section')) {
          // Play circle drawing animation
          const path = document.querySelector('.handdrawn-circle path');
          if (path) {
            path.style.animationPlayState = 'running';
          }
        }
        
        // If it's the stats grid, animate statistics counter when it comes into view
        if (entry.target.classList.contains('stats-grid')) {
          if (!statsAnimated) {
            const stats = document.querySelectorAll('.stat-number');
            stats.forEach(stat => animateNumber(stat));
            statsAnimated = true;
          }
        }
        
        // Unobserve after showing
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe items
  sectionsToReveal.forEach(section => {
    if (section) observer.observe(section);
  });


  /* ---------------------------------------------------------------- */
  /* CONTACT FORM FLOW & VALIDATION                                   */
  /* ---------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  
  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Capture details (mock submit)
      const submitBtn = contactForm.querySelector('.form-submit-btn');
      const submitText = submitBtn.querySelector('.btn-text');
      
      // Loading State transition
      submitText.textContent = "Auditing Systems...";
      submitBtn.style.pointerEvents = 'none';
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        // Transition form out
        contactForm.style.opacity = '0';
        
        setTimeout(() => {
          // Hide form & display success card
          contactForm.style.display = 'none';
          formSuccess.style.display = 'flex';
        }, 300);
        
      }, 1500); // Mimic operations audit wait
    });
  }


  /* ---------------------------------------------------------------- */
  /* SCROLL ARROW NAVIGATION                                          */
  /* ---------------------------------------------------------------- */
  const scrollArrow = document.querySelector('.scroll-down-arrow');
  if (scrollArrow) {
    scrollArrow.addEventListener('click', () => {
      const nextSection = document.getElementById('about');
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Sticky header scroll detection
  const globalNavbar = document.querySelector('.global-navbar');
  if (globalNavbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        globalNavbar.classList.add('scrolled');
      } else {
        globalNavbar.classList.remove('scrolled');
      }
    });
  }

  // Simple staggered horizontal scroll transition for Gallery Cards
  const galleryGrid = document.querySelector('.gallery-grid');
  const galleryCards = document.querySelectorAll('.gallery-card');
  
  if (galleryGrid && galleryCards.length >= 3) {
    const applyParallax = () => {
      if (window.innerWidth > 1024) {
        const viewHeight = window.innerHeight;
        
        galleryCards.forEach((card, index) => {
          const rect = card.getBoundingClientRect();
          const cardHeight = rect.height || 500;
          const cardProgress = (viewHeight - rect.top) / (viewHeight + cardHeight);
          
          // Clamp progress between 0 and 1
          const clampedProgress = Math.max(0, Math.min(1, cardProgress));
          
          // Row-level column stagger delay
          const colStagger = (index % 3) * 0.08;
          
          // progressFactor ranges from -0.5 to 0.5
          const progressFactor = clampedProgress - 0.5 - colStagger;
          const finalFactor = Math.max(-0.5, Math.min(0.5, progressFactor));
          
          // Pure horizontal staggered translation
          const translateX = finalFactor * -180; 
          
          card.style.transform = `translateX(${translateX}px)`;
        });
      } else {
        // Reset inline transforms if resized below desktop breakpoint
        galleryCards.forEach(card => card.style.transform = '');
      }
    };

    window.addEventListener('scroll', applyParallax);
    window.addEventListener('resize', applyParallax);
    // Initial run in case already scrolled into view
    applyParallax();
  }

  /* ---------------------------------------------------------------- */
  /* DYNAMIC SCROLL SPY FOR NAVBAR ACTIVE STATES                      */
  /* ---------------------------------------------------------------- */
  const spySections = [
    { id: 'hero', nav: null },
    { id: 'about', nav: '[href="#about"]' },
    { id: 'work', nav: '[href="#work"]' },
    { id: 'services', nav: '[href="#services"]' },
    { id: 'contact', nav: '[href="#contact"]' }
  ];
  const navItems = document.querySelectorAll('.nav-menu .nav-item');

  function updateActiveNavLink() {
    const scrollY = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = window.innerHeight;

    // If at the very bottom of the page, activate contact
    if (scrollY + clientHeight >= scrollHeight - 50) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#contact') {
          item.classList.add('active');
        }
      });
      return;
    }

    let activeNav = null;

    for (let i = 0; i < spySections.length; i++) {
      const section = document.getElementById(spySections[i].id);
      if (section) {
        const top = section.offsetTop;
        // Check if the scroll position is within this section (with offset for sticky navbar)
        if (scrollY >= top - 150) {
          activeNav = spySections[i].nav;
        }
      }
    }

    navItems.forEach(item => {
      item.classList.remove('active');
      if (activeNav && item.matches(activeNav)) {
        item.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink);
  // Initial call to set active nav on load
  updateActiveNavLink();

});
