/**
 * Veterinaria Dr. Alexis Salas - Funcionalidad e Interactividad
 * 
 * Este script controla:
 * 1. Menú responsivo (Hamburguesa)
 * 2. Estilos del Header al hacer Scroll (Sticky Header)
 * 3. Indicador de Sección Activa (Scrollspy)
 * 4. Enlaces de WhatsApp Dinámicos para Servicios y Estética
 * 5. Envío y Redirección del Formulario de Contacto a WhatsApp
 */

document.addEventListener('DOMContentLoaded', () => {

    // CONFIGURACIÓN: Reemplaza con el número real de la Veterinaria (sin el signo +)
    const WHATSAPP_NUMBER = '51999999999';

    // ==========================================================================
    // 1. Menú Móvil (Hamburguesa)
    // ==========================================================================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-item');

    const toggleMenu = () => {
        hamburgerBtn.classList.toggle('open');
        navMenu.classList.toggle('open');
        document.body.classList.toggle('overflow-hidden'); // Evita scroll al estar abierto
    };

    const closeMenu = () => {
        hamburgerBtn.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.classList.remove('overflow-hidden');
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    // Cerrar menú al hacer clic en un enlace de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    // ==========================================================================
    // 2. Header Sticky (Scroll Effect)
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Ejecutar en carga inicial por si hay refrescos de página en medio


    // ==========================================================================
    // 3. Indicador de Sección Activa (Scrollspy)
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    const scrollspyOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Ajustado para que marque cuando el elemento está en el centro
        threshold: 0
    };

    const scrollspyCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active-nav');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active-nav');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(scrollspyCallback, scrollspyOptions);
    sections.forEach(section => observer.observe(section));


    // ==========================================================================
    // 4. WhatsApp Enlaces Dinámicos para Servicios y Estética
    // ==========================================================================
    
    // Formateador de URLs de WhatsApp
    const getWhatsAppLink = (text) => {
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    };

    // Actualizar botones de Consulta en la sección de Servicios
    const serviceConsultBtns = document.querySelectorAll('.btn-service-consult');
    serviceConsultBtns.forEach(btn => {
        const serviceName = btn.getAttribute('data-service');
        const customMessage = `Hola Dr. Alexis Salas, quisiera consultar sobre el servicio de: ${serviceName} para mi mascota.`;
        btn.setAttribute('href', getWhatsAppLink(customMessage));
        btn.setAttribute('target', '_blank');
    });

    // Actualizar botones en la sección de Baños y Estética
    const spaQuoteBtns = document.querySelectorAll('.btn-spa-quote');
    spaQuoteBtns.forEach(btn => {
        const sizeCategory = btn.getAttribute('data-size');
        const customMessage = `Hola Dr. Alexis Salas, me interesa cotizar el servicio de Baño y Estética para un perrito de tamaño: ${sizeCategory}.`;
        btn.setAttribute('href', getWhatsAppLink(customMessage));
        btn.setAttribute('target', '_blank');
    });


    // ==========================================================================
    // 6. Carrusel de reseñas - Clientes
    // ==========================================================================
    const reviewsTrack = document.getElementById('reviews-track');
    const prevBtn = document.getElementById('review-prev');
    const nextBtn = document.getElementById('review-next');
    const dotsContainer = document.getElementById('reviews-dots');
    const reviewCards = document.querySelectorAll('.review-card');
    let currentIndex = 0;
    const totalCards = reviewCards.length;
    const cardsPerView = () => {
        if (window.innerWidth <= 576) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    };
    const updateCarousel = () => {
        const perView = cardsPerView();
        const offset = -(currentIndex * (100 / perView));
        reviewsTrack.style.transform = `translateX(${offset}%)`;
        // Update dots
        const activeDot = dotsContainer.querySelector('.review-dot.active');
        if (activeDot) activeDot.classList.remove('active');
        const newDot = dotsContainer.querySelector(`.review-dot[data-index='${currentIndex}']`);
        if (newDot) newDot.classList.add('active');
    };
    const createDots = () => {
        dotsContainer.innerHTML = '';
        const perView = cardsPerView();
        const dotCount = Math.ceil(totalCards / perView);
        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('button');
            dot.className = 'review-dot';
            dot.dataset.index = i;
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        }
    };
    // Navigation handlers
    prevBtn.addEventListener('click', () => {
        const perView = cardsPerView();
        currentIndex = Math.max(0, currentIndex - 1);
        updateCarousel();
    });
    nextBtn.addEventListener('click', () => {
        const perView = cardsPerView();
        const maxIndex = Math.max(0, Math.ceil(totalCards / perView) - 1);
        currentIndex = Math.min(maxIndex, currentIndex + 1);
        updateCarousel();
    });
    // Recalculate on resize
    window.addEventListener('resize', () => {
        createDots();
        currentIndex = 0;
        updateCarousel();
    });
    // Initialize carousel
    createDots();
    updateCarousel();

    // ==========================================================================
    // 7. Carrusel de servicios
    // ==========================================================================
    const servicesTrack = document.getElementById('services-track');
    const servicePrevBtn = document.getElementById('service-prev');
    const serviceNextBtn = document.getElementById('service-next');
    const servicesDotsContainer = document.getElementById('services-dots');
    const serviceItems = document.querySelectorAll('.service-item');
    
    let servicesIndex = 0;
    const totalServices = serviceItems.length;
    const AUTO_PLAY_INTERVAL = 4250; // 4.25 segundos
    let autoPlayTimer = null;

    const servicesCardsPerView = () => {
        if (window.innerWidth <= 576) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    };

    const updateServicesCarousel = () => {
        const perView = servicesCardsPerView();
        const offset = -(servicesIndex * (100 / perView));
        servicesTrack.style.transform = `translateX(${offset}%)`;
        
        // Update dots
        const activeDot = servicesDotsContainer.querySelector('.service-dot.active');
        if (activeDot) activeDot.classList.remove('active');
        const newDot = servicesDotsContainer.querySelector(`.service-dot[data-index='${servicesIndex}']`);
        if (newDot) newDot.classList.add('active');
    };

    const createServicesDots = () => {
        servicesDotsContainer.innerHTML = '';
        const perView = servicesCardsPerView();
        const dotCount = Math.ceil(totalServices / perView);
        for (let i = 0; i < dotCount; i++) {
            const dot = document.createElement('button');
            dot.className = 'service-dot';
            dot.dataset.index = i;
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                servicesIndex = i;
                updateServicesCarousel();
                resetAutoPlay();
            });
            servicesDotsContainer.appendChild(dot);
        }
    };

    const startAutoPlay = () => {
        stopAutoPlay();
        autoPlayTimer = setInterval(() => {
            const perView = servicesCardsPerView();
            const maxIndex = Math.max(0, Math.ceil(totalServices / perView) - 1);
            if (servicesIndex >= maxIndex) {
                servicesIndex = 0;
            } else {
                servicesIndex++;
            }
            updateServicesCarousel();
        }, AUTO_PLAY_INTERVAL);
    };

    const stopAutoPlay = () => {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
    };

    const resetAutoPlay = () => {
        startAutoPlay();
    };

    // Navigation handlers
    if (servicePrevBtn) {
        servicePrevBtn.addEventListener('click', () => {
            const perView = servicesCardsPerView();
            if (servicesIndex === 0) {
                const maxIndex = Math.max(0, Math.ceil(totalServices / perView) - 1);
                servicesIndex = maxIndex;
            } else {
                servicesIndex--;
            }
            updateServicesCarousel();
            resetAutoPlay();
        });
    }

    if (serviceNextBtn) {
        serviceNextBtn.addEventListener('click', () => {
            const perView = servicesCardsPerView();
            const maxIndex = Math.max(0, Math.ceil(totalServices / perView) - 1);
            if (servicesIndex >= maxIndex) {
                servicesIndex = 0;
            } else {
                servicesIndex++;
            }
            updateServicesCarousel();
            resetAutoPlay();
        });
    }

    // Pause on hover
    const carouselWrapper = document.querySelector('.services-carousel-wrapper');
    if (carouselWrapper) {
        carouselWrapper.addEventListener('mouseenter', stopAutoPlay);
        carouselWrapper.addEventListener('mouseleave', startAutoPlay);
    }

    // Recalculate on resize
    window.addEventListener('resize', () => {
        createServicesDots();
        servicesIndex = 0;
        updateServicesCarousel();
        resetAutoPlay();
    });

    // Initialize carousel
    if (servicesTrack && servicesDotsContainer && serviceItems.length > 0) {
        createServicesDots();
        updateServicesCarousel();
        startAutoPlay();
    }


    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Obtener valores del formulario
            const userName = document.getElementById('user-name').value.trim();
            const petName = document.getElementById('pet-name').value.trim();
            const serviceRequired = document.getElementById('service-required').value;
            const userMessage = document.getElementById('user-message').value.trim();

            // Validación simple adicional
            if (!userName || !petName || !serviceRequired || !userMessage) {
                showFeedback('Por favor, completa todos los campos obligatorios.', 'error');
                return;
            }

            // Crear el mensaje personalizado para WhatsApp
            const waMessage = `*Nueva Consulta Web - Veterinaria Dr. Alexis Salas*\n\n` +
                              `• *Cliente:* ${userName}\n` +
                              `• *Mascota:* ${petName}\n` +
                              `• *Servicio solicitado:* ${serviceRequired}\n` +
                              `• *Mensaje:* ${userMessage}`;

            // Mostrar retroalimentación de éxito en la web
            showFeedback('¡Cita / Consulta preparada con éxito! Redirigiéndote a WhatsApp para finalizar tu reserva...', 'success');

            // Limpiar formulario después de un breve delay
            setTimeout(() => {
                contactForm.reset();
                formFeedback.style.display = 'none';
                
                // Redirigir a WhatsApp en una pestaña nueva
                window.open(getWhatsAppLink(waMessage), '_blank');
            }, 2000);
        });
    }

    // Función para mostrar mensajes de estado en el formulario
    const showFeedback = (text, type) => {
        formFeedback.textContent = text;
        formFeedback.className = `form-feedback-message ${type}`;
        formFeedback.style.display = 'block';
    };
});
