document.addEventListener("DOMContentLoaded", () => {
    
    // 1. MENÚ RESPONSIVE MÓVIL
    const menuToggle = document.getElementById("mobile-menu");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("open");
    });

    // Cerrar menú al hacer clic en un enlace (ideal para experiencia móvil)
    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("open");
        });
    });


    // 2. ANIMACIÓN JS ELEGANTE (Intersection Observer)
    const animItems = document.querySelectorAll(".animate-item");

    const observerOptions = {
        root: null, // Usa el viewport de la pantalla
        threshold: 0.15, // Se activa cuando se ve el 15% del elemento
        rootMargin: "0px"
    };

    const appearanceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Añade un pequeño retraso secuencial (efecto cascada)
                setTimeout(() => {
                    entry.target.classList.add("appear");
                }, index * 200); // 200ms de retraso entre cada elemento
                
                // Deja de observar una vez que ya apareció
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Mandamos a observar cada componente del Hero
    animItems.forEach(item => {
        appearanceObserver.observe(item);
    });
});