document.addEventListener("DOMContentLoaded", function () {
    const hearts = document.querySelectorAll(".heart-icon");
    hearts.forEach((heart) => {
        heart.addEventListener("click", () => {
            heart.classList.toggle("liked");
        });
    });
});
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
document.querySelectorAll('.btn-azul').forEach(boton => {
    boton.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelectorAll('.btn-azul').forEach(b => b.classList.remove('activo'));
        this.classList.add('activo');
        document.querySelectorAll('.contenido-info').forEach(c => c.style.display = 'none');
        const targetId = this.getAttribute('data-target');
        const targetContent = document.getElementById(targetId);
        if (targetContent) targetContent.style.display = 'block';
    });
});




    // ------- Datos del Blog (tus textos) -------
    const blogData = [
      {
        titulo: "¿CÓMO PUEDO INSTALAR UN ASCENSOR SI MI EDIFICIO NO CUENTA CON ESPACIO?",
        keywords: "Accesibilidad - Instalación - Modernización",
        meta: "Hecho por Ascensores Asteca / Julio 22, 2022",
        img: "img/blogimg1.jpg",
        texto: `Hoy en día puedes instalar un ascensor en un edificio tradicional, incluso hay opciones que te permiten tener un edificio accesible que posea ascensores para personas con movilidad reducida. Por ejemplo, instalar un ascensor en la fachada de tu edificio es una de ellas.

Antiguamente muchas viviendas y edificios tenían problemas de espacio, lo que dificultaba y hacía más costoso el proceso de instalación de un ascensor. Esas limitaciones en cuanto al tamaño del ducto para la cabina, con esta opción ya no será un problema.

Instalar un ascensor en la fachada abrirá la posibilidad a que este pueda adaptarse fácilmente. Adicional a ello, es una opción muy valorada por las personas que cuenten con movilidad reducida o las personas mayores, ya que brinda un acceso directo al exterior y hace más accesible el desplazamiento a cualquier piso de la estructura.

Cabe destacar que instalar un ascensor logrará que su edificio o vivienda se revalorice y su calidad de vida mejore.

En Ascensores Asteca contamos con una amplia experiencia que nos permite desarrollar soluciones prácticas y eficientes ante problemas de espacio y tamaño. Si te gustaría conversar con uno de nuestros asesores para ver la mejor opción para tu edificio: ¡contáctanos!`
      },
      {
        titulo: "¿CÓMO MEJORAR EL CONSUMO ENERGÉTICO DE TU ASCENSOR?",
        keywords: "Eficiencia - Modernización - Mantenimiento",
        meta: "Hecho por Ascensores Asteca / Julio 22, 2022",
        img: "img/blogimg2.jpg",
        texto: `En estos tiempos mejorar la eficiencia energética es importante tanto para poder economizar en luz como para proteger el planeta. El ascensor dentro de las instalaciones de una casa o un edificio, hay que prestarle una atención especial cuando se habla de eficiencia energética. Pero, ¿cómo poder mejorar la eficiencia energética de un ascensor?

En Ascensores Asteca, hemos evaluado esta posibilidad, y como especialistas logramos darle una solución cumpliendo los objetivos de eficiencia energética.

Para comenzar, debemos tener en cuenta el uso responsable de las instalaciones eléctricas, incluido la del ascensor, pues existen varias medidas que se deben efectuar al momento de su propia instalación y mantenimiento del mismo. Segundo, debemos considerar que tan antiguo es el ascensor, pues hay elementos mecánicos que consumen más energía, lo que lo diferencia de los equipos modernos que son elaborados para una mejor eficiencia energética.

Entre las medidas que se puede adoptar, también podemos mencionar a la renovación del sistema de iluminación de la cabina del ascensor, pues tener la luz encendida de la iluminación de la cabina no sirve si es que esta se encuentra vacía, por ello se recomienda poseer un sistema automático de iluminación como medida para reducir el consumo de energía.

En caso tu edificio posea dos ascensores, lo que se puede realizar es utilizar mecanismos conocidos como de maniobra colectiva, que consiste en programar los ascensores para que el más próximo acuda al llamado del usuario cuando este pulse el botón.

Ante todo, debes tener en cuenta que no todos los ascensores poseen las mismas características, por ello es indispensable que antes puedas pasar por una breve asesoría. En Ascensores Asteca, tenemos expertos que podrán orientarte al momento de elegir cual es el ascensor adecuado para tu proyecto. ¿Te gustaría que uno de nuestros asesores se comunique contigo? ¡Contáctanos!`
      },
      {
        titulo: "¿CUÁNTO DEBE MEDIR UN ASCENSOR PARA DISCAPACITADOS?",
        keywords: "Accesibilidad - Normativa - Diseño",
        meta: "Hecho por Ascensores Asteca / Julio 22, 2022",
        img: "img/blogimg3.jpg",
        texto: `Al instalar un ascensor, una de las principales dudas es el tamaño mínimo para que sea accesible. Para personas con movilidad reducida, aunque existen opciones como sillas salvaescaleras, lo más práctico y cómodo es un ascensor accesible. Según la norma técnica peruana, las dimensiones mínimas de cabina deben ser de 1.20 m de ancho x 1.40 m de fondo, y al menos una cabina debe medir 1.50 m de ancho. Los pasamanos deben estar entre 0.85 m y 0.90 m de altura, con separación mínima de 0.035 m de la pared.

Las puertas automáticas con sensor deben tener un ancho mínimo de 0.80 m (hasta 450 kg) o 0.90 m (más de 450 kg), con un espacio libre de 1.50 m de diámetro frente a ellas para permitir el giro de una silla de ruedas. Además, las botoneras deben colocarse entre 0.90 m y 1.35 m de altura, con inscripciones también en sistema Braille.

Ascensores Asteca ofrece experiencia y fabricación de ascensores personalizados para cumplir con estas normas y adaptarse a cada proyecto.`
      },
      {
        titulo: "¿CÓMO FUNCIONA LA LÍNEA TELEFÓNICA EN EL ASCENSOR?",
        keywords: "Seguridad - Emergencia - Normativa",
        meta: "Hecho por Ascensores Asteca / Julio 22, 2022",
        img: "img/blogimg4.jpg",
        texto: `Todos los días miles de personas viajan en ascensores, por ello la seguridad y rendimiento es indispensable. Desde el 1 de Agosto de 1998, tener una línea telefónica en el ascensor se convirtió en obligatorio, lo que significa que, en la botonera, existe un botón que conecte a una línea de teléfono directamente con la empresa mantenedora del ascensor.

¿Cómo funciona?

Este sistema bidireccional nos brinda la facilidad de poder comunicarnos en caso suceda una avería o quedarse atrapado en el ascensor. Para activarlo, primero debes presionar el botón. Luego de presionar el botón, un operador se pondrá en contacto contigo. Y por último, espera con calma un técnico de la empresa se acercará a tu auxilio.

Esta línea telefónica es un sistema que a pesar de que pueda haber un corte de luz sigue funcionando. El ascensor cuenta con baterías que nutren de luz la cabina y la línea telefónica. En Ascensores Asteca, todos nuestros ascensores cuentan con un sistema de línea de teléfono eficaz para tu seguridad, si te gustaría conocer más características de nuestros ascensores. ¡Contáctanos!`
      },
      {
        titulo: "BENEFICIOS DEL MANTENIMIENTO DE UN ASCENSOR",
        keywords: "Mantenimiento - Seguridad - Vida útil",
        meta: "Hecho por Ascensores Asteca / Julio 22, 2022",
        img: "img/blogimg5.jpg",
        texto: `El mantenimiento es una parte fundamental para mantener los ascensores seguros y en funcionamiento. Los ascensores son una parte fundamental de las estructuras de los edificios porque nos facilitan el transporte, la elevación de objetos pesados ​​e incluso el movimiento de vehículos.

Para mantener un correcto funcionamiento, hay dos tipos de mantenimiento: preventivo y correctivo. Por un lado, el mantenimiento preventivo es el más recomendable ya que, por motivos de seguridad, es recomendable inspeccionar periódicamente el ascensor para identificar los elementos que están sujetos a desgaste, para poder sustituirlos, asegurando así y prolongando su vida útil. Por otro lado, está el mantenimiento correctivo, que consiste en corregir piezas solo cuando fallan, que se debe revisar cada 6 meses si el ascensor tiene capacidad para transportar personas o animales, y cada 12 meses si se encarga de transportar materiales industriales.

Si buscas una empresa que ofrezca no solo la fabricación e instalación de un ascensor, sino además el servicio de mantenimiento de ascensores, tu mejor opción es Ascensores Asteca. Nuestro equipo está completamente capacitado y certificado como especialista en ascensores.

¡Contáctanos!`
      }
    ];

    // ------- Likes (localStorage) -------
    const LS_COUNTS_KEY = 'blog_like_counts_v1';
    const LS_LIKED_KEY  = 'blog_liked_ids_v1';
    const loadCounts = () => { try { return JSON.parse(localStorage.getItem(LS_COUNTS_KEY)) || {}; } catch { return {}; } };
    const saveCounts = (o) => localStorage.setItem(LS_COUNTS_KEY, JSON.stringify(o));
    const loadLiked  = () => { try { return new Set(JSON.parse(localStorage.getItem(LS_LIKED_KEY)) || []); } catch { return new Set(); } };
    const saveLiked  = (s) => localStorage.setItem(LS_LIKED_KEY, JSON.stringify(Array.from(s)));

    document.addEventListener('DOMContentLoaded', () => {
      const counts = loadCounts();
      const liked  = loadLiked();
      document.querySelectorAll('.heart-container[data-id]').forEach(c => {
        const id   = c.dataset.id;
        const num  = c.querySelector('.like-count');
        const icon = c.querySelector('.heart-icon');
        const n    = typeof counts[id] === 'number' ? counts[id] : 0;
        if (num) num.textContent = n;
        if (liked.has(id)) { c.classList.add('liked'); icon?.classList.add('liked'); }
        else               { c.classList.remove('liked'); icon?.classList.remove('liked'); }
      });
    });

    // Llamado por onclick en el HTML (evita abrir la card)
    function toggleLike(ev, el){
      if (ev) { ev.stopPropagation(); ev.preventDefault(); }
      const id = el?.dataset?.id; if (!id) return;

      const icon = el.querySelector('.heart-icon');
      const num  = el.querySelector('.like-count');

      let counts = loadCounts();
      let liked  = loadLiked();
      let current = typeof counts[id] === 'number' ? counts[id] : 0;

      if (liked.has(id)) {
        liked.delete(id);
        el.classList.remove('liked');
        icon?.classList.remove('liked');
        current = Math.max(0, current - 1);
      } else {
        liked.add(id);
        el.classList.add('liked');
        icon?.classList.add('liked');
        current = current + 1;
      }

      counts[id] = current;
      if (num) num.textContent = current;

      saveCounts(counts);
      saveLiked(liked);
    }
    window.toggleLike = toggleLike; // global para inline onclick

    // ------- Detalle -------
    function renderDetalle(idx){
      const data = blogData[idx];
      if (!data) { console.error('Índice inválido:', idx); return; }

      const tituloEl = document.getElementById("detalle-titulo");
      const metaEl   = document.getElementById("detalle-meta");
      const imgEl    = document.getElementById("detalle-img");
      const textoEl  = document.getElementById("detalle-texto");
      const detEl    = document.getElementById("detalle-blog");
      const listaEl  = document.querySelector(".informa-section");

      if (!tituloEl || !metaEl || !imgEl || !textoEl || !detEl || !listaEl) {
        console.error("Faltan elementos del detalle. Revisa IDs: detalle-titulo, detalle-meta, detalle-img, detalle-texto, detalle-blog");
        return;
      }

      tituloEl.textContent = data.titulo || '';
      metaEl.textContent   = data.meta   || '';
      imgEl.src = data.img || '';
      imgEl.alt = data.titulo || 'Imagen del artículo';

      const html = (data.texto || '')
        .split(/\n{2,}/)
        .map(p => `<p>${p.trim()}</p>`)
        .join('');
      textoEl.innerHTML = html;

      const tagsLine = (data.keywords || '').replace(/\s*-\s*/g, ' · ').trim();
      const tagsNode = detEl.querySelector('.detalle-tags');
      if (tagsNode) tagsNode.textContent = tagsLine || '—';

      listaEl.style.display = "none";
      detEl.style.display   = "block";
      detEl.scrollIntoView({ behavior: "smooth" });
    }

    function mostrarDetalle(arg){
      const cards = document.querySelectorAll('.informa-container .card');
      let idx = -1;
      if (typeof arg === 'number') idx = arg;
      else if (arg && arg.closest) idx = Array.from(cards).indexOf(arg.closest('.card'));
      renderDetalle(idx);
    }
    function cerrarDetalle(){
      const detEl   = document.getElementById("detalle-blog");
      const listaEl = document.querySelector(".informa-section");
      if (detEl)   detEl.style.display = "none";
      if (listaEl) { listaEl.style.display = "block"; listaEl.scrollIntoView({ behavior:"smooth" }); }
    }
    // Exponer globales para los inline onclick:
    window.mostrarDetalle = mostrarDetalle;
    window.cerrarDetalle  = cerrarDetalle;
 
