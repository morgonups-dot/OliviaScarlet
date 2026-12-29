import os, re

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
JS_PATH = os.path.join(BASE_DIR, "js", "app.js")
HTML_PATH = os.path.join(BASE_DIR, "..", "index.html")

def read_js():
    return open(JS_PATH, encoding="utf-8").read()

def read_html():
    return open(HTML_PATH, encoding="utf-8").read()

# RED: Test to verify the Payment screen exists with a button/placeholder for API integration
def test_payment_screen_exists():
    html = read_html()
    # Looking for a section for payments, or a specific placeholder
    assert 'id="agenda"' in html, "Seccion de agenda/pagos no encontrada"
    assert "QR" in html or "Pago" in html, "No hay referencia a pagos"

def test_payment_button_functionality_placeholder():
    js = read_js()
    assert "handlePayment" in js, "Falta funcion handlePayment en app.js para la pasarela"

if __name__ == "__main__":
    tests = [
        test_payment_screen_exists,
        test_payment_button_functionality_placeholder
    ]
    failed = 0
    for t in tests:
        try:
            t()
            print(f"{t.__name__}: PASSED")
        except AssertionError as e:
            print(f"{t.__name__}: FAILED - {e}")
            failed += 1
    
    if failed > 0:
        exit(1)
    print("ALL PASS")
