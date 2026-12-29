# Historial del Proyecto — Scarlett Secret App

## Descripción General
App móvil PWA para Scarlett Secret — tratamientos estéticos de lujo (Olivia).
Desarrollo bajo metodología Scrum (11 sprints), con TDD y control de versiones en GitHub.

---

## SPRINT 1 — Prototipo Visual de Lujo
**Fecha:** 21 dic - 25 dic 2026 | **Estado:** ✅ COMPLETADO

### Lo que se hizo:
- **Pantalla de inicio de lujo sin login** — entrada directa y libre (requisito HU-01)
- **Splash screen** con animación Ken Burns (zoom out 1.15x → 1.0x) + Shimmer metálico dorado/champagne en el nombre "Scarlett Secret"
- **Catálogo demo** con servicios estrella: Bótox, Fillers, Lifting con precios
- **Sección Antes y Después** con placeholders reemplazables
- **Botón WhatsApp** directo preformateado
- **Pantalla de Pagos** con QR estático demo
- **Responsivo extreme** usando `clamp()` en tipografía para que entre en cualquier celular
- **Internacionalización ES-BO / EN-UK** con selector (globito 🌐 en esquina superior izquierda)
- **Manifest PWA** creado (`manifest.json`)
- **Entrega:** `prototype_sprint1.html` probado en celular via `192.168.0.9:8000`

### Archivos Sprint 1:
- `prototype_sprint1.html` (conservado como hito)
- `Source/manifest.json` (inicial)

---

## SPRINT 2 — Identidad Visual y Catálogo Completo
**Fecha:** 28 dic - 1 ene 2027 | **Estado:** ✅ COMPLETADO (adelantado)

### Lo que se hizo:
- **Logo monograma SVG** minimalista ("SS" dorado sobre círculo dorado) inline en HTML + icono PWA
- **Catálogo de 6 servicios** con fichas técnicas (duración, beneficios, cuidados post, precio exacto):
  1. Bótox Facial $150 / 30 min
  2. Fillers (Ácido Hialurónico) $220 / 45 min
  3. Lifting Facial Avanzado $300 / 60 min
  4. Limpieza Facial Profunda $80 / 50 min
  5. Peeling Químico $120 / 40 min
  6. Mesoterapia Facial $130 / 40 min
- **Ficha completa como tooltip flotante** centrado en pantalla (por encima de todo) con borde dorado, fondo oscuro y animación `luxuryModalOpen` (scale + fade 0.45s cubic-bezier)
- **Cierre del tooltip** por click fuera del área
- **Bottom-nav fija** (Catálogo / Antes-Después / Agenda) con smooth scroll sin preventDefault + `html { scroll-behavior: smooth }`
- **Estructura modularizada**: `index.html` (root) + `Source/css/styles.css` + `Source/js/app.js`
- **Splash extendido a 4 segundos** (requisito final)
- **Tests TDD**: `Source/test_catalog.py` — 8 tests automatizados (logo SVG, 6 servicios, fichas i18n, ambas lenguas, 2-3 toques, lazy images, iconos PWA, bottom-nav)
- **QA Dogfood** con skill: fixes a tooltip off-screen, JS syntax error, ciclo abrir/cerrar/reabrir, responsive 360px
- **GitHub Pages flow**: todo subido a `main` (rama única, historial lineal)

### Archivos Sprint 2:
- `index.html` (entrada única)
- `Source/css/styles.css`
- `Source/js/app.js`
- `Source/test_catalog.py`
- `Source/manifest.json` (start_url → index.html)
- `Assets/icon.svg`
- `README.md`

---

## Entregables acumulados
| Item | Estado |
|------|--------|
| Prototipo navegable en celular | ✅ |
| Splash 4s con Ken Burns + Shimmer | ✅ |
| Catálogo 6 servicios con tooltip flotante | ✅ |
| i18n ES-BO / EN-UK | ✅ |
| Bottom-nav 2-3 toques | ✅ |
| PWA instalable (manifest + icon) | ✅ |
| Tests TDD 8/8 ALL PASS | ✅ |
| GitHub `main` sincronizado | ✅ |
| Zip entregable (`Olivia_Scarlett_Sprint.zip`) | ✅ |

---

## SPRINT 8 — Panel de Administración Web y Cierre Fase 2
**Fecha:** 8 feb - 12 feb 2027 | **Estado:** ✅ COMPLETADO (adelantado)

### Lo que se hizo:
- **Panel Admin Protegido** (`admin.html` + `admin.js`): Interfaz de lujo para gestión de citas, métricas y base de clientas.
- **Acceso con Contraseña**: Capa de seguridad frontal para restringir el acceso al panel.
- **Sincronización Local**: El panel consume los datos generados por `bookingSystem` compartiendo el `localStorage`.
- **Métricas en Tiempo Real**: Conteo automático de citas del día, total de clientas e ingresos estimados basados en el catálogo.
- **Tabla de Gestión**: Visualización clara de citas con estados (confirmado/cancelado).
- **Tests TDD**: `test_admin.py` y `test_sync.py` validando la integridad del panel y la sincronización.

### Archivos Sprint 8:
- `Source/admin.html`
- `Source/js/admin.js`
- `Source/test_admin.py`
- `Source/test_sync.py`

---

## Entregables acumulados
| Item | Estado |
|------|--------|
| Prototipo navegable en celular | ✅ |
| Splash 4s con Ken Burns + Shimmer | ✅ |
| Catálogo 6 servicios con tooltip flotante | ✅ |
| i18n ES-BO / EN-UK | ✅ |
| Bottom-nav 2-3 toques | ✅ |
| PWA instalable (manifest + icon) | ✅ |
| Sistema de Reservas (Sprint 6) | ✅ |
| Notificaciones Push (Sprint 7) | ✅ |
| Panel Admin & Métricas (Sprint 8) | ✅ |
| Tests TDD 100% ALL PASS | ✅ |
| GitHub `main` sincronizado | ✅ |

---

## Próximos pasos (Fase 3 - Sprint 9)
- Integración de Pasarela de Pagos In-App (QR dinámico y tarjetas).
- Pruebas en Sandbox.
- Preparación para tiendas oficiales.