// === Reemplaza tu mostrarDetalle por esta versión ===
function mostrarDetalle(indice) {
  const data = blogData[indice];
  if (!data) { console.error('Índice inválido:', indice); return; }

  const tituloEl = document.getElementById("detalle-titulo");
  const metaEl   = document.getElementById("detalle-meta");
  const imgEl    = document.getElementById("detalle-img");
  const textoEl  = document.getElementById("detalle-texto");
  const tagsEl   = document.querySelector("#detalle-blog .detalle-tags");
  const listaEl  = document.querySelector(".informa-section");
  const detEl    = document.getElementById("detalle-blog");

  // Verifica que existan los nodos requeridos
  if (!tituloEl || !metaEl || !imgEl || !textoEl || !listaEl || !detEl) {
    console.error("Faltan elementos del detalle. Revisa IDs: detalle-titulo, detalle-meta, detalle-img, detalle-texto, detalle-blog");
    return;
  }

  // Pinta contenido
  tituloEl.textContent = data.titulo || '';
  metaEl.textContent   = data.meta   || '';
  imgEl.src = data.img || '';
  imgEl.alt = data.titulo || 'Imagen del artículo';

  textoEl.innerHTML = (data.texto || '')
    .split(/\n{2,}/)              // separa por líneas en blanco
    .map(parrafo => `<p>${parrafo.trim()}</p>`)
    .join("");

  // Tags (usa tu campo keywords con separador " - ")
  if (tagsEl) {
    tagsEl.textContent = (data.keywords || '').replace(/\s*-\s*/g, ' · ').trim() || '—';
  }

  // URL del post y mensaje para compartir
  const postURL  = `${window.location.origin}${window.location.pathname}?post=${indice}`;
  const mensaje  = `${data.titulo} — Mira este artículo: ${postURL}`;

  // Share: Facebook / WhatsApp / Instagram (ver nota)
  const aFb = document.getElementById("share-facebook");
  const aWa = document.getElementById("share-whatsapp");
  const aIg = document.getElementById("share-instagram");

  if (aFb) aFb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postURL)}`;
  if (aWa) aWa.href = `https://wa.me/?text=${encodeURIComponent(mensaje)}`;

  if (aIg) {
    // Instagram Web no permite prellenar un share; hacemos fallback:
    aIg.href = postURL;
    aIg.title = "Instagram no permite compartir con URL prellenada. Copiaremos el enlace.";
    // Para evitar múltiples listeners, primero limpiamos uno previo (si existiera)
    aIg.replaceWith(aIg.cloneNode(true));
    const aIgNew = document.getElementById("share-instagram");
    aIgNew.addEventListener("click", (e) => {
      // 1) Intentar Web Share API (móvil)
      if (navigator.share) {
        e.preventDefault();
        navigator.share({ title: data.titulo, text: data.titulo, url: postURL }).catch(()=>{});
        return;
      }
      // 2) Intentar copiar al portapapeles y abrir Instagram
      if (navigator.clipboard) {
        e.preventDefault();
        navigator.clipboard.writeText(postURL).then(() => {
          alert("Enlace copiado. Abre Instagram y pégalo en tu historia o bio.");
          window.open("https://www.instagram.com/", "_blank");
        }).catch(() => {
          // 3) Fallback: solo abrir el enlace del post
          window.open(postURL, "_blank");
        });
      }
    }, { once: true });
  }

  // Mostrar detalle / ocultar listado
  listaEl.style.display = "none";
  detEl.style.display = "block";
  detEl.scrollIntoView({ behavior: "smooth" });

  // Refresca la URL para permitir abrir directo con ?post=...
  history.replaceState(null, "", `?post=${indice}`);
}

// Cerrar y volver al listado
function cerrarDetalle() {
  const detEl   = document.getElementById("detalle-blog");
  const listaEl = document.querySelector(".informa-section");
  if (detEl)   detEl.style.display = "none";
  if (listaEl) { listaEl.style.display = "block"; listaEl.scrollIntoView({ behavior: "smooth" }); }
  // Limpia el query param
  history.replaceState(null, "", window.location.pathname);
}

// Abrir automáticamente si viene ?post= en la URL
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const idx = parseInt(params.get("post"), 10);
  if (!Number.isNaN(idx)) {
    // Asegura que el DOM esté listo para pintar
    setTimeout(() => mostrarDetalle(idx), 0);
  }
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
