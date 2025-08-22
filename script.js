const mainSwiper = new Swiper(".main-swiper", {
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  on: {
    slideChange: function () {
      const logo = document.querySelector('.logo-animado');

      if (this.realIndex === 0 && logo) {
        logo.classList.remove('zoom-activo');
        void logo.offsetWidth; 
        logo.classList.add('zoom-activo');
      } else {
        logo.classList.remove('zoom-activo');
      }
    },
    init: function () {
      if (this.realIndex === 0) {
        const logo = document.querySelector('.logo-animado');
        logo?.classList.add('zoom-activo');
      }
    }
  }
});
  window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

const counters = document.querySelectorAll('.stat-number');
  let hasCounted = false;

  function animateCounters() {
    if (hasCounted) return;

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const prefix = counter.getAttribute('data-prefix') || '';
      let count = 0;
      const increment = target / 80;

      const updateCount = () => {
        if (count < target) {
          count += increment;
          counter.innerText = prefix + Math.ceil(count);
          setTimeout(updateCount, 25);
        } else {
          counter.innerText = prefix + target;
        }
      };
      updateCount();
    });
    hasCounted = true;
  }
  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return rect.top <= window.innerHeight && rect.bottom >= 0;
  }
  window.addEventListener('scroll', () => {
    if (isInViewport(document.querySelector('.stats-section'))) {
      animateCounters();
    }
  });

document.addEventListener('DOMContentLoaded', () => {
  const groups = document.querySelectorAll('.titulo-modernito');
  if (!groups.length) {
    console.warn('No encontré .titulo-modernito en el DOM');
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('inview');  
        obs.unobserve(e.target);           
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -10% 0px' 
});

  groups.forEach(g => {
    const r = g.getBoundingClientRect();
    const outOfView = (r.bottom <= 0) || (r.top >= window.innerHeight);
    if (outOfView) {
      io.observe(g);
    } else {
    }
  });
});

function mostrarDetalle(indice) {
    const data = blogData[indice];

    document.getElementById("detalle-titulo").textContent = data.titulo;
    document.getElementById("detalle-meta").textContent = data.meta;
    document.getElementById("detalle-img").src = data.img;
    document.getElementById("detalle-texto").innerHTML = data.texto
        .split("\n\n")
        .map(parrafo => `<p>${parrafo}</p>`)
        .join("");
    document.querySelector(".informa-section").style.display = "none";
    document.getElementById("detalle-blog").style.display = "block";
    document.getElementById("detalle-blog").scrollIntoView({ behavior: "smooth" });
}
function cerrarDetalle() {
    document.querySelector(".informa-section").style.display = "block";
    document.getElementById("detalle-blog").style.display = "none";
    window.scrollTo({ top: 0, behavior: "smooth" });
}


document.addEventListener('DOMContentLoaded', () => {
  const scrollElements = document.querySelectorAll('.scroll-fade');

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.2
  });

  scrollElements.forEach(el => scrollObserver.observe(el));
});

document.addEventListener('DOMContentLoaded', function(){
  const toggle   = document.querySelector('.nav-toggle');
  const menu     = document.getElementById('primaryNav');
  const backdrop = document.querySelector('.nav-backdrop');
  const body     = document.body;

  if(!toggle || !menu || !backdrop){
    console.warn('Nav: faltan elementos .nav-toggle / #primaryNav / .nav-backdrop');
    return;
  }

  function openMenu(){
    body.classList.add('nav-open'); // AQUI SE AGREGA
    menu.classList.add('is-open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded','true');
    backdrop.hidden = false;
  }

  function closeMenu(){
    body.classList.remove('nav-open'); // AQUI SE QUITA
    menu.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded','false');
    backdrop.hidden = true;
  }

  function isOpen(){ return body.classList.contains('nav-open'); }

  toggle.addEventListener('click', ()=> isOpen() ? closeMenu() : openMenu());
  backdrop.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && isOpen()) closeMenu(); });
  menu.addEventListener('click', e=>{ if(e.target.tagName==='A') closeMenu(); });
});
