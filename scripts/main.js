document.addEventListener('DOMContentLoaded', () => {
  // GSAP Animations
  if (typeof gsap !== 'undefined') {
    gsap.from('.hero-content h1', { duration: 1, y: 50, opacity: 0, ease: 'power3.out' });
    gsap.from('.hero-content p', { duration: 1, y: 30, opacity: 0, ease: 'power3.out', delay: 0.3 });
    gsap.from('.cta-btn', { duration: 1, scale: 0.8, opacity: 0, ease: 'elastic.out(1, 0.3)', delay: 0.6 });
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('section, .card').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
  });

  // Dynamic Dashboard Emails
  const emailSection = document.getElementById('dynamic-emails');
  if (emailSection) {
    const emails = [
      { subject: 'New release from your favorite artist!', time: '10 mins ago' },
      { subject: 'Your weekly mix is ready', time: '2 hours ago' },
      { subject: 'Subscription receipt', time: '1 day ago' },
      { subject: 'Welcome to the platform', time: '2 days ago' }
    ];

    emails.forEach(email => {
      const emailDiv = document.createElement('div');
      emailDiv.className = 'email-item';
      emailDiv.innerHTML = `
        <div>
          <i class="fa-solid fa-envelope" style="color: var(--accent-color); margin-right: 10px;"></i>
          <strong>${email.subject}</strong>
        </div>
        <span style="font-size: 0.8rem; color: #888;">${email.time}</span>
      `;
      emailSection.appendChild(emailDiv);
    });
  }

  // Form Validation and Auth Redirect
  const authForm = document.getElementById('auth-form');
  if (authForm) {
    const loginPassword = authForm.querySelector('#password');
    if (loginPassword) {
      loginPassword.value = '';
      setTimeout(() => { loginPassword.value = ''; }, 50);
    }
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      const inputs = authForm.querySelectorAll('input[required]');
      const submitButton = authForm.querySelector('button[type="submit"]');
      const isSignupPage = window.location.pathname.includes('signup.html');

      inputs.forEach(input => {
        const errorMsg = input.parentElement.querySelector('.error-msg');
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#ff7d7d';
          if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.textContent = 'This field is required';
          }
        } else if (input.type === 'email' && !/\S+@\S+\.\S+/.test(input.value)) {
          isValid = false;
          input.style.borderColor = '#ff7d7d';
          if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.textContent = 'Please enter a valid email';
          }
        } else {
          input.style.borderColor = 'rgba(255, 255, 255, 0.14)';
          if (errorMsg) {
            errorMsg.style.display = 'none';
          }
        }
      });

      if (isValid) {
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = isSignupPage ? 'Creating account...' : 'Signing in...';
        }

        const emailInput = authForm.querySelector('input[name="email"]');
        const emailValue = emailInput ? emailInput.value.trim().toLowerCase() : '';
        const profileData = JSON.parse(localStorage.getItem('stackly-user-profiles') || '{}');

        if (isSignupPage) {
          const nameInput = authForm.querySelector('input[name="name"]');
          const displayName = nameInput ? nameInput.value.trim() : '';
          if (emailValue && displayName) {
            profileData[emailValue] = displayName;
            localStorage.setItem('stackly-user-profiles', JSON.stringify(profileData));
            localStorage.setItem('stackly-current-user-email', emailValue);
            localStorage.setItem('stackly-current-user-name', displayName);
          }
          localStorage.setItem('stackly-authenticated', 'false');
          setTimeout(() => {
            window.location.href = 'login.html';
          }, 700);
        } else {
          let displayName = profileData[emailValue] || '';
          if (!displayName && emailValue) {
            const usernameCandidate = emailValue.split('@')[0];
            displayName = usernameCandidate
              .replace(/[_\.]+/g, ' ')
              .split(' ')
              .filter(Boolean)
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
            profileData[emailValue] = displayName;
            localStorage.setItem('stackly-user-profiles', JSON.stringify(profileData));
          }

          if (emailValue) {
            localStorage.setItem('stackly-current-user-email', emailValue);
          }
          if (displayName) {
            localStorage.setItem('stackly-current-user-name', displayName);
          }

          localStorage.setItem('stackly-authenticated', 'true');
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 700);
        }
      }
    });
  }
  
  // Dashboard user name
  const dashboardUserName = document.getElementById('dashboard-user-name');
  if (dashboardUserName) {
    const storedName = localStorage.getItem('stackly-current-user-name');
    const storedEmail = localStorage.getItem('stackly-current-user-email');
    if (storedName) {
      dashboardUserName.textContent = `Welcome Back, ${storedName}!`;
    } else if (storedEmail) {
      dashboardUserName.textContent = `Welcome Back, ${storedEmail}!`;
    }
  }

  // Hero Slider Logic
  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    let currentSlide = 0;
    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 5000); // Change image every 5 seconds
  }
  
  // Mobile Menu Toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navCenter = document.querySelector('.nav-center');
  const dashboardNav = document.querySelector('.dashboard-nav');
  const body = document.body;

  const closeMobileMenu = () => {
    if (navCenter) navCenter.classList.remove('active');
    if (dashboardNav) dashboardNav.classList.remove('active');
    if (menuBtn) {
      menuBtn.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
    body.classList.remove('menu-open');
  };

  const openMobileMenu = () => {
    if (navCenter) navCenter.classList.add('active');
    if (dashboardNav) dashboardNav.classList.add('active');
    if (menuBtn) {
      menuBtn.classList.add('active');
      menuBtn.setAttribute('aria-expanded', 'true');
    }
    body.classList.add('menu-open');
  };

  if (menuBtn && (navCenter || dashboardNav)) {
    menuBtn.addEventListener('click', () => {
      const isOpen = (navCenter && navCenter.classList.contains('active')) || (dashboardNav && dashboardNav.classList.contains('active'));
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    const mobileLinks = document.querySelectorAll('.nav-center a, .dashboard-nav a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (event) => {
      const activeMenu = dashboardNav && dashboardNav.classList.contains('active') ? dashboardNav : navCenter;
      if (window.innerWidth <= 991 && activeMenu && activeMenu.classList.contains('active')) {
        const clickedInsideMenu = activeMenu.contains(event.target);
        const clickedToggle = menuBtn.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
          closeMobileMenu();
        }
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 991) {
        closeMobileMenu();
      }
    });
  }
});
