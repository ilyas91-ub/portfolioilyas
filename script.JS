/* Script principal : navigation, animations, formulaire, barres de compétence */

/* Helper : toggle mobile nav */
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
navToggle?.addEventListener('click', () => {
  mainNav.classList.toggle('show');
});

/* Smooth scroll for internal links */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile nav if open
      mainNav.classList.remove('show');
    }
  });
});

/* Reveal animations using IntersectionObserver */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      // if it's a skill-fill with data-percent, animate width when visible
      const fill = entry.target.querySelectorAll ? entry.target.querySelectorAll('.skill-fill') : null;
      if(fill && fill.length){
        fill.forEach(f => {
          const p = f.dataset.percent || 0;
          f.style.width = p + '%';
        });
      }
    }
  });
}, {threshold: 0.12});

/* Observe elements with .animate and section cards */
document.querySelectorAll('.animate, .about-card, .project-card, .skill').forEach(el => observer.observe(el));

/* Also observe skill bars (in case they are outside .animate) */
document.querySelectorAll('.skill').forEach(el => {
  const f = el.querySelector('.skill-fill');
  if(f){
    // set initial width to 0 (CSS does this) and animate when in view via observer
    observer.observe(el);
  }
});

/* Year in footer */
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

/* Simple form validation and fake submission (no backend) */
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  // Basic validation (niveau BTS)
  if(!name || !email || !message){
    formMsg.style.color = 'red';
    formMsg.textContent = 'Merci de remplir tous les champs.';
    return;
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    formMsg.style.color = 'red';
    formMsg.textContent = 'Adresse email invalide.';
    return;
  }

  // Simulate sending
  formMsg.style.color = 'green';
  formMsg.textContent = 'Envoi...';
  setTimeout(() => {
    formMsg.textContent = 'Merci ! Votre message a été envoyé (simulation).';
    form.reset();
  }, 900);
});

/* Project demo buttons : placeholder action */
document.querySelectorAll('a[data-demo]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const id = btn.dataset.demo;
    alert('Ouverture du projet : ' + id + '\n(ce lien est un exemple — remplacez par l’URL du projet)');
    // window.open('projets/' + id + '.html', '_blank');
  });
});

/* Small enhancement: animate percent numbers when skills become visible */
const percentObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(en => {
    if(en.isIntersecting){
      en.target.classList.add('visible');
      const percentEls = en.target.querySelectorAll('.percent');
      percentEls.forEach(pe => {
        const target = parseInt(pe.dataset.value, 10) || 0;
        let current = 0;
        const step = Math.max(1, Math.floor(target / 20));
        const iv = setInterval(() => {
          current += step;
          if(current >= target){
            current = target;
            clearInterval(iv);
          }
          pe.textContent = current + '%';
        }, 20);
      });
      obs.unobserve(en.target);
    }
  });
}, {threshold: 0.2});

document.querySelectorAll('.skills-grid').forEach(sg => percentObserver.observe(sg));
```// filepath: c:\Users\Ilyas\Desktop\mon portfolio\script.js
/* Script principal : navigation, animations, formulaire, barres de compétence */

/* Helper : toggle mobile nav */
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
navToggle?.addEventListener('click', () => {
  mainNav.classList.toggle('show');
});

/* Smooth scroll for internal links */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile nav if open
      mainNav.classList.remove('show');
    }
  });
});

/* Reveal animations using IntersectionObserver */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      // if it's a skill-fill with data-percent, animate width when visible
      const fill = entry.target.querySelectorAll ? entry.target.querySelectorAll('.skill-fill') : null;
      if(fill && fill.length){
        fill.forEach(f => {
          const p = f.dataset.percent || 0;
          f.style.width = p + '%';
        });
      }
    }
  });
}, {threshold: 0.12});

/* Observe elements with .animate and section cards */
document.querySelectorAll('.animate, .about-card, .project-card, .skill').forEach(el => observer.observe(el));

/* Also observe skill bars (in case they are outside .animate) */
document.querySelectorAll('.skill').forEach(el => {
  const f = el.querySelector('.skill-fill');
  if(f){
    // set initial width to 0 (CSS does this) and animate when in view via observer
    observer.observe(el);
  }
});

/* Year in footer */
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

/* Simple form validation and fake submission (no backend) */
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  // Basic validation (niveau BTS)
  if(!name || !email || !message){
    formMsg.style.color = 'red';
    formMsg.textContent = 'Merci de remplir tous les champs.';
    return;
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    formMsg.style.color = 'red';
    formMsg.textContent = 'Adresse email invalide.';
    return;
  }

  // Simulate sending
  formMsg.style.color = 'green';
  formMsg.textContent = 'Envoi...';
  setTimeout(() => {
    formMsg.textContent = 'Merci ! Votre message a été envoyé (simulation).';
    form.reset();
  }, 900);
});

/* Project demo buttons : placeholder action */
document.querySelectorAll('a[data-demo]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const id = btn.dataset.demo;
    alert('Ouverture du projet : ' + id + '\n(ce lien est un exemple — remplacez par l’URL du projet)');
    // window.open('projets/' + id + '.html', '_blank');
  });
});

/* Small enhancement: animate percent numbers when skills become visible */
const percentObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(en => {
    if(en.isIntersecting){
      en.target.classList.add('visible');
      const percentEls = en.target.querySelectorAll('.percent');
      percentEls.forEach(pe => {
        const target = parseInt(pe.dataset.value, 10) || 0;
        let current = 0;
        const step = Math.max(1, Math.floor(target / 20));
        const iv = setInterval(() => {
          current += step;
          if(current >= target){
            current = target;
            clearInterval(iv);
          }
          pe.textContent = current + '%';
        }, 20);
      });
      obs.unobserve(en.target);
    }
  });
}, {threshold: 0.2});

document.querySelectorAll('.skills-grid').forEach(sg => percentObserver.observe(sg));