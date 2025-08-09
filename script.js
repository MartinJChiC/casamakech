// ===== VARIABLES GLOBALES =====
        let isScrolled = false;
        let currentTheme = 'light';
        let isMobileMenuOpen = false;
        
        // URLs de imágenes para el lightbox (coinciden con las del CSS)
        const galleryImages = [
            'img/1.jpg',  // Imagen 1
            'img/2.jpg',  // Imagen 2
            'img/3.jpg',  // Imagen 3
            'img/4.jpg',  // Imagen 4
            'img/5.jpg',  // Imagen 5
            'img/6.jpg'   // Imagen 6
        ];
        
        // ===== FUNCIÓN PRINCIPAL DE SCROLL CON EFECTOS =====
        function scrollToSection(sectionId) {
            const target = document.getElementById(sectionId);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                updateActiveNavButton(sectionId);
                
                // Cerrar menú móvil si está abierto
                if (isMobileMenuOpen) {
                    toggleMobileMenu();
                }
            }
        }
        
        // ===== ACTUALIZAR NAVEGACIÓN ACTIVA =====
        function updateActiveNavButton(activeSection) {
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            const buttons = document.querySelectorAll('.nav-menu button.nav-link');
            const sectionMap = {
                'home': 0,
                'about': 1, 
                'menu': 2,
                'gallery': 3,
                'testimonials': 4,
                'contact': 5
            };
            
            if (sectionMap[activeSection] !== undefined && buttons[sectionMap[activeSection]]) {
                buttons[sectionMap[activeSection]].classList.add('active');
            }
        }
        
        // ===== NAVEGACIÓN ACTIVA AL HACER SCROLL =====
        function updateActiveNav() {
            const sections = document.querySelectorAll('section[id]');
            let current = 'home';
            const scrollPosition = window.pageYOffset + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = sectionId;
                }
            });
            
            updateActiveNavButton(current);
        }
        
        // ===== EFECTOS DE NAVBAR AL HACER SCROLL =====
        function updateNavbarOnScroll() {
            const navbar = document.querySelector('.navbar');
            const currentScrolled = window.pageYOffset > 50;
            
            if (currentScrolled !== isScrolled) {
                isScrolled = currentScrolled;
                navbar.classList.toggle('scrolled', isScrolled);
            }
        }
        
        // ===== ANIMACIONES AL HACER SCROLL MEJORADAS =====
        function revealOnScroll() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);
            
            // Observar elementos con animaciones
            document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .stagger-animation').forEach(el => {
                observer.observe(el);
            });
        }
        
        // ===== TOGGLE MODO OSCURO MEJORADO =====
        function toggleTheme() {
            const body = document.body;
            const themeToggle = document.querySelector('.theme-toggle');
            
            if (currentTheme === 'light') {
                body.setAttribute('data-theme', 'dark');
                themeToggle.innerHTML = '☀️';
                currentTheme = 'dark';
            } else {
                body.removeAttribute('data-theme');
                themeToggle.innerHTML = '🌙';
                currentTheme = 'light';
            }
            
            // Guardar preferencia con animación
            localStorage.setItem('theme', currentTheme);
            
            // Animación de transición
            body.style.transition = 'all 0.3s ease';
            setTimeout(() => {
                body.style.transition = '';
            }, 300);
        }
        
        // ===== CARGAR TEMA GUARDADO =====
        function loadSavedTheme() {
            const savedTheme = localStorage.getItem('theme');
            const themeToggle = document.querySelector('.theme-toggle');
            
            if (savedTheme === 'dark') {
                document.body.setAttribute('data-theme', 'dark');
                themeToggle.innerHTML = '☀️';
                currentTheme = 'dark';
            } else {
                currentTheme = 'light';
            }
        }
        
        // ===== MENÚ MÓVIL MEJORADO =====
        function toggleMobileMenu() {
            const navMenu = document.querySelector('.nav-menu');
            const mobileMenu = document.querySelector('.mobile-menu');
            const body = document.body;
            
            isMobileMenuOpen = !isMobileMenuOpen;
            
            if (isMobileMenuOpen) {
                navMenu.classList.add('active');
                mobileMenu.classList.add('active');
                body.style.overflow = 'hidden';
            } else {
                navMenu.classList.remove('active');
                mobileMenu.classList.remove('active');
                body.style.overflow = 'auto';
            }
        }
        
        // ===== LIGHTBOX PARA GALERÍA =====
        function openLightbox(index) {
            const lightbox = document.getElementById('lightbox');
            const lightboxImage = document.getElementById('lightboxImage');
            
            lightboxImage.src = galleryImages[index];
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        function closeLightbox() {
            const lightbox = document.getElementById('lightbox');
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        // ===== SMOOTH SCROLL PARA ENLACES LEGACY =====
        function initSmoothScroll() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const href = this.getAttribute('href');
                    const targetId = href.substring(1);
                    scrollToSection(targetId);
                });
            });
        }
        
        // ===== EFECTOS DE HOVER DINÁMICOS =====
        function initDynamicEffects() {
            // Efecto de cursor personalizado
            const cursor = document.createElement('div');
            cursor.className = 'custom-cursor';
            cursor.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                background: var(--accent-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transition: transform 0.1s ease;
                opacity: 0;
                mix-blend-mode: difference;
            `;
            document.body.appendChild(cursor);
            
            document.addEventListener('mousemove', (e) => {
                cursor.style.left = e.clientX - 10 + 'px';
                cursor.style.top = e.clientY - 10 + 'px';
                cursor.style.opacity = '1';
            });
            
            document.addEventListener('mouseleave', () => {
                cursor.style.opacity = '0';
            });
            
            // Efectos especiales en elementos interactivos
            document.querySelectorAll('.btn, .nav-link, .gallery-item').forEach(element => {
                element.addEventListener('mouseenter', () => {
                    cursor.style.transform = 'scale(2)';
                });
                
                element.addEventListener('mouseleave', () => {
                    cursor.style.transform = 'scale(1)';
                });
            });
        }
        
        // ===== EVENTOS DE SCROLL OPTIMIZADOS =====
        let ticking = false;
        function handleScroll() {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateActiveNav();
                    updateNavbarOnScroll();
                    ticking = false;
                });
                ticking = true;
            }
        }
        
        // ===== INICIALIZACIÓN =====
        function init() {
            loadSavedTheme();
            revealOnScroll();
            initSmoothScroll();
            initDynamicEffects();
            
            // Animación inicial del hero
            setTimeout(() => {
                const heroContent = document.querySelector('.hero-content');
                if (heroContent) {
                    heroContent.style.transform = 'translateY(0)';
                    heroContent.style.opacity = '1';
                }
            }, 100);
        }
        
        // ===== EVENTOS =====
        window.addEventListener('scroll', handleScroll);
        
        window.addEventListener('resize', () => {
            if (window.innerWidth > 968 && isMobileMenuOpen) {
                toggleMobileMenu();
            }
        });
        
        // Cerrar menú móvil al clickear fuera
        document.addEventListener('click', (e) => {
            const navMenu = document.querySelector('.nav-menu');
            const mobileMenu = document.querySelector('.mobile-menu');
            
            if (isMobileMenuOpen && !navMenu.contains(e.target) && !mobileMenu.contains(e.target)) {
                toggleMobileMenu();
            }
        });
        
        // Navegación por teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (isMobileMenuOpen) {
                    toggleMobileMenu();
                }
                closeLightbox();
            }
        });
        
        // ===== INICIALIZACIÓN AL CARGAR DOM =====
        document.addEventListener('DOMContentLoaded', init);
        
        // ===== LAZY LOADING PARA IMÁGENES FUTURAS =====
        function initLazyLoading() {
            if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver((entries, observer) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            if (img.dataset.src) {
                                img.src = img.dataset.src;
                                img.classList.remove('lazy');
                                observer.unobserve(img);
                            }
                        }
                    });
                });
                
                document.querySelectorAll('img[data-src]').forEach(img => {
                    imageObserver.observe(img);
                });
            }
        }
        
        // ===== INICIALIZACIÓN COMPLETA =====
        document.addEventListener('DOMContentLoaded', () => {
            init();
            initLazyLoading();
        });
        
        // Performance optimizations
        const fontPreload = document.createElement('link');
        fontPreload.rel = 'preload';
        fontPreload.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap';
        fontPreload.as = 'style';
        document.head.appendChild(fontPreload);