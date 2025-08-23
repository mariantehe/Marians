// Cargar la navbar
fetch('./navbar.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('navbar-placeholder').innerHTML = data;

    // Inicializar eventos después de cargar la navbar
    const navbarLinks = document.querySelector('.navbar-links');
    const hoverEffect = document.querySelector('.hover-effect');
    const links = navbarLinks.querySelectorAll('a');
    const toggleButton = document.querySelector('.navbar-toggle');

    // Efecto de hover
    links.forEach(link => {
      link.addEventListener('mouseenter', () => {
        const linkRect = link.getBoundingClientRect();
        const navbarRect = navbarLinks.getBoundingClientRect();
        hoverEffect.style.width = `${linkRect.width}px`;
        hoverEffect.style.transform = `translateX(${linkRect.left - navbarRect.left}px)`;
      });

      link.addEventListener('mouseleave', () => {
        hoverEffect.style.width = '0';
      });

      // Resaltar enlace activo
      if (link.href === window.location.href) {
        link.classList.add('active');
      }
    });

    // Menú hamburguesa
    toggleButton.addEventListener('click', () => {
      navbarLinks.classList.toggle('active');
      toggleButton.setAttribute('aria-expanded', navbarLinks.classList.contains('active'));
    });
  })
  .catch(error => console.error('Error al cargar la navbar:', error));