# Plan — Sprint 2: Identidad Visual Definitiva y Catálogo Completo

## Goal
Aplicar el branding real de Scarlett Secret (logo minimalista + paleta final) al prototipo existente y convertir el catálogo demo en un catálogo interactivo completo con fichas técnicas detalladas, imágenes reales de alta calidad y navegación táctil "a prueba de errores" (2-3 toques máximo).

## Current context / assumptions

**Repo:** `C:/Users/P/Desktop/Olivia` (git local, remoto `https://github.com/morgonups-dot/OliviaScarlet.git`, rama `main`).
Git se ejecuta con la ruta completa `"C:\Program Files\Git\cmd\git.exe"` (el PATH de Hermes lo bloquea). La identidad git ya está configurada en el repo (user.name `morgonups-dot`).

**Archivos existentes:**
- `Source/prototype_sprint1.html` — prototipo funcional: splash con shimmer/Ken Burns, staggered fade-in, parallax, lazy-loading por secciones, i18n ES-BO/EN-UK vía objeto `translations` + atributos `data-i18n`, botón `🌐` con `toggleLang()`/`setLang()`. Paleta provisional: `--scarlett:#8b0000`, `--gold:#d4af37`, `--champagne:#fae1c3`, `--dark:#0a0a0a`.
- `Source/manifest.json` — PWA básico sin iconos.
- `Assets/` — vacía (destinada a logo, iconos y fotos reales).
- `Documentation/` — cuestionario y plan Scrum (fuente de requisitos).

**Supuestos:**
- Olivia aún no entregó fotos reales ni logo final. Se usan placeholders de alta calidad (Unsplash) con nombres claros (`Assets/` queda lista para el reemplazo 1:1 cuando lleguen los archivos reales).
- Paleta final propuesta (pendiente de aprobación de Olivia, pero se implementa ya para poder mostrarla): fondo `#0a0a0a`, dorado `#d4af37`, champagne `#fae1c3`, escarlata `#8b0000` — la actual, formalizada como tokens.
- Los 3 tratamientos estrella (bótox, fillers, lifting) se amplían a un catálogo de 6 servicios con ficha técnica: beneficios, duración, precio exacto, cuidados post-tratamiento.
- Todo texto nuevo se agrega a los dos idiomas (es/en) en el objeto `translations`.

## Architecture / proposed approach

Se evoluciona el prototipo Sprint 1 en un nuevo archivo `Source/catalog.html` (el Sprint 1 queda intacto como referencia/hito), reutilizando el sistema de estilos, animaciones e i18n ya probado. La ficha de detalle de cada tratamiento será una vista expandible tipo "acordeón" dentro de la misma página (sin rutas ni JS framework), cumpliendo el requisito "2-3 toques". El logo será un monograma SVG minimalista inline (`SS` con serif dorada) para no depender de assets externos. Las imágenes usan `loading="lazy"` y `<picture>`-style srcset simple.

## Step-by-step tasks

### Tarea 0 — Rama de trabajo
```bash
cd C:/Users/P/Desktop/Olivia
"C:\Program Files\Git\cmd\git.exe" checkout -b sprint-2
```
**Verificación:** `git branch` muestra `* sprint-2`.

### Tarea 1 — Logo SVG monograma (TDD)
1. **Test primero** — crear `Source/test_catalog.py` (pytest-style, ejecutable con python puro como el del Sprint 1):
```python
import os, re

HTML = "C:/Users/P/Desktop/Olivia/Source/catalog.html"

def read():
    assert os.path.exists(HTML), "catalog.html does not exist"
    return open(HTML, encoding="utf-8").read()

def test_logo_svg_present():
    c = read()
    assert "<svg" in c and "monogram" in c, "Debe existir el monograma SVG del logo"

def test_catalog_six_services():
    c = read()
    assert len(re.findall(r'class="service-card', c)) == 6, "6 fichas de servicio"

def test_ficha_tecnica_fields():
    c = read()
    # Cada tarjeta debe tener: duracion, precio, beneficios y cuidados
    assert c.count("data-i18n=") >= 30, "Textos i18n completos"
    for k in ["t1dur","t4dur","benefitsLabel","aftercareLabel"]:
        assert f'data-i18n="{k}"' in c or f'"{k}":' in c, f"Falta campo {k}"

def test_i18n_both_langs():
    c = read()
    assert '"es"' in c and '"en"' in c
    assert "Tratamientos" in c and "Treatments" in c

def test_max_three_taps():
    c = read()
    # Acordeón: la ficha abre con 1 toque desde el catálogo
    assert "toggleFicha" in c or "details-toggle" in c, "Abrir ficha con un toque"

def test_images_lazy():
    c = read()
    assert 'loading="lazy"' in c, "Imágenes con carga diferida"

def test_manifest_icons():
    m = open("C:/Users/P/Desktop/Olivia/Source/manifest.json", encoding="utf-8").read()
    assert '"icons"' in m, "manifest.json debe declarar iconos"

if __name__ == "__main__":
    for f in [test_logo_svg_present, test_catalog_six_services, test_ficha_tecnica_fields,
              test_i18n_both_langs, test_max_three_taps, test_images_lazy, test_manifest_icons]:
        f(); print(f.__name__, "OK")
    print("ALL PASS")
```
2. **Verificar fallo (RED):**
```bash
python "C:/Users/P/AppData/Local/hermes/cache/scratch/test_catalog.py"
```
Esperado: `AssertionError: catalog.html does not exist` (o similar). Copiar el test a `Source/test_catalog.py` para el repo.
3. **Implementar (GREEN):** crear `Source/catalog.html` — partir de `prototype_sprint1.html` (copiar su `<head>`, estilos base y bloque `translations`) y añadir:
   - Logo SVG inline en el header:
