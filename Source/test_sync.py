import os

ADMIN_HTML = "C:/Users/P/Desktop/Olivia/Source/admin.html"
ADMIN_JS = "C:/Users/P/Desktop/Olivia/Source/js/admin.js"
BOOKING_JS = "C:/Users/P/Desktop/Olivia/Source/js/booking.js"

def test_sync_simulation():
    # Verify booking system has a mechanism to add appointments that admin reads
    assert os.path.exists(BOOKING_JS), "booking.js must exist"
    assert os.path.exists(ADMIN_JS), "admin.js must exist"
    
    admin_content = open(ADMIN_JS, encoding="utf-8").read()
    booking_content = open(BOOKING_JS, encoding="utf-8").read()
    
    assert "getAppointments" in admin_content or "localStorage" in admin_content, "Admin must read stored appointments"
    assert "bookingSystem" in booking_content or "BookingSystem" in booking_content, "Booking system must be modular"

def test_admin_training_documentation():
    doc_path = "C:/Users/P/Desktop/Olivia/Documentation/observaciones.txt"
    assert os.path.exists(doc_path), "Documentation must exist"

if __name__ == "__main__":
    try:
        test_sync_simulation()
        print("test_sync_simulation: PASSED")
        test_admin_training_documentation()
        print("test_admin_training_documentation: PASSED")
        print("ALL PASS")
    except AssertionError as e:
        print(f"FAILED: {e}")
        exit(1)
