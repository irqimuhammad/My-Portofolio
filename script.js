// Basic interactions: theme toggle, burger nav, reveal on scroll, skill animation, contact form handler

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeBtn = document.getElementById('theme-toggle');
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');
  const year = document.getElementById('year');
  year.textContent = new Date().getFullYear();

  // Default: dark (class "dark" is on body). Theme toggle switches to light.
  function setTheme(isLight){
    if(isLight){
      body.classList.remove('dark');
      body.classList.add('light');
      themeBtn.textContent = 'Dark';
    } else {
      body.classList.remove('light');
      body.classList.add('dark');
      themeBtn.textContent = 'Light';
    }
  }

  // initialize button
  themeBtn.addEventListener('click', () => {
    const isLight = body.classList.contains('light');
    setTheme(!isLight);
  });

  // burger for mobile menu
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    if(navLinks.classList.contains('open')){
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.gap = '12px';
      navLinks.style.padding = '12px';
      navLinks.style.marginTop = '8px';
    } else {
      navLinks.style.display = '';
    }
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      }
    })
  });

  // Reveal on scroll (IntersectionObserver)
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, {threshold:0.15});
  reveals.forEach(r => observer.observe(r));

  // Animate skill bars when in view
  const skills = document.querySelectorAll('.progress');
  const skillObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const val = el.getAttribute('data-value') || 80;
        const bar = el.querySelector('span');
        bar.style.width = val + '%';
      }
    })
  }, {threshold:0.4});
  skills.forEach(s => skillObserver.observe(s));

  // Contact form (non-backend) -> simulate send
  const form = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formMsg.textContent = "Pesan terkirim! (simulasi) — kamu bisa hubungi langsung via email: irqifakhrezi03@gmail.com";
    form.reset();
  });

  // micro-interaction: small hover effect for buttons (optional enhancements could be added)
});