```html
<svg class="logo-mono" width="64" height="64" viewBox="0 0 64 64" aria-label="Scarlett Secret monogram">
  <circle cx="32" cy="32" r="30" fill="none" stroke="#d4af37" stroke-width="1.5"/>
  <text x="32" y="41" text-anchor="middle" font-family="Playfair Display, serif"
        font-size="26" fill="#d4af37" letter-spacing="1">SS</text>
</svg>
```
   - CSS del logo: `.logo-mono { margin: 0 auto 0.8rem; display: block; }` y en splash sustituir el `<h1>` por el SVG + título.
4. **Verificar pase:** `python Source/test_catalog.py` → `ALL PASS` para `test_logo_svg_present`.

### Tarea 2 — Catálogo de 6 servicios con ficha técnica (acordeón)
1. Copiar el prototipo a `Source/catalog.html` si no existe aún.
2. Reemplazar la sección `.services-grid` por 6 `service-card`, cada una:
```html
<article class="service-card stagger-item" data-service="botox">
  <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=70"
       alt="Bótox" loading="lazy" class="service-img">
  <div class="service-header">
    <span class="service-title" data-i18n="t1">Bótox Facial</span>
    <span class="service-price" data-i18n="t1price">$150</span>
  </div>
  <p class="service-desc" data-i18n="t1d">Suaviza líneas de expresión...</p>
  <button class="ficha-toggle" onclick="toggleFicha('botox')" data-i18n="seeMore">Ver ficha completa</button>
  <div class="ficha" id="ficha-botox" hidden>
    <p><strong data-i18n="durLabel">Duración:</strong> <span data-i18n="t1dur">30 min</span></p>
    <p><strong data-i18n="benefitsLabel">Beneficios:</strong> <span data-i18n="t1b">…</span></p>
    <p><strong data-i18n="aftercareLabel">Cuidados post:</strong> <span data-i18n="t1c">…</span></p>
  </div>
</article>
```
   Servicios y datos demo: (1) Bótox $150/30min, (2) Fillers $220/45min, (3) Lifting Avanzado $300/60min, (4) Limpieza Facial Profunda $80/50min, (5) Peeling Químico $120/40min, (6) Mesoterapia Facial $130/40min. Todos con `data-i18n` en es y en.
3. CSS del acordeón (súmalo junto a los demás estilos):
```css
.ficha-toggle { width:100%; margin-top:0.6rem; padding:0.5rem; background:transparent;
  border:1px solid var(--gold); color:var(--gold); text-transform:uppercase;
  letter-spacing:2px; font-size:0.75rem; cursor:pointer; border-radius:4px; }
.ficha { margin-top:0.8rem; padding:0.8rem; border-top:1px dashed rgba(212,175,55,0.4); font-size:0.85rem; }
.service-img { width:100%; height:180px; object-fit:cover; border-radius:4px; margin-bottom:0.8rem; }
```
4. JS del toggle:
```js
function toggleFicha(id) {
  const f = document.getElementById('ficha-' + id);
  f.hidden = !f.hidden;
}
```
5. Ampliar `translations` con TODAS las claves nuevas en ambos idiomas (`t1`..`t6`, `t1price`..`t6price`, `t1d`..`t6d`, `t1dur`..`t6dur`, `t1b`..`t6b`, `t1c`..`t6c`, `seeMore`, `durLabel`, `benefitsLabel`, `aftercareLabel`).
6. **Verificación:** `python Source/test_catalog.py` → `ALL PASS`. Probar en navegador móvil local:
```bash
cd C:/Users/P/Desktop/Olivia && python -m http.server 8000 --bind 192.168.0.9
# abrir http://192.168.0.9:8000/Source/catalog.html en el celular
```
Esperado: catálogo de 6 tarjetas con foto, acordeón que abre con 1 toque, textos cambian con el selector 🌐.

