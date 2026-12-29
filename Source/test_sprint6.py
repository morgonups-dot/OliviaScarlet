import os

JS_DIR = "C:/Users/P/Desktop/Olivia/Source/js"
BOOKING_JS = os.path.join(JS_DIR, "booking.js")
HTML_FILE = "C:/Users/P/Desktop/Olivia/Source/catalog.html"

def test_booking_file_exists():
    assert os.path.exists(BOOKING_JS), "booking.js should exist in Source/js/"

def test_booking_script_included():
    content = open(HTML_FILE, encoding="utf-8").read()
    assert 'src="js/booking.js"' in content, "booking.js should be included in catalog.html"

def test_booking_schema_defined():
    # Check if booking.js defines the basic structures for Appointments, Slots, and Services
    content = open(BOOKING_JS, encoding="utf-8").read()
    assert "class BookingSystem" in content or "const BookingSystem" in content, "BookingSystem should be defined"
    assert "appointments" in content.lower(), "Should handle appointments"
    assert "slots" in content.lower(), "Should handle time slots"

if __name__ == "__main__":
    try:
        test_booking_file_exists()
        print("test_booking_file_exists: PASSED")
    except AssertionError as e:
        print(f"test_booking_file_exists: FAILED ({e})")

    try:
        test_booking_script_included()
        print("test_booking_script_included: PASSED")
    except AssertionError as e:
        print(f"test_booking_script_included: FAILED ({e})")

    try:
        test_booking_schema_defined()
        print("test_booking_schema_defined: PASSED")
    except (AssertionError, FileNotFoundError) as e:
        print(f"test_booking_schema_defined: FAILED ({e})")
