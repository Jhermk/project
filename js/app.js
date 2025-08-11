
    // ---------- Mobile nav toggle
    const nav = document.getElementById('site-nav');
    const menuBtn = document.getElementById('menuBtn');
    menuBtn?.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    // Close menu on link click (mobile)
    document.querySelectorAll('#primary-menu a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded','false');
      });
    });

    // ---------- Reveal on scroll (sections & images)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          // Lazy animate image zoom in
          if(entry.target.classList.contains('reveal-img')){
            entry.target.style.transition = 'transform 1.2s ease, opacity 1.2s ease';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1.02)';
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .18 });

    document.querySelectorAll('.reveal, .reveal-img').forEach(el => observer.observe(el));

    // ---------- KPI count ups
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const el = entry.target; const end = +el.dataset.count || 0; let n = 0;
          const step = Math.ceil(end / 60);
          const inc = () => { n = Math.min(end, n + step); el.textContent = n.toLocaleString(); if(n < end) requestAnimationFrame(inc); };
          requestAnimationFrame(inc);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: .4 });
    document.querySelectorAll('.kpi .num').forEach(el => countObserver.observe(el));

    // ---------- Parallax hover for project images (desktop only)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!prefersReduced && window.matchMedia('(pointer:fine)').matches){
      document.querySelectorAll('.card-media').forEach(box => {
        box.addEventListener('mousemove', (e) => {
          const r = box.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - .5;
          const y = (e.clientY - r.top) / r.height - .5;
          const img = box.querySelector('img');
          img.style.transform = `scale(1.12) translate(${x*8}px, ${y*6}px)`;
        });
        box.addEventListener('mouseleave', () => {
          const img = box.querySelector('img');
          img.style.transform = 'scale(1.05)';
        });
      });
    }

    // ---------- Simple form validation demo (no backend)
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name')?.toString().trim();
      const email = data.get('email')?.toString().trim();
      const subject = data.get('subject')?.toString().trim();
      const message = data.get('message')?.toString().trim();
      if(!name || !email || !subject || !message){
        status.textContent = 'Please fill out all fields.';
        status.style.color = 'var(--danger)';
        return;
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if(!emailOk){
        status.textContent = 'Please enter a valid email address.';
        status.style.color = 'var(--danger)';
        return;
      }
      status.style.color = 'var(--brand)';
      status.textContent = 'Thanks! Your message is ready to send.';
      form.reset();
    });

    // ---------- Year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
