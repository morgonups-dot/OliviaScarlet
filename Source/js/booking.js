/**
 * Scarlett Secret - Booking & Real-Time Calendar System (Sprint 6)
 * Cloud/Local DB schema, dynamic time slot blocking, specialist/cabin assignment.
 */

class BookingSystem {
    constructor() {
        this.storageKey = 'scarlett_secret_appointments_v1';
        this.services = [
            { id: 't1', name: 'Botox Facial', durationMinutes: 30, price: 150 },
            { id: 't2', name: 'Fillers (Ácido Hialurónico)', durationMinutes: 45, price: 220 },
            { id: 't3', name: 'Lifting Facial Avanzado', durationMinutes: 60, price: 300 },
            { id: 't4', name: 'Limpieza Facial Profunda', durationMinutes: 50, price: 80 },
            { id: 't5', name: 'Peeling Químico', durationMinutes: 40, price: 120 },
            { id: 't6', name: 'Mesoterapia Facial', durationMinutes: 40, price: 130 }
        ];
        this.specialists = [
            { id: 'spec1', name: 'Dra. Olivia Scarlett', cabins: ['Cabin 1', 'Cabin 2'] },
            { id: 'spec2', name: 'Lic. Mariana Estética', cabins: ['Cabin 2'] }
        ];
        this.slots = [
            '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'
        ];
    }

    getAppointments() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    saveAppointments(appointments) {
        localStorage.setItem(this.storageKey, JSON.stringify(appointments));
    }

    isSlotOccupied(date, time, specialistId) {
        const appts = this.getAppointments();
        return appts.some(a => a.date === date && a.time === time && a.specialistId === specialistId && a.status !== 'cancelled');
    }

    bookAppointment({ serviceId, date, time, specialistId, clientName, clientPhone }) {
        if (this.isSlotOccupied(date, time, specialistId)) {
            throw new Error('El cupo seleccionado ya se encuentra ocupado para este especialista/cabina.');
        }
        const appts = this.getAppointments();
        const newAppt = {
            id: 'appt_' + Date.now(),
            serviceId,
            date,
            time,
            specialistId,
            clientName,
            clientPhone,
            status: 'confirmed',
            createdAt: new Date().toISOString()
        };
        appts.push(newAppt);
        this.saveAppointments(appts);
        return newAppt;
    }

    cancelAppointment(apptId) {
        let appts = this.getAppointments();
        appts = appts.map(a => a.id === apptId ? { ...a, status: 'cancelled' } : a);
        this.saveAppointments(appts);
    }
}

const bookingSystem = new BookingSystem();
window.BookingSystem = BookingSystem;
window.bookingSystem = bookingSystem;
