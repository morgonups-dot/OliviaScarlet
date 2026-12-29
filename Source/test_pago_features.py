import os, re
from test_catalog import read

def test_pago_features_exists():
    c = read()
    # Looking for structure related to payment/booking confirmation
    assert "id=\"webhook-pago\"" in c, "Debe existir un contenedor para la confirmación de pago"
    assert "data-i18n=\"confirmacionReserva\"" in c, "Falta etiqueta de confirmación de reserva"
    assert "data-i18n=\"bloqueoTurno\"" in c, "Falta etiqueta de bloqueo automático de turno"

def test_pago_i18n_keys_both_langs():
    c = read()
    for key in ["confirmacionReserva", "bloqueoTurno"]:
        # Flexible check for quoted or unquoted keys
        pattern = rf'["\']?{key}["\']?\s*:'
        assert re.search(pattern, c), f"Falta traduccion {key} en el objeto translations"
        # Check in the English section (after "en: {")
        en_part = c.split("en: {")[1]
        assert re.search(pattern, en_part), f"Falta traduccion {key} en la seccion 'en'"

if __name__ == "__main__":
    try:
        test_pago_features_exists()
        print("test_pago_features_exists PASSED")
        test_pago_i18n_keys_both_langs()
        print("test_pago_i18n_keys_both_langs PASSED")
    except AssertionError as e:
        print(f"FAILED: {e}")
    except Exception as e:
        print(f"ERROR: {e}")
