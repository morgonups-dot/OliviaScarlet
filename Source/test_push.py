import os, re

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
JS_PATH = os.path.join(BASE_DIR, "js", "app.js")
SW_PATH = os.path.join(BASE_DIR, "sw.js")

def read_js():
    return open(JS_PATH, encoding="utf-8").read()

def test_push_registration_logic():
    content = read_js()
    assert "initPushNotifications" in content, "Debe existir una funcion initPushNotifications en app.js"

def test_service_worker_file_exists():
    assert os.path.exists(SW_PATH), "Debe existir el archivo sw.js para notificaciones push"

def test_reminder_logic_placeholder():
    content = read_js()
    assert "schedule24hReminder" in content, "Debe existir una funcion para programar recordatorios de 24h"

if __name__ == "__main__":
    tests = [
        test_push_registration_logic,
        test_service_worker_file_exists,
        test_reminder_logic_placeholder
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
