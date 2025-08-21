// NAV BAR * 
// Navbar scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if(window.scrollY > 50){
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Scroll to sections
document.querySelectorAll(".nav-link, .mobile-link").forEach(btn => {
  btn.addEventListener("click", e => {
    const target = btn.getAttribute("data-target");
    const section = document.getElementById(target);
    if(section) section.scrollIntoView({ behavior: "smooth" });
    // Close mobile menu if open
    mobileMenu.style.display = "none";
  });
});

// Logo scroll to top
document.getElementById("logo-btn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Instagram buttons
document.getElementById("btn-instagram-desktop").addEventListener("click", () => {
  window.open("https://www.instagram.com/macerbusinessconsulting", "_blank");
});
document.getElementById("btn-instagram-mobile").addEventListener("click", () => {
  window.open("https://www.instagram.com/macerbusinessconsulting", "_blank");
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
mobileMenuBtn.addEventListener("click", () => {
  if(mobileMenu.style.display === "flex"){
    mobileMenu.style.display = "none";
  } else {
    mobileMenu.style.display = "flex";
  }
});

//HERO

// Scroll to Contact Section
document.getElementById("btn-hero-contact").addEventListener("click", () => {
  const el = document.getElementById("contacto");
  if(el) el.scrollIntoView({ behavior: "smooth" });
});

// Scroll to Services Section
document.getElementById("btn-hero-services").addEventListener("click", () => {
  const el = document.getElementById("servicios");
  if(el) el.scrollIntoView({ behavior: "smooth" });
});

//ABOUT
// Animación con IntersectionObserver
if (typeof window !== "undefined") { // asegura ejecución en cliente
  const observerOptions = { threshold: 0.2 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observa el header
  const header = document.querySelector(".benefits-header");
  if (header) observer.observe(header);

  // Observa cada tarjeta de beneficios
  document.querySelectorAll(".benefit-card").forEach((card) => {
    if (card) observer.observe(card);
  });

  // Observa cada número de estadísticas
  document.querySelectorAll(".stat-number").forEach(stat => {
    if (stat.parentElement) observer.observe(stat.parentElement);
  });
}

//SEVICE
 const services = [
            {
                title: "Estrategia de Negocios",
                description: "Desarrollo de planes estratégicos personalizados que impulsan el crecimiento y la competitividad de tu empresa.",
                features: ["Análisis FODA", "Planificación estratégica", "Roadmaps de crecimiento"],
                icon: "fas fa-chart-line"
            },
            {
                title: "Finanzas Corporativas",
                description: "Optimización de estructura financiera, análisis de inversiones y gestión del capital para maximizar la rentabilidad.",
                features: ["Análisis financiero", "Gestión de capital", "Optimización fiscal"],
                icon: "fas fa-dollar-sign"
            },
            {
                title: "Transformación Digital",
                description: "Implementación de soluciones tecnológicas que modernizan procesos y mejoran la eficiencia operacional.",
                features: ["Automatización", "Tecnología digital", "Procesos optimizados"],
                icon: "fas fa-bolt"
            },
            {
                title: "Consultoría Operacional",
                description: "Mejora de procesos y sistemas operativos para aumentar la productividad y reducir costos.",
                features: ["Optimización procesos", "Reducción de costos", "Mejora continua"],
                icon: "fas fa-bullseye"
            },
            {
                title: "Análisis de Mercado",
                description: "Estudios profundos del mercado y la competencia para identificar oportunidades de crecimiento.",
                features: ["Investigación mercado", "Análisis competencia", "Oportunidades negocio"],
                icon: "fas fa-chart-bar"
            }
        ];

        const servicesGrid = document.getElementById("services-grid");

        services.forEach((service, index) => {
            const card = document.createElement("div");
            card.className = "service-card";
            card.style.animationDelay = `${(index + 1) * 0.1}s`;
            card.innerHTML = `
                <div class="service-icon"><i class="${service.icon}"></i></div>
                <h3 class="service-title">${service.title}</h3>
                <p class="service-desc">${service.description}</p>
                <ul class="service-features">
                    ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            `;
            servicesGrid.appendChild(card);
        });

        // Stats
        const stats = [
            { icon: "fas fa-building", number: "500+", label: "Empresas Transformadas" },
            { icon: "fas fa-calendar-alt", number: "15+", label: "Años de Experiencia" },
            { icon: "fas fa-star", number: "98%", label: "Satisfacción del Cliente" }
        ];

        const statsGrid = document.getElementById("stats-grid");
        stats.forEach((stat, index) => {
            const card = document.createElement("div");
            card.className = "stat-card";
            card.style.animationDelay = `${0.7 + (index * 0.1)}s`;
            card.innerHTML = `
                <div class="stat-icon"><i class="${stat.icon}"></i></div>
                <div class="stat-number">${stat.number}</div>
                <div class="stat-label">${stat.label}</div>
            `;
            statsGrid.appendChild(card);
        });

//partners

// Iconos SVG profesionales
        const icons = {
            heart: `<svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>`,
            lightning: `<svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 0L11 8H4L12 24L14 16H21L13 0Z"/>
            </svg>`,
            megaphone: `<svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 3C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21C20.4477 21 20 20.5523 20 20V17.7516L14.6492 16.2858C13.0518 17.3318 11.1277 18 9 18C4.58172 18 1 14.4183 1 10C1 5.58172 4.58172 2 9 2C11.1277 2 13.0518 2.66825 14.6492 3.71426L20 2.24844V4C20 3.44772 20.4477 3 21 3ZM18 4.80156L12.9508 6.21574C11.7623 5.45363 10.4311 5 9 5C6.23858 5 4 7.23858 4 10C4 12.7614 6.23858 15 9 15C10.4311 15 11.7623 14.5464 12.9508 13.7843L18 15.1984V4.80156Z"/>
            </svg>`,
            computer: `<svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 2H19C19.5523 2 20 2.44772 20 3V17C20 17.5523 19.5523 18 19 18H13V20H17V22H7V20H11V18H5C4.44772 18 4 17.5523 4 17V3C4 2.44772 4.44772 2 5 2ZM6 4V16H18V4H6Z"/>
            </svg>`,
            shield: `<svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM12 7C13.4 7 14.8 8.6 14.8 10V11.4H16V18H8V11.4H9.2V10C9.2 8.6 10.6 7 12 7ZM12 8.2C11.2 8.2 10.4 8.7 10.4 10V11.4H13.6V10C13.6 8.7 12.8 8.2 12 8.2Z"/>
            </svg>`,
            chart: `<svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 3V21H21V19H5V3H3ZM7 17H9V10H7V17ZM11 17H13V6H11V17ZM15 17H17V13H15V17Z"/>
            </svg>`
        };

        const partners = [
            {
                id: 'fundacion-tres-angeles',
                name: 'Fundación Tres Ángeles y Sonrisas',
                tagline: 'Llevando alegría y regalando sonrisas',
                description: 'Fundación dedicada a brindar apoyo y alegría a las comunidades más necesitadas.',
                icon: 'heart',
                hoverImage: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'lets-go-laguna',
                name: "Let's Go Laguna",
                tagline: 'Siempre en los mejores eventos',
                description: 'Producción de eventos de alta calidad, logística y ambientación profesional.',
                icon: 'lightning',
                hoverImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: '360-agencia',
                name: '360 Agencia de Publicidad',
                tagline: 'Que todos te vean',
                description: 'Manejo de redes sociales, campañas publicitarias y branding digital.',
                icon: 'megaphone',
                hoverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'apb-soluciones',
                name: 'APB Soluciones',
                tagline: 'We make IT happen',
                description: 'Desarrollo de aplicaciones móviles y sistemas personalizados.',
                icon: 'computer',
                hoverImage: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'capital-group',
                name: 'Capital Group',
                tagline: 'La vida es un riesgo ¡asegúrate!',
                description: 'Servicios de seguros, inversiones y asesoría patrimonial.',
                icon: 'shield',
                hoverImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=400&q=80'
            },
            {
                id: 'ernesto-cajero',
                name: 'Ernesto Cajero – Consultoría en Ventas',
                tagline: 'Detrás del miedo está el dinero',
                description: 'Mentorías, conferencias y estrategias de venta especializadas.',
                icon: 'chart',
                hoverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
            }
        ];

        const partnersGrid = document.getElementById("partners-grid");

        partners.forEach((partner, index) => {
            const card = document.createElement("div");
            card.className = "partner-card";

            // Overlay
            const overlay = document.createElement("div");
            overlay.className = "partner-overlay";
            const img = document.createElement("img");
            img.src = partner.hoverImage;
            img.alt = partner.name;
            img.loading = "lazy";
            overlay.appendChild(img);
            card.appendChild(overlay);

            // Content
            const content = document.createElement("div");
            content.className = "partner-content";

            // Icon
            const iconContainer = document.createElement("div");
            iconContainer.className = "partner-icon";
            iconContainer.innerHTML = icons[partner.icon];
            content.appendChild(iconContainer);

            // Name
            const name = document.createElement("h3");
            name.className = "partner-name";
            name.textContent = partner.name;
            content.appendChild(name);

            // Tagline
            const tagline = document.createElement("p");
            tagline.className = "partner-tagline";
            tagline.textContent = `"${partner.tagline}"`;
            content.appendChild(tagline);

            // Description
            const description = document.createElement("p");
            description.className = "partner-description";
            description.textContent = partner.description;
            content.appendChild(description);

            // Button
            const button = document.createElement("button");
            button.className = "partner-btn";
            button.innerHTML = `Conocer más <span>→</span>`;
            button.addEventListener("click", () => {
                console.log(`Conocer más sobre ${partner.name}`);
                // Aquí puedes agregar la lógica para abrir un modal, redirigir, etc.
            });
            content.appendChild(button);

            card.appendChild(content);
            partnersGrid.appendChild(card);

            // Hover effects
            card.addEventListener("mouseenter", () => {
                card.classList.add("hovered");
            });

            card.addEventListener("mouseleave", () => {
                card.classList.remove("hovered");
            });

            // Animación de entrada con delay
            setTimeout(() => {
                card.classList.add("animate-in");
            }, index * 100);
        });

        // Intersection Observer para animaciones
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);

        // Observar todas las tarjetas
        document.querySelectorAll('.partner-card').forEach(card => {
            observer.observe(card);
        });



//Beneficios 
// Animación con IntersectionObserver
        if (typeof window !== "undefined") {
            const observerOptions = { 
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        
                        // Animación especial para números de estadísticas
                        if (entry.target.classList.contains('stat')) {
                            const numberElement = entry.target.querySelector('.stat-number');
                            if (numberElement) {
                                animateNumber(numberElement);
                            }
                        }
                        
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observa el header
            const header = document.querySelector(".benefits-header");
            if (header) observer.observe(header);

            // Observa cada tarjeta de beneficios con delay
            document.querySelectorAll(".benefit-card").forEach((card, index) => {
                if (card) {
                    setTimeout(() => {
                        observer.observe(card);
                    }, index * 200);
                }
            });

            // Observa cada estadística
            document.querySelectorAll(".stat").forEach((stat, index) => {
                if (stat) {
                    setTimeout(() => {
                        observer.observe(stat);
                    }, index * 150);
                }
            });

            // Función para animar números
            function animateNumber(element) {
                const finalNumber = element.textContent;
                const isPercentage = finalNumber.includes('%');
                const isPlus = finalNumber.includes('+');
                const numericPart = parseInt(finalNumber.replace(/[^0-9]/g, ''));
                
                let currentNumber = 0;
                const increment = numericPart / 60; // Duración de animación
                
                const timer = setInterval(() => {
                    currentNumber += increment;
                    if (currentNumber >= numericPart) {
                        currentNumber = numericPart;
                        clearInterval(timer);
                    }
                    
                    let displayNumber = Math.floor(currentNumber);
                    if (isPercentage) {
                        element.textContent = displayNumber + '%';
                    } else if (isPlus) {
                        element.textContent = displayNumber + '+';
                    } else {
                        element.textContent = displayNumber;
                    }
                }, 16);
            }
        }
//FOOTER

 document.getElementById("current-year").textContent = new Date().getFullYear();

        // Botón Instagram
        document.getElementById("btn-footer-instagram").addEventListener("click", () => {
            window.open("https://www.instagram.com/macerbusinessconsulting", "_blank");
        });

        // Scroll suave para navegación
        document.querySelectorAll(".scroll-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const targetId = btn.getAttribute("data-target");
                const el = document.getElementById(targetId);
                if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                } else {
                    // Demo: scroll to top if sections don't exist
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
            });
        });

        // Demo: Privacy notice click
        document.querySelector(".legal-right").addEventListener("click", () => {
            alert("Funcionalidad de Aviso de Privacidad");
        });

// WIDGETS
 class BusinessWidgets {
            constructor() {
                this.init();
            }

            init() {
                // Elementos DOM
                this.elements = {
                    banner: document.getElementById("promo-banner"),
                    sidebar: document.getElementById("sidebar-widget"),
                    dismissBtn: document.getElementById("dismiss-btn"),
                    socialBtn: document.getElementById("social-btn"),
                    telBtn: document.querySelector(".widget-btn.tel"),
                    mailBtn: document.querySelector(".widget-btn.mail"),
                    chatBtn: document.querySelector(".widget-btn.chat")
                };

                // Configuración
                this.config = {
                    sidebarDelay: 2000,    // 2 segundos
                    bannerDelay: 8000,     // 8 segundos
                    bannerAutoHideDelay: 38000, // 38 segundos
                    phoneNumber: "+525512345678",
                    email: "contacto@macer.com",
                    whatsappMessage: "Hola, me interesa conocer más sobre sus servicios de consultoría",
                    instagramUrl: "https://www.instagram.com/macerbusinessconsulting"
                };

                this.setupEventListeners();
                this.startTimers();
            }

            setupEventListeners() {
                // Cerrar banner
                this.elements.dismissBtn?.addEventListener("click", () => {
                    this.hideBanner();
                });

                // Instagram social
                this.elements.socialBtn?.addEventListener("click", () => {
                    this.openLink(this.config.instagramUrl, '_blank');
                });

                // Botones de contacto
                this.elements.telBtn?.addEventListener("click", () => {
                    this.openLink(`tel:${this.config.phoneNumber}`, '_self');
                });

                this.elements.mailBtn?.addEventListener("click", () => {
                    this.openLink(`mailto:${this.config.email}`, '_self');
                });

                this.elements.chatBtn?.addEventListener("click", () => {
                    const whatsappUrl = `https://wa.me/${this.config.phoneNumber.replace('+', '')}?text=${encodeURIComponent(this.config.whatsappMessage)}`;
                    this.openLink(whatsappUrl, '_blank');
                });

                // Cerrar con tecla ESC
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        this.hideBanner();
                    }
                });
            }

            startTimers() {
                // Mostrar sidebar flotante
                setTimeout(() => {
                    this.showSidebar();
                }, this.config.sidebarDelay);

                // Mostrar banner
                setTimeout(() => {
                    this.showBanner();
                }, this.config.bannerDelay);

                // Ocultar banner automáticamente
                setTimeout(() => {
                    this.hideBanner();
                }, this.config.bannerAutoHideDelay);
            }

            showSidebar() {
                if (this.elements.sidebar) {
                    this.elements.sidebar.classList.remove("hide");
                    // Usar requestAnimationFrame para asegurar la animación
                    requestAnimationFrame(() => {
                        this.elements.sidebar.classList.add("show");
                    });
                }
            }

            showBanner() {
                if (this.elements.banner) {
                    this.elements.banner.classList.remove("hide");
                    requestAnimationFrame(() => {
                        this.elements.banner.classList.add("show");
                    });
                }
            }

            hideBanner() {
                if (this.elements.banner && this.elements.banner.classList.contains('show')) {
                    this.elements.banner.classList.remove("show");
                    // Esperar a que termine la animación antes de ocultar completamente
                    setTimeout(() => {
                        this.elements.banner.classList.add("hide");
                    }, 400);
                }
            }

            openLink(url, target = '_blank') {
                try {
                    window.open(url, target);
                } catch (error) {
                    console.error('Error al abrir enlace:', error);
                }
            }

            // Método para destruir los widgets si es necesario
            destroy() {
                // Limpiar timers si fuera necesario
                this.hideBanner();
                if (this.elements.sidebar) {
                    this.elements.sidebar.classList.remove("show");
                    this.elements.sidebar.classList.add("hide");
                }
            }
        }

        // Inicializar cuando el DOM esté listo
        document.addEventListener('DOMContentLoaded', () => {
            new BusinessWidgets();
        });

        // Exponer globalmente para debugging si es necesario
        window.BusinessWidgets = BusinessWidgets;

