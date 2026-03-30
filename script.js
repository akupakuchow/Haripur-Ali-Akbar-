document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Mobile Menu Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      
      // Toggle icon between bars and times
      const icon = hamburger.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      const icon = hamburger.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    });
  });

  // --- 2. Sticky Navbar & Active Link Update ---
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Sticky Navbar
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active Link Update
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // --- 3. Scroll Animations (Intersection Observer) ---
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  animatedElements.forEach(el => observer.observe(el));

  // --- 4. Dynamic Notice Board ---
  const notices = [
    {
      date: '15',
      monthYear: 'Oct 2023',
      title: 'Admission Open for Academic Year 2024',
      desc: 'Applications are now being accepted for classes 6 to 9. Apply before the deadline.'
    },
    {
      date: '02',
      monthYear: 'Nov 2023',
      title: 'Annual Sports Competition',
      desc: 'The annual sports competition will be held on the school playground. All students are encouraged to participate.'
    },
    {
      date: '20',
      monthYear: 'Nov 2023',
      title: 'Half-Yearly Examination Schedule',
      desc: 'The routine for the upcoming half-yearly examinations has been published.'
    },
    {
      date: '05',
      monthYear: 'Dec 2023',
      title: 'Parent-Teacher Meeting',
      desc: 'A mandatory meeting for parents of class 10 students regarding SSC preparation.'
    }
  ];

  const noticeContainer = document.getElementById('dynamic-notices');
  
  if (noticeContainer) {
    // Simulate loading delay
    setTimeout(() => {
      noticeContainer.innerHTML = ''; // Clear loading text
      
      notices.forEach((notice, index) => {
        const delay = index * 0.1; // Staggered animation
        const noticeHTML = `
          <div class="notice-item animate-on-scroll" style="transition-delay: ${delay}s">
            <div class="notice-date">
              <span class="day">${notice.date}</span>
              <span class="month-year">${notice.monthYear}</span>
            </div>
            <div class="notice-title">
              <h4>${notice.title}</h4>
              <p>${notice.desc}</p>
            </div>
            <a href="#" class="notice-link" aria-label="Read more about ${notice.title}"><i class="fas fa-arrow-right"></i></a>
          </div>
        `;
        noticeContainer.insertAdjacentHTML('beforeend', noticeHTML);
      });
      
      // Observe newly added elements
      document.querySelectorAll('#dynamic-notices .animate-on-scroll').forEach(el => observer.observe(el));
    }, 800);
  }

  // --- 5. Animated Counters ---
  const counters = document.querySelectorAll('.counter-value');
  let hasCounted = false;

  const startCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16); // 60fps
      
      let current = 0;
      
      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.innerText = Math.ceil(current) + (counter.hasAttribute('data-suffix') ? counter.getAttribute('data-suffix') : '');
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target + (counter.hasAttribute('data-suffix') ? counter.getAttribute('data-suffix') : '');
        }
      };
      
      updateCounter();
    });
  };

  // Observe stats section for counter trigger
  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasCounted) {
        startCounters();
        hasCounted = true;
      }
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
  }

  // --- 6. Form Validation ---
  const admissionForm = document.getElementById('admissionForm');
  
  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic validation
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const studentClass = document.getElementById('class').value;
      const formMessage = document.getElementById('formMessage');
      
      if (!name || !phone || !studentClass) {
        formMessage.textContent = 'Please fill in all required fields.';
        formMessage.className = 'form-message error';
        return;
      }
      
      // Phone number simple validation (Bangladesh format approx)
      const phoneRegex = /^(?:\+88|88)?(01[3-9]\d{8})$/;
      if (!phoneRegex.test(phone) && phone.length < 10) {
        formMessage.textContent = 'Please enter a valid phone number.';
        formMessage.className = 'form-message error';
        return;
      }
      
      // Simulate API call/submission
      const submitBtn = admissionForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerText;
      submitBtn.innerText = 'Submitting...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        formMessage.textContent = 'Application submitted successfully! We will contact you soon.';
        formMessage.className = 'form-message success';
        admissionForm.reset();
        
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
        
        // Hide message after 5 seconds
        setTimeout(() => {
          formMessage.style.display = 'none';
        }, 5000);
      }, 1500);
    });
  }
});
