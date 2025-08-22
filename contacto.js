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

const WHATSAPP_DESTINO = "51969345718"; 

document.getElementById('formulario').addEventListener('submit', function (e) {
  e.preventDefault();
  const form = e.target;
  const nombre    = form.nombre.value.trim();
  const telefono  = form.telefono.value.trim();
  const correo    = form.correo.value.trim();
  const capacidad = form.capacidad.value.trim();
  const ubicacion = form.ubicacion.value.trim();
  const tipo      = form.tipo.value;
  const paradas   = form.paradas.value.trim();
  const pasajeros = form.pasajeros.value.trim();
  const conductor = form.conductor.value.trim();
  const mensajePlano = 
`👋 Hola ASTECA, vengo del formulario de contacto y quiero cotizar:
• Nombre: ${nombre}
• Teléfono: ${telefono}
• Correo: ${correo}
• Tipo de proyecto: ${tipo}
• Capacidad de carga: ${capacidad || '-'}
• Nº de paradas: ${paradas || '-'}
• Nº de pasajeros: ${pasajeros || '-'}
• Medida de conducto: ${conductor || '-'}
• Ubicación de la obra: ${ubicacion || '-'}
(Enviado desde el formulario de contacto)`;  
  const texto = encodeURIComponent(mensajePlano);
  const url = `https://wa.me/${WHATSAPP_DESTINO}?text=${texto}`;
  window.open(url, '_blank');
});
const formulario = document.getElementById('formulario');
  formulario.addEventListener('submit', function (e) {
    e.preventDefault();     
    formulario.reset(); 
  });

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
