document.addEventListener('DOMContentLoaded', function() {
  // Menú desplegable
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const dropdownMenu = document.querySelector('.dropdown-menu');

  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener('click', function(e) {
      e.preventDefault();
      dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
    });

    // Cerrar al hacer clic en una opción
    dropdownMenu.addEventListener('click', function(e) {
      if (e.target.tagName === 'A') {
        dropdownMenu.style.display = 'none';
      }
    });

    // Cerrar al hacer clic fuera
    document.addEventListener('click', function(e) {
      if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.style.display = 'none';
      }
    });
  }

  // Productos Pelikano
  const pelikanoContainer = document.getElementById('products-container');
  if (pelikanoContainer) {
  const productosPelikano = [
  {
    id: 1,
    nombre: "Melamina Wengue",
    grosor: "18mm",
    precio: "S/ 249.00", 
    img: "img/pelikano/WENGUE.PNG" //Imagen modificada
  },
  {
    id: 2,
    nombre: "Melamina Blanco",
    grosor: "16mm",
    precio: "S/ 239.00", 
    img: "img/pelikano/blanco.png" 
  },
  {
    id: 3,
    nombre: "Melamina Roble Negro",
    grosor: "18mm",
    precio: "S/ 259.00", 
    img: "img/pelikano/roble negro.png" 
  },
  {
    id: 4,
    nombre: "Melamina Cemento",
    grosor: "18mm",
    precio: "S/ 279.00", 
    img: "img/pelikano/cemento.png" 
  },
  { 
    id: 5, 
    nombre: "Melamina  Panela", 
    grosor: "18mm", 
    precio: "S/ 280.00", 
    color: "gris",
    img: "img/pelikano/panela.png"  
  },
  { 
    id: 7, 
    nombre: "Melamina  RobleGris", 
    grosor: "18mm", 
    precio: "S/ 250.00", 
    color: "gris",
    img: "img/pelikano/roble gris.png"  
  },
  { 
    id: 8, 
    nombre: "Melamina Duna", 
    grosor: "18mm", 
    precio: "S/ 250.00", 
    color: "gris",
    img: "img/pelikano/images.jpeg"  
  },
  { 
    id: 9, 
    nombre: "Melamina Macadamia", 
    grosor: "18mm", 
    precio: "S/ 250.00", 
    color: "gris",
    img: "img/pelikano/macadamia.png"  
  },
  { 
    id: 10, 
    nombre: "Melamina Bellota", 
    grosor: "18mm", 
    precio: "S/ 250.00", 
    color: "gris",
    img: "img/pelikano/bellota.png"  
  },
  { 
    id: 11, 
    nombre: "Melamina Nacar ", 
    grosor: "18mm", 
    precio: "S/ 250.00", 
    color: "gris",
    img: "img/pelikano/nacar.png"  
  },
  { 
    id: 12, 
    nombre: "Melamina Cedro", 
    grosor: "18mm", 
    precio: "S/ 250.00", 
    color: "gris",
    img: "img/pelikano/cedro.png"  
  },
  { 
    id: 13, 
    nombre: "Melamina Roveere ", 
    grosor: "18mm", 
    precio: "S/ 300.00", 
    color: "gris",
    img: "img/pelikano/roveere.png"  

  },
  { 
    id: 14, 
    nombre: "Melamina Oceano", 
    grosor: "18mm", 
    precio: "S/ 250.00", 
    color: "gris",
    img: "img/pelikano/oceano.png"  
  },
];

    productosPelikano.forEach(producto => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${producto.img}" alt="${producto.nombre}" class="product-img">
        <div class="product-info">
          <h3>${producto.nombre}</h3>
          <p class="product-spec">${producto.grosor}</p>
          <p class="product-price">${producto.precio}</p>
          <button class="btn-consultar">Consultar</button>
        </div>
      `;
      pelikanoContainer.appendChild(card);
    });
  }

  // Productos Hispanos
  const hispanosContainer = document.getElementById('hispanos-products-container');
  if (hispanosContainer) {
    const productosHispanos = [
      {
      id: 1,
      nombre: "Melamina Amarillo",
      grosor: "18mm",
      precio: "S/ 269.00",
      img: "img/hispano/amarillo.png"
    },
    {
      id: 2,
      nombre: "Melamina Cedro",
      grosor: "18mm",
      precio: "S/ 249.00",
      img: "img/hispano/cedro..png"
    },
    {
      id: 3,
      nombre: "Melamina Centtuty",
      grosor: "18mm",
      precio: "S/ 259.00",
      img: "img/hispano/centuty th.PNG"
    },
    {
      id: 4,
      nombre: "Melamina Chiavenna",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/chiavenna.PNG"
    },
    {
      id: 5,
      nombre: "Melamina Damasco",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/damasco.PNG"
    },
    {
      id: 6,
      nombre: "Melamina Dolcetto",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/dolcetto.PNG"
    },
    {
      id: 7,
      nombre: "Melamina Duquesa",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/duquesa th.PNG"
    },
    {
      id: 8,
      nombre: "Melamina Entablado Natural",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/entablado natural.PNG"
    },
    {
      id: 9,
      nombre: "Melamina Gis Grafito",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/gris grafito.PNG"
    },
    {
      id: 10,
      nombre: "Melamina Gris Suave",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/gris suave.PNG"
    },
    {
      id: 11,
      nombre: "Melamina Habana",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/habana.PNG"
    },
    {
      id: 12,
      nombre: "Melamina Haya",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/haya.PNG"
    },
    {
      id: 13,
      nombre: "Melamina Lila Floral",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/lila floral.PNG"
    },
    {
      id: 14,
      nombre: "Melamina Marbella",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/marbella th.PNG"
    },
    {
      id: 15,
      nombre: "Melamina Marmol Nevada",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/marmol nevada.PNG"
    },
    {
      id: 16,
      nombre: "Melamina Marquina",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/marquina.PNG"
    },
    {
      id: 17,
      nombre: "Melamina Monaco",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/monaco.PNG"
    },
    {
      id: 18,
      nombre: "Melamina Naranja",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/naranja.PNG"
    },
    {
      id: 19,
      nombre: "Melamina Negro",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/negro.PNG"
    },
    {
      id: 20,
      nombre: "Melamina Pietra Caspio",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/pietra caspio.PNG"
    },
    {
      id: 21,
      nombre: "Melamina Rosado Bebe",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/rosado bebe.PNG"
    },
    {
      id: 22,
      nombre: "Melamina Sapelli",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/sapelli.PNG"
    },
    {
      id: 23,
      nombre: "Melamina Taupe",
      grosor: "18mm",
      precio: "S/ 279.00",
      img: "img/hispano/taupe.PNG"
    },
    ];

    productosHispanos.forEach(producto => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${producto.img}" alt="${producto.nombre}" class="product-img">
        <div class="product-info">
          <h3>${producto.nombre}</h3>
          <p class="product-spec">${producto.grosor}</p>
          <p class="product-price">${producto.precio}</p>
          <button class="btn-consultar">Consultar</button>
        </div>
      `;
      hispanosContainer.appendChild(card);
    });
  }
});
// =============== CARRUSEL AUTOMÁTICO (SOLO BOTÓN VER CATÁLOGO) ===============
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.carousel-slide');
  const indicatorsContainer = document.getElementById('carouselIndicators');
  let currentSlide = 0;

  // Crear indicadores
  slides.forEach((_, index) => {
    const indicator = document.createElement('div');
    indicator.classList.add('indicator');
    if (index === 0) indicator.classList.add('active');
    indicator.addEventListener('click', () => goToSlide(index));
    indicatorsContainer.appendChild(indicator);
  });

  function updateIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }

  function goToSlide(index) {
    currentSlide = index;
    const offset = -currentSlide * 100;
    document.querySelector('.carousel-slides').style.transform = `translateX(${offset}%)`;
    updateIndicators();
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
  }

  // Cambiar cada 5 segundos
  setInterval(nextSlide, 5000);
});

// === CARRUSELES MÚLTIPLES AUTOMÁTICOS ===
document.addEventListener('DOMContentLoaded', function() {
  const carousels = document.querySelectorAll('.mini-carousel');
  const allIntervals = [];

  carousels.forEach((carousel, carouselIndex) => {
    const slides = carousel.querySelectorAll('.mini-slide');
    const totalSlides = slides.length;
    let currentIndex = 0;

    // Función para actualizar este carrusel
    function updateCarousel() {
      carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    // Auto-play
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateCarousel();
    }, 4000); // Cambia cada 4 segundos

    allIntervals.push(interval);

    // Botones de navegación
    const prevBtn = document.querySelector(`.mini-btn.prev[data-target="${carouselIndex}"]`);
    const nextBtn = document.querySelector(`.mini-btn.next[data-target="${carouselIndex}"]`);

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
        resetInterval(carouselIndex);
      });

      nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
        resetInterval(carouselIndex);
      });
    }

    // Reinicia el intervalo al interactuar
    function resetInterval(index) {
      clearInterval(allIntervals[index]);
      allIntervals[index] = setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
      }, 4000);
    }
  });
});

