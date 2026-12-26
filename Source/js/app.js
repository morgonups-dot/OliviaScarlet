
        document.addEventListener('DOMContentLoaded', () => {
            const splash = document.getElementById('splash-screen');
            const parallaxBg = document.getElementById('heroParallax');
            const staggerElements = document.querySelectorAll('.stagger-item');

            setTimeout(() => {
                splash.style.opacity = '0';
                setTimeout(() => {
                    splash.style.display = 'none';
                    triggerStaggeredFadeIn();
                }, 800);
            }, 1800);

            function triggerStaggeredFadeIn() {
                staggerElements.forEach((el, index) => {
                    setTimeout(() => { el.classList.add('visible'); }, index * 70);
                });
            }

            window.addEventListener('scroll', () => {
                const scrolled = window.scrollY;
                if (scrolled < 350) {
                    parallaxBg.style.transform = 'translateY(' + (scrolled * 0.35) + 'px)';
                }
            }, { passive: true });
        });

        function toggleFicha(id) {
    const f = document.getElementById('ficha-' + id);
    if (f) {
        f.classList.toggle('open');
    }
    showFloatingFicha(id);
}

function showFloatingFicha(id) {
    const existing = document.querySelector('.ficha-flotante');
    if (existing) {
        existing.remove();
    }
    const ficha = document.getElementById('ficha-' + id);
    if (!ficha || !ficha.classList.contains('open')) return;
    const tooltip = document.createElement('div');
    tooltip.className = 'ficha-flotante';
    tooltip.innerHTML = \`
        <div style="width: 30px; height: 12px; margin: 0 auto; border: 12px solid var(--dark-card); border-color: var(--dark-card) transparent transparent; position: absolute; bottom: -12px; left: 50%; margin-left: -6px;"></div>
        <div style="text-align: center; color: var(--light); font-size: 0.9rem;">
            <strong>Detalle</strong>
            <button class="close-flotante" onclick="hideFloatingFicha()" style="cursor: pointer; margin-top: 0.5rem; font-size: 0.8rem;">Cerrar</button>
        </div>
    \`;
    const ficha = document.getElementById('ficha-' + id);
    if (ficha) {
        ficha.parentNode.style.position = 'relative';
        ficha.parentNode.style.zIndex = '1000';
        ficha.parentNode.appendChild(tooltip);
    }
}

function hideFloatingFicha() {
    const tooltip = document.querySelector('.ficha-flotante');
    if (tooltip) {
        tooltip.remove();
    }
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.ficha-flotante') && !e.target.closest('.service-card')) {
        hideFloatingFicha();
    }
});

        // Smooth scroll for bottom nav links
        document.querySelectorAll('.bottom-nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    


        const translations = {
            es: {
                title: "Scarlett Secret",
                sub: "HAUTE ESTHETIQUE",
                tag: "Exclusividad & Estetica Avanzada",
                desc: "Tratamientos para verte mas joven y bella",
                services: "Tratamientos",
                seeMore: "Ver ficha completa",
                durLabel: "Duracion:",
                benefitsLabel: "Beneficios:",
                aftercareLabel: "Cuidados post:",
                t1: "Boxtox Facial", t1price: "$150", t1dur: "30 min",
                t1d: "Suaviza lineas de expresion y arrugas con acabado natural.",
                t1b: "Reduce arrugas de frente y contorno de ojos; efecto visible en 3-5 dias.",
                t1c: "No tocar la zona 4 h; evitar ejercicio 24 h.",
                t2: "Fillers (Acido Hialuronico)", t2price: "$220", t2dur: "45 min",
                t2d: "Relleno de labios y pomulos con armonia facial.",
                t2b: "Volumen inmediato e hidratacion profunda; dura 9-12 meses.",
                t2c: "Aplicar hielo 24 h; evitar maquillaje 12 h.",
                t3: "Lifting Facial Avanzado", t3price: "$300", t3dur: "60 min",
                t3d: "Tensado profundo sin cirugia para contorno definido.",
                t3b: "Efecto lifting inmediato y estimulacion de colageno a 3 meses.",
                t3c: "Hidratacion intensiva 48 h; evitar sol directo 1 semana.",
                t4: "Limpieza Facial Profunda", t4price: "$80", t4dur: "50 min",
                t4d: "Higiene completa con extraccion y mascarilla nutritiva.",
                t4b: "Piel libre de impurezas, poros limpios y textura uniforme.",
                t4c: "Usar protector solar; evitar exfoliantes 5 dias.",
                t5: "Peeling Quimico", t5price: "$120", t5dur: "40 min",
                t5d: "Renovacion celular para manchas y cicatrices leves.",
                t5b: "Ton uniforme, luminosidad y reduccion de manchas en 3 sesiones.",
                t5c: "Protector solar obligatorio 2 semanas; no rascar la piel.",
                t6: "Mesoterapia Facial", t6price: "$130", t6dur: "40 min",
                t6d: "Microinyecciones de vitaminas para revitalizar la piel.",
                t6b: "Hidratacion intensiva, firmeza y brillo saludable inmediato.",
                t6c: "No maquillarse 12 h; evitar saunas 48 h.",
                ba: "Resultados Antes y Despues",
                ba1: "Rejuvenecimiento Frontal", ba2: "Armonizacion de Labios",
                agenda: "Agenda y Pagos",
                wa: "Escribir por WhatsApp",
                qr: "Escanea para Pago Rapido (QR Estatico)",
                navCat: "Catalogo", navBa: "Antes/Despues", navAgenda: "Agenda"
            },
            en: {
                title: "Scarlett Secret",
                sub: "HAUTE ESTHETIQUE",
                tag: "Exclusivity & Advanced Aesthetics",
                desc: "Treatments to look younger and more beautiful",
                services: "Treatments",
                seeMore: "View full details",
                durLabel: "Duration:",
                benefitsLabel: "Benefits:",
                aftercareLabel: "Aftercare:",
                t1: "Facial Botox", t1price: "$150", t1dur: "30 min",
                t1d: "Smooths expression lines and wrinkles with a natural finish.",
                t1b: "Reduces forehead and eye contour wrinkles; visible in 3-5 days.",
                t1c: "Do not touch the area for 4 h; avoid exercise for 24 h.",
                t2: "Fillers (Hyaluronic Acid)", t2price: "$220", t2dur: "45 min",
                t2d: "Lip and cheek filling with facial harmony.",
                t2b: "Immediate volume and deep hydration; lasts 9-12 months.",
                t2c: "Apply ice for 24 h; avoid makeup for 12 h.",
                t3: "Advanced Facial Lifting", t3price: "$300", t3dur: "60 min",
                t3d: "Deep non-surgical tightening for a defined contour.",
                t3b: "Immediate lifting effect and collagen stimulation over 3 months.",
                t3c: "Intensive hydration for 48 h; avoid direct sun for 1 week.",
                t4: "Deep Cleansing Facial", t4price: "$80", t4dur: "50 min",
                t4d: "Complete hygiene with extraction and nourishing mask.",
                t4b: "Impurity-free skin, clean pores and even texture.",
                t4c: "Use sunscreen; avoid exfoliants for 5 days.",
                t5: "Chemical Peel", t5price: "$120", t5dur: "40 min",
                t5d: "Cell renewal for blemishes and mild scarring.",
                t5b: "Even tone, luminosity and blemish reduction in 3 sessions.",
                t5c: "Mandatory sunscreen for 2 weeks; do not scratch the skin.",
                t6: "Facial Mesotherapy", t6price: "$130", t6dur: "40 min",
                t6d: "Vitamin micro-injections to revitalise the skin.",
                t6b: "Intensive hydration, firmness and immediate healthy glow.",
                t6c: "No makeup for 12 h; avoid saunas for 48 h.",
                ba: "Before & After Results",
                ba1: "Forehead Rejuvenation", ba2: "Lip Harmonisation",
                agenda: "Schedule & Payments",
                wa: "Write via WhatsApp",
                qr: "Scan for Quick Payment (Static QR)",
                navCat: "Catalogue", navBa: "Before/After", navAgenda: "Book"
            }
        };

        function toggleLang() { document.getElementById('langSwitcher').classList.toggle('active'); }
        function setLang(lang) {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                el.innerText = translations[lang][key];
            });
            document.getElementById('langSwitcher').classList.remove('active');
        }
    