### Tarea 3 — manifest.json con iconos
Generar iconos PWA en `Assets/` (SVG reutilizado como icono; PNGs opcionales si hay herramienta). Actualizar `Source/manifest.json`:
```json
{
  "name": "Scarlett Secret",
  "short_name": "Scarlett",
  "description": "Tratamientos estéticos de lujo para verte más joven y bella",
  "start_url": "catalog.html",
  "display": "standalone",
  "background_color": "#0a0a0a",
  "theme_color": "#8b0000",
  "icons": [
    { "src": "../Assets/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "../Assets/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```
Crear los PNG con Python (Pillow si disponible; si no, dejar solo la entrada SVG `"type":"image/svg+xml"` y anotarlo como pendiente). **Verificación:** `python Source/test_catalog.py` → `test_manifest_icons OK`.

### Tarea 4 — Navegación táctil "a prueba de errores" (2-3 toques)
1. Añadir barra inferior fija (`bottom-nav`) con 3 accesos: **Catálogo / Antes-Después / Agenda+Pagos** — anchors `#servicios`, `#resultados`, `#agenda` (1 toque a cualquier sección; la ficha completa son 2 toques; WhatsApp/QR 2 toques).
```css
.bottom-nav { position:fixed; bottom:0; left:0; right:0; display:flex;
  background:rgba(10,10,10,0.95); border-top:1px solid rgba(212,175,55,0.3); z-index:500; }
.bottom-nav a { flex:1; padding:0.8rem 0; text-align:center; color:var(--gold);
  font-size:0.7rem; letter-spacing:1px; text-decoration:none; text-transform:uppercase; }
.app-container { padding-bottom:56px; }
```
2. Añadir `id="servicios"`, `id="resultados"`, `id="agenda"` a las secciones correspondientes.
3. Test: añadir a `Source/test_catalog.py`:
```python
def test_bottom_nav():
    c = read()
    assert "bottom-nav" in c and 'id="servicios"' in c and 'id="agenda"' in c
```
(RED → implementar → GREEN).

### Tarea 5 — Commit y push por hitos
Después de cada tarea verde (mínimo: logo, catálogo, nav):
```bash
cd C:/Users/P/Desktop/Olivia
"C:\Program Files\Git\cmd\git.exe" add -A
"C:\Program Files\Git\cmd\git.exe" commit -m "Sprint 2 Tarea N: <descripción>"
"C:\Program Files\Git\cmd\git.exe" push -u origin sprint-2
```
Al final del sprint, abrir PR de `sprint-2` → `main` en GitHub (o merge local si Olivia prefiere):
```bash
"C:\Program Files\Git\cmd\git.exe" checkout main
"C:\Program Files\Git\cmd\git.exe" merge --no-ff sprint-2 -m "Merge Sprint 2: identidad visual y catálogo completo"
"C:\Program Files\Git\cmd\git.exe" push origin main
```

## Tests / validation
- Framework: script Python plano `Source/test_catalog.py` con asserts (mismo patrón Sprint 1), ejecutado tras cada tarea: `python Source/test_catalog.py` → salida esperada `ALL PASS`.
- Prueba manual en dispositivo real: servidor `http.server` en `192.168.0.9:8000`, abrir desde el celular, verificar: splash responsivo, 6 servicios, acordeón 1-toque, i18n ES/EN, bottom-nav, imágenes lazy.
- Cada tarea sigue RED→GREEN: escribir/actualizar el test, verlo fallar, implementar, verlo pasar, commit.

## Risks, tradeoffs, and open questions
- **Fotos y logo reales de Olivia no disponibles aún:** se usan placeholders Unsplash y monograma SVG temporal. El reemplazo será solo cambiar `src`/rutas en `Assets/` cuando Olivia entregue material (tarea de 10 min). Riesgo: aprobación estética retrasada — mitigación: mostrar el catálogo demo a Olivia apenas esté verde.
- **Iconos PNG del manifest:** si Pillow no está disponible en el venv, se deja icono SVG y se anota el PNG como pendiente (no bloquea el entregable del sprint).
- **Acordeón vs página de detalle:** se eligió acordeón para mantener una sola página sin routing (más simple, offline-friendly). Tradeoff: si el catálogo crece mucho (Fase 2), migrar a vistas separadas.
- **Preguntas abiertas para Olivia:** (1) ¿aprobación de paleta escarlata/dorado/champagne sobre negro? (2) ¿los 3 servicios extra propuestos (limpieza, peeling, mesoterapia) son correctos y sus precios? (3) ¿número real de WhatsApp y datos del QR para el entregable final?
- **Git en este entorno:** usar siempre la ruta completa del exe; nunca depender del `git` del PATH (bloqueado por permisos).
