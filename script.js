// --- Filtro por categoría ---
const filterButtons = document.querySelectorAll('.filter-btn');
const productSections = document.querySelectorAll('.products-section');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Quitar clase activa de todos los botones
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    productSections.forEach(section => {
      if (filter === 'all' || section.getAttribute('data-category') === filter) {
        section.style.display = 'block';
      } else {
        section.style.display = 'none';
      }
    });

    // Mostrar todos si el filtro es "all"
    if (filter === 'all') {
      productSections.forEach(s => s.style.display = 'block');
    }
  });
});

// --- Botón scroll arriba ---
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.add('show');
  } else {
    scrollBtn.classList.remove('show');
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Animación al hacer scroll para las secciones ---
const sections = document.querySelectorAll('section');
function checkVisibility() {
  const triggerBottom = window.innerHeight * 0.85;
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);

// --- Modo oscuro automático según sistema ---
function applyDarkMode(e) {
  if (e.matches) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
darkModeMediaQuery.addListener(applyDarkMode);
applyDarkMode(darkModeMediaQuery);
