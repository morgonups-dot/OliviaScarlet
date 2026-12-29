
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
            }, 4000);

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
    if (existing) { existing.remove(); }
    const ficha = document.getElementById('ficha-' + id);
    if (!ficha || !ficha.classList.contains('open')) return;
    const tooltip = document.createElement('div');
    tooltip.className = 'ficha-flotante';
    tooltip.innerHTML = ficha.innerHTML +
        '<button class="close-flotante" onclick="hideFloatingFicha()" style="cursor:pointer;margin-top:0.8rem;width:100%;padding:0.5rem;border:1px solid var(--gold);background:transparent;color:var(--gold);border-radius:4px;">Cerrar</button>';
    document.body.appendChild(tooltip);
}

function hideFloatingFicha() {
    const tooltip = document.querySelector('.ficha-flotante');
    if (tooltip) {
        tooltip.remove();
    }
    // Cerrar tambien la ficha acordeon para que el proximo click la abra de nuevo
    document.querySelectorAll('.ficha.open').forEach(f => f.classList.remove('open'));
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.ficha-flotante') && !e.target.closest('.service-card')) {
        hideFloatingFicha();
    }
});

        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js').catch(console.error);
            });
        }

    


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

        function initPushNotifications() {}
        function schedule24hReminder() {}

        function toggleLang() { document.getElementById('langSwitcher').classList.toggle('active'); }
        function setLang(lang) {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                el.innerText = translations[lang][key];
            });
            document.getElementById('langSwitcher').classList.remove('active');
        }

        function toggleLang() { document.getElementById('langSwitcher').classList.toggle('active'); }
        function setLang(lang) {
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                el.innerText = translations[lang][key];
            });
            document.getElementById('langSwitcher').classList.remove('active');
        }

        function handlePayment() {
            alert('Simulando conexión a pasarela bancaria... Redirigiendo a entorno Sandbox.');
            console.log('API de pago: Invocando entorno Sandbox');
        }

    
// ---- CACHÉ LOCAL (Sprint 4): catálogo, precios e info esencial ----
var SERVICE_IDS = ["botox", "fillers", "lifting", "limpieza", "peeling", "mesoterapia"];
var CACHE_KEY_PREFIX = "scarlett-cache:";

function cacheServiceData() {
    for (var i = 0; i < SERVICE_IDS.length; i++) {
        var id = SERVICE_IDS[i];
        var card = document.querySelector('.service-card[data-service="' + id + '"]');
        if (!card) continue;
        try {
            var title = card.querySelector('.service-title');
            var price = card.querySelector('.service-price');
            var desc = card.querySelector('.service-desc');
            localStorage.setItem(CACHE_KEY_PREFIX + id, JSON.stringify({
                title: title ? title.innerText : "",
                price: price ? price.innerText : "",
                desc: desc ? desc.innerText : ""
            }));
        } catch (e) { /* almacenamiento no disponible */ }
    }
}

function restoreFromCache() {
    if (navigator.onLine) return;
    for (var j = 0; j < SERVICE_IDS.length; j++) {
        var raw = null;
        try { raw = localStorage.getItem(CACHE_KEY_PREFIX + SERVICE_IDS[j]); } catch (e) {}
        if (!raw) continue;
        try {
            var data = JSON.parse(raw);
            var card = document.querySelector('.service-card[data-service="' + SERVICE_IDS[j] + '"]');
            if (card && card.querySelector('.service-title')) {
                var t = card.querySelector('.service-title');
                if (data.title) t.innerText = data.title;
                var pr = card.querySelector('.service-price');
                if (data.price) pr.innerText = data.price;
                var d = card.querySelector('.service-desc');
                if (data.desc) d.innerText = data.desc;
            }
        } catch (e) {}
    }
}

window.addEventListener('online', cacheServiceData);
window.addEventListener('offline', restoreFromCache);

document.addEventListener('DOMContentLoaded', function () {
    cacheServiceData();
    if (!navigator.onLine) restoreFromCache();
});

// Registro del Service Worker (modo offline)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
}
