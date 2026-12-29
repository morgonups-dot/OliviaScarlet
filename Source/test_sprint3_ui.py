import os, re
from test_catalog import read

def test_appointment_selector_present():
    c = read()
    assert 'id="booking-form"' in c, "Debe existir un formulario de reserva"
    assert 'type="date"' in c, "Selector de fecha no encontrado"
    assert 'id="slot-selector"' in c, "Selector de franja horaria no encontrado"

def test_cart_section_present():
    c = read()
    assert 'id="productos"' in c, "Seccion de productos no encontrada"
    assert 'class="product-card"' in c, "Debe existir al menos una ficha de producto"
    assert 'id="shopping-cart"' in c, "Contenedor de carrito de compras no encontrado"

def test_whatsapp_preformatted_message():
    c = read()
    # Looking for logic or placeholder for WhatsApp message generation
    # We'll check if there's a button that calls a function to send the cart/booking info
    assert "sendWhatsAppOrder" in c or "sendWhatsAppOrder" in open("C:/Users/P/Desktop/Olivia/Source/js/app.js", encoding="utf-8").read(), "Funcion sendWhatsAppOrder no encontrada"

if __name__ == "__main__":
    tests = [
        test_appointment_selector_present,
        test_cart_section_present,
        test_whatsapp_preformatted_message
    ]
    failed = 0
    for t in tests:
        try:
            t()
            print(f"{t.__name__}: PASSED")
        except Exception as e:
            print(f"{t.__name__}: FAILED - {e}")
            failed += 1
    
    if failed > 0:
        exit(1)
    print("ALL PASS")
