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
  document.querySelectorAll('.btn-azul').forEach(boton => {
    boton.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelectorAll('.btn-azul').forEach(b => b.classList.remove('activo'));
      this.classList.add('activo');
      document.querySelectorAll('.contenido-info').forEach(c => c.style.display = 'none');
      const targetId = this.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.style.display = 'block';
    });
  });

document.addEventListener("DOMContentLoaded", function () {
    let nextBtn = document.querySelector('.next');
    let prevBtn = document.querySelector('.prev');

    let slider = document.querySelector('.slider');
    let sliderList = slider.querySelector('.slider .list');
    let thumbnail = document.querySelector('.slider .thumbnail');
    let thumbnailItems = thumbnail.querySelectorAll('.item');

    thumbnail.appendChild(thumbnailItems[0]);
console.log("¿Existe el botón next?", nextBtn);

    nextBtn.onclick = function () {
        moveSlider('next');
    }

    prevBtn.onclick = function () {
        moveSlider('prev');
    }

    function moveSlider(direction) {
        let sliderItems = sliderList.querySelectorAll('.item');
        let thumbnailItems = document.querySelectorAll('.thumbnail .item');

        if (direction === 'next') {
            sliderList.appendChild(sliderItems[0]);
            thumbnail.appendChild(thumbnailItems[0]);
            slider.classList.add('next');
        } else {
            sliderList.prepend(sliderItems[sliderItems.length - 1]);
            thumbnail.prepend(thumbnailItems[thumbnailItems.length - 1]);
            slider.classList.add('prev');
        }
        slider.addEventListener('animationend', function () {
            slider.classList.remove(direction);
        }, { once: true });
    }
});
document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll('.btn-azul');

  botones.forEach(boton => {
    boton.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = boton.dataset.target;
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth'
        });
        botones.forEach(b => b.classList.remove('activo'));
        boton.classList.add('activo');
      }
    });
  });
});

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
