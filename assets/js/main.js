// Main JavaScript for Nishitha De Alwis's Portfolio (Black & Green Theme)

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 2. Typing Effect in Hero Section
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const words = [
      "Computer Science Undergraduate",
      "AI & Marine Analytics Researcher",
      "Full Stack Web Developer",
      "Python, React & Cloud Builder",
      "Problem Solver & Innovator"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 90;
    const deletingSpeed = 45;
    const delayBetweenWords = 1900;

    function type() {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      let timeout = isDeleting ? deletingSpeed : typingSpeed;

      if (!isDeleting && charIndex === currentWord.length) {
        timeout = delayBetweenWords;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timeout = 400;
      }

      setTimeout(type, timeout);
    }

    type();
  }

  // 3. Project Filter Handling
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => {
        b.classList.remove('bg-emerald-600', 'text-black', 'font-semibold', 'shadow-emerald-500/30');
        b.classList.add('bg-black/60', 'text-gray-400', 'border-emerald-500/20');
      });

      // Add active state to clicked button
      btn.classList.add('bg-emerald-600', 'text-black', 'font-semibold', 'shadow-emerald-500/30');
      btn.classList.remove('bg-black/60', 'text-gray-400');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || category.includes(filterValue)) {
          card.classList.remove('hidden');
          card.classList.add('flex');
        } else {
          card.classList.add('hidden');
          card.classList.remove('flex');
        }
      });
    });
  });

  // 4. Scroll to Top Floating Button
  const backToTopBtn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn?.classList.remove('opacity-0', 'pointer-events-none');
      backToTopBtn?.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      backToTopBtn?.classList.add('opacity-0', 'pointer-events-none');
      backToTopBtn?.classList.remove('opacity-100', 'pointer-events-auto');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Active Nav Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-emerald-400', 'font-semibold');
      link.classList.add('text-gray-400');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-emerald-400', 'font-semibold');
        link.classList.remove('text-gray-400');
      }
    });
  });

  // 6. Contact Form Submission (Direct Email / Feedback)
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success-toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-black inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
        </svg> Transmitting message...
      `;

      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        if (formSuccess) {
          formSuccess.classList.remove('hidden');
          formSuccess.classList.add('flex');
          setTimeout(() => {
            formSuccess.classList.add('hidden');
            formSuccess.classList.remove('flex');
          }, 6000);
        }
      }, 900);
    });
  }

  // 7. Dynamic Copyright Year
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 8. Top Scroll Progress Bar
  const scrollProgress = document.getElementById('scroll-progress');
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${progress}%`;
    }, { passive: true });
  }

  // 9. Scroll Reveal Animations (IntersectionObserver)
  const revealTargets = document.querySelectorAll(
    'section > div > div.text-center, .glass-panel, .project-card'
  );
  revealTargets.forEach((el, idx) => {
    if (!el.closest('header') && !el.closest('footer') && !el.closest('#hero')) {
      el.classList.add('reveal');
      const delayIndex = idx % 4;
      if (delayIndex > 0) {
        el.classList.add(`reveal-delay-${delayIndex}`);
      }
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // 10. Matrix / Cyber Digital Rain Canvas Background
  const canvas = document.getElementById('cyber-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/\\*+-=;$#@%&';
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    function initCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -40));
    }

    initCanvas();
    window.addEventListener('resize', initCanvas);

    let lastTime = 0;
    const frameInterval = 45; // ~22fps for smooth, low-CPU cyber rain

    function drawMatrix(timestamp) {
      if (timestamp - lastTime >= frameInterval) {
        lastTime = timestamp;
        ctx.fillStyle = 'rgba(5, 8, 6, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

        for (let i = 0; i < drops.length; i++) {
          const text = chars.charAt(Math.floor(Math.random() * chars.length));
          const isHead = Math.random() > 0.92;
          ctx.fillStyle = isHead ? '#a7f3d0' : '#10b981';
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);

          if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
      requestAnimationFrame(drawMatrix);
    }

    requestAnimationFrame(drawMatrix);
  }

  // 11. Interactive Developer Terminal Modal
  const terminalModal = document.getElementById('terminal-modal');
  const openTerminalBtn = document.getElementById('open-terminal-btn');
  const closeTerminalBtn = document.getElementById('close-terminal-btn');
  const closeTerminalDot = document.getElementById('close-terminal-dot');
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  const commandHistory = [];
  let historyIndex = -1;

  function openTerminal() {
    if (!terminalModal) return;
    terminalModal.classList.remove('hidden');
    terminalModal.classList.add('flex');
    setTimeout(() => terminalInput?.focus(), 50);
  }

  function closeTerminal() {
    if (!terminalModal) return;
    terminalModal.classList.add('hidden');
    terminalModal.classList.remove('flex');
  }

  openTerminalBtn?.addEventListener('click', openTerminal);
  closeTerminalBtn?.addEventListener('click', closeTerminal);
  closeTerminalDot?.addEventListener('click', closeTerminal);
  terminalModal?.addEventListener('click', (e) => {
    if (e.target === terminalModal) closeTerminal();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (terminalModal?.classList.contains('hidden')) {
        openTerminal();
      } else {
        closeTerminal();
      }
    } else if (e.key === 'Escape') {
      closeTerminal();
      closeProjectModal();
    }
  });

  function appendTerminalLine(html) {
    if (!terminalOutput) return;
    const div = document.createElement('div');
    div.innerHTML = html;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  const terminalCommands = {
    help: () => `
      <div class="text-emerald-300 space-y-1">
        <p class="font-semibold">Available Commands:</p>
        <p><span class="text-emerald-400">whoami</span>     - About Nishitha Shehara De Alwis</p>
        <p><span class="text-emerald-400">education</span>  - University & Academic background</p>
        <p><span class="text-emerald-400">skills</span>     - Core languages, frameworks & AI stack</p>
        <p><span class="text-emerald-400">projects</span>   - Featured GitHub repositories</p>
        <p><span class="text-emerald-400">socials</span>    - GitHub, LinkedIn & Email</p>
        <p><span class="text-emerald-400">clear</span>      - Clear terminal screen</p>
        <p><span class="text-emerald-400">exit</span>       - Close terminal</p>
      </div>`,
    whoami: () => `<p class="text-gray-300"><span class="text-emerald-400 font-semibold">Nishitha Shehara De Alwis</span> — BSc (Hons) Computer Science Undergraduate at Plymouth University (UK) / NSBM Green University, Sri Lanka. Passionate about AI, Marine Analytics, and Full-Stack Engineering.</p>`,
    education: () => `<p class="text-gray-300">🎓 <span class="text-emerald-400">BSc (Hons) in Computer Science</span> (2023 - Present)<br/>Plymouth University, UK &bull; NSBM Green University, Sri Lanka</p>`,
    skills: () => `<p class="text-gray-300"><span class="text-emerald-400">Languages:</span> Python, JS/TS, C#, C/C++, Java, PHP, Dart<br/><span class="text-emerald-400">Web & Mobile:</span> React, Next.js, Node.js, Express, Flask, Flutter, Tailwind<br/><span class="text-emerald-400">AI & Data:</span> PyTorch, TensorFlow, Pandas, NumPy, Apache Spark<br/><span class="text-emerald-400">Cloud/DevOps:</span> AWS, Azure, GCP, Docker, GitHub Actions</p>`,
    projects: () => `<div class="text-gray-300 space-y-1"><p>1. <span class="text-emerald-400">OceanPulse</span> — AI Potential Fishing Zone Predictor & A* Route Planner</p><p>2. <span class="text-emerald-400">IRD-FRU</span> — Inland Revenue Dept Forced Registration Master System</p><p>3. <span class="text-emerald-400">fullstack-ecommerce-platform</span> — React/Node/MongoDB E-Commerce</p><p>4. <span class="text-emerald-400">Novix IT Solutions</span> &amp; <span class="text-emerald-400">wedding-invitation</span></p></div>`,
    socials: () => `<p class="text-gray-300">GitHub: <a href="https://github.com/Nishitha503" target="_blank" class="text-emerald-400 underline">github.com/Nishitha503</a><br/>LinkedIn: <a href="https://linkedin.com/in/nishithadealwis" target="_blank" class="text-emerald-400 underline">linkedin.com/in/nishithadealwis</a><br/>Email: <a href="mailto:nishithadealwis5@gmail.com" class="text-emerald-400 underline">nishithadealwis5@gmail.com</a></p>`
  };

  terminalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = terminalInput.value.trim();
    if (!raw) return;

    commandHistory.unshift(raw);
    historyIndex = -1;
    appendTerminalLine(`<p><span class="text-emerald-400 font-bold">nishitha@dev:~$</span> <span class="text-white">${raw.replace(/</g, '&lt;')}</span></p>`);

    const cmd = raw.toLowerCase();
    if (cmd === 'clear') {
      terminalOutput.innerHTML = '';
    } else if (cmd === 'exit') {
      closeTerminal();
    } else if (terminalCommands[cmd]) {
      appendTerminalLine(terminalCommands[cmd]());
    } else {
      appendTerminalLine(`<p class="text-red-400">Command not found: '${raw.replace(/</g, '&lt;')}'. Type <span class="text-emerald-400">help</span> for available commands.</p>`);
    }

    terminalInput.value = '';
  });

  terminalInput?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = -1;
        terminalInput.value = '';
      }
    }
  });

  // 12. Project Detail Modal
  const projectModal = document.getElementById('project-modal');
  const closeProjectModalBtn = document.getElementById('close-project-modal');
  const modalCategory = document.getElementById('modal-project-category');
  const modalTitle = document.getElementById('modal-project-title');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalHighlights = document.getElementById('modal-project-highlights');
  const modalTech = document.getElementById('modal-project-tech');
  const modalLink = document.getElementById('modal-project-link');

  const projectDetailsData = [
    {
      category: 'AI & Marine Geospatial Research',
      title: 'OceanPulse (සාගර ස්පන්දන)',
      desc: 'AI-Powered Potential Fishing Zone (PFZ) Predictor and Fuel-Optimal Route Planner for Sri Lankan Fisheries.',
      highlights: [
        'Synthesizes satellite Sea Surface Temperature (SST) gradients and Chlorophyll-a data.',
        'Current-aware A* pathfinding algorithm with Sri Lanka land-mass avoidance.',
        'Reduces vessel diesel consumption by 15% - 25% per voyage.',
        'Bilingual English & Sinhala interface with offline PWA support.'
      ],
      tech: ['Python', 'Machine Learning', 'Satellite Data', 'A* Pathfinding'],
      link: 'https://github.com/Nishitha503/oceanpulse'
    },
    {
      category: 'Enterprise & Govt System',
      title: 'IRD-FRU Master Intelligence System',
      desc: 'Enterprise application designed for the Forced Registration Unit (FRU) of the Department of Inland Revenue Sri Lanka.',
      highlights: [
        'Multi-source Excel/CSV import with intelligent dynamic column mapping.',
        'Validates old 9-digit and new 12-digit Sri Lankan NIC formats.',
        'Evaluates statutory tax thresholds (TIN, 18% VAT, SSCL) automatically.',
        'Generates Multi-Tab Master Excel files and Section 102 PDF Notices.'
      ],
      tech: ['React', 'Node.js', 'Tax Rule Engine', 'Excel / PDF'],
      link: 'https://github.com/Nishitha503/IRD-FRU'
    },
    {
      category: 'Computer Science Project',
      title: 'Full-Stack E-Commerce Platform',
      desc: 'A full-stack e-commerce web platform developed as an individual Computer Science university project.',
      highlights: [
        'Dynamic product catalog with search, filtering, and cart management.',
        'Secure JWT authentication and role-based admin dashboard.',
        'RESTful API architecture backed by MongoDB Atlas.'
      ],
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB'],
      link: 'https://github.com/Nishitha503/fullstack-ecommerce-platform'
    },
    {
      category: 'Web & Digital Engineering',
      title: 'Novix IT Solutions Platform',
      desc: 'Modern responsive enterprise showcase platform with streamlined user experience and performant web assets.',
      highlights: [
        'Mobile-first responsive layout built with Next.js and Tailwind CSS.',
        'Optimized Core Web Vitals and clean TypeScript components.'
      ],
      tech: ['Next.js', 'Tailwind CSS', 'TypeScript'],
      link: 'https://github.com/Nishitha503'
    },
    {
      category: 'Interactive Web Experience',
      title: 'Digital Event Platform & Invitation',
      desc: 'Modern responsive wedding invitation web application with dual-day schedules, GPS navigation, and audio.',
      highlights: [
        'Dual-day interactive schedule with integrated Google Maps links.',
        'Built-in HTML5 background audio player and live RSVP.'
      ],
      tech: ['JavaScript', 'Tailwind CSS', 'HTML5 Audio'],
      link: 'https://github.com/Nishitha503/wedding-invitation'
    }
  ];

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    projectModal.classList.remove('flex');
  }

  closeProjectModalBtn?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  projectCards.forEach((card, index) => {
    const data = projectDetailsData[index];
    if (!data) return;
    card.classList.add('cursor-pointer');
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalHighlights.innerHTML = data.highlights.map(item => `<li>${item}</li>`).join('');
      modalTech.innerHTML = data.tech.map(t => `<span class="px-2.5 py-1 rounded text-xs font-mono bg-black text-emerald-300 border border-emerald-500/30">${t}</span>`).join('');
      modalLink.href = data.link;
      projectModal.classList.remove('hidden');
      projectModal.classList.add('flex');
      if (window.lucide) window.lucide.createIcons();
    });
  });

  // 13. Interactive Cursor Cyber Spotlight & 3D Card Tilt (Desktop)
  const cursorGlow = document.getElementById('cursor-glow');
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  if (cursorGlow && !isTouchDevice) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });
  }

  if (!isTouchDevice) {
    document.querySelectorAll('.project-card, .hover-glow').forEach(card => {
      card.classList.add('tilt-card');
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * -6;
        const rotateY = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
});
