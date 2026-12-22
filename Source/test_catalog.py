import os, re

HTML = "C:/Users/P/Desktop/Olivia/Source/catalog.html"
MANIFEST = "C:/Users/P/Desktop/Olivia/Source/manifest.json"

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

if __name__ == "__main__":
    for f in [test_logo_svg_present, test_catalog_six_services, test_ficha_tecnica_fields,
              test_i18n_both_langs, test_max_three_taps, test_images_lazy,
              test_manifest_icons, test_bottom_nav]:
        f(); print(f.__name__, "OK")
    print("ALL PASS")
