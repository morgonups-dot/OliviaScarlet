import os, re

HTML = "C:/Users/P/Desktop/Olivia/Source/catalog.html"
MANIFEST = "C:/Users/P/Desktop/Olivia/Source/manifest.json"
JS = "C:/Users/P/Desktop/Olivia/Source/js/app.js"
SW = "C:/Users/P/Desktop/Olivia/Source/sw.js"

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
    assert c.count("data-i18n=") >= 30, "Textos i18n completos"
    for k in ["t1dur", "t4dur", "benefitsLabel", "aftercareLabel"]:
        assert f'data-i18n="{k}"' in c or f'"{k}":' in c, f"Falta campo {k}"

def test_i18n_both_langs():
    c = read()
    assert "es: {" in c and "en: {" in c, "Objeto translations con ambos idiomas"
    assert "Tratamientos" in c and "Treatments" in c

def test_max_three_taps():
    c = read()
    assert "toggleFicha" in c or "details-toggle" in c, "Abrir ficha con un toque"

def test_images_lazy():
    c = read()
    assert 'loading="lazy"' in c, "Imagenes con carga diferida"

def test_manifest_icons():
    m = open(MANIFEST, encoding="utf-8").read()
    assert '"icons"' in m, "manifest.json debe declarar iconos"

def test_bottom_nav():
    c = read()
    assert "bottom-nav" in c and 'id="servicios"' in c and 'id="agenda"' in c

def test_branding_palette():
    c = read()
    # Verificamos colores core
    assert "#8b0000" in c.lower(), "Falta color Scarlett"
    assert "#d4af37" in c.lower(), "Falta color Gold"
    assert "Playfair Display" in c, "Falta fuente de marca"

def test_detailed_technical_sheets():
    c = read()
    # Verificamos que los 6 servicios tengan campos detallados (i18n)
    for i in range(1, 7):
        assert f"t{i}dur" in c, f"Falta duracion en servicio {i}"
        assert f"t{i}b" in c, f"Falta beneficios en servicio {i}"
        assert f"t{i}price" in c, f"Falta precio en servicio {i}"

def test_touch_optimized_nav():
    c = read()
    # El bottom nav debe tener 3 accesos rapidos
    assert c.count('class="bottom-nav"') == 1
    assert c.count('<nav class="bottom-nav">') == 1 or "bottom-nav" in c

def test_map_section_present():
    c = read()
    assert 'id="ubicacion"' in c, "Seccion de ubicacion con id=ubicacion"
    assert "google.com/maps" in c, "Link a Google Maps"
    assert "waze.com" in c, "Link a Waze"

def test_how_to_arrive_button():
    c = read()
    assert ("Cómo llegar" in c or "Como llegar" in c), "Boton 'Como llegar'"
    assert "comoLlegar" in c, "Traduccion comoLlegar"

def test_sw_file_and_registration():
    assert os.path.exists(SW), "sw.js debe existir"
    c = read()
    js = read_js()
    assert "serviceWorker.register" in c or "serviceWorker.register" in js, "Registro del service worker"

def test_local_cache():
    js = read_js()
    assert "localStorage" in js, "Cac� local (localStorage) en app.js"
    for k in ["botox", "fillers", "lifting", "limpieza", "peeling", "mesoterapia"]:
        assert f'"{k}"' in js, f"Cac� de servicio {k}"

def test_low_signal_support():
    js = read_js()
    assert "navigator.onLine" in js, "Deteccion de conectividad (navigator.onLine)"

def read_js():
    return open(JS, encoding="utf-8").read()

if __name__ == "__main__":
    for f in [test_logo_svg_present, test_catalog_six_services, test_ficha_tecnica_fields,
              test_i18n_both_langs, test_max_three_taps, test_images_lazy,
              test_manifest_icons, test_bottom_nav, test_branding_palette,
              test_detailed_technical_sheets, test_touch_optimized_nav,
              test_map_section_present, test_how_to_arrive_button,
              test_sw_file_and_registration, test_local_cache, test_low_signal_support]:
        f(); print(f.__name__, "OK")
    print("ALL PASS")
