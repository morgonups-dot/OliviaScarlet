import os, re

BASE_DIR = "C:/Users/P/Desktop/Olivia/Source"
ADMIN_HTML = os.path.join(BASE_DIR, "admin.html")
ADMIN_JS = os.path.join(BASE_DIR, "js", "admin.js")

def test_admin_files_exist():
    assert os.path.exists(ADMIN_HTML), "admin.html no existe"
    assert os.path.exists(ADMIN_JS), "js/admin.js no existe"

def test_admin_structure():
    content = open(ADMIN_HTML, encoding="utf-8").read()
    assert "id=\"login-section\"" in content, "Falta seccion de login"
    assert "id=\"admin-dashboard\"" in content, "Falta seccion de dashboard"
    assert "id=\"metrics-citas\"" in content, "Falta metrica de citas"
    assert "id=\"metrics-clientas\"" in content, "Falta metrica de clientas"

def test_admin_js_logic():
    js_content = open(ADMIN_JS, encoding="utf-8").read()
    assert "checkLogin" in js_content, "Falta funcion de proteccion login"
    assert "renderMetrics" in js_content, "Falta funcion de renderizado de metricas"
    assert "localStorage.getItem" in js_content, "Falta logica de sincronizacion con storage"

if __name__ == "__main__":
    tests = [test_admin_files_exist, test_admin_structure, test_admin_js_logic]
    for t in tests:
        try:
            t()
            print(f"{t.__name__}: PASSED")
        except Exception as e:
            print(f"{t.__name__}: FAILED - {e}")
