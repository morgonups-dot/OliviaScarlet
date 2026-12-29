
function checkLogin() {
    const pass = document.getElementById('admin-pass').value;
    if (pass === 'Scarlett2027') {
        document.getElementById('login-overlay').style.display = 'none';
        renderMetrics();
    } else {
        alert('Contraseña incorrecta');
    }
}

function renderMetrics() {
    // Sincronización básica con el almacenamiento de booking.js
    const appts = JSON.parse(localStorage.getItem('scarlett_secret_appointments_v1') || '[]');
    
    document.getElementById('stat-today').innerText = appts.length;
    document.getElementById('stat-clients').innerText = new Set(appts.map(a => a.clientName)).size;
    
    const tableBody = document.querySelector('#appointments-table tbody');
    tableBody.innerHTML = '';
    
    appts.forEach(a => {
        const row = `<tr>
            <td>${a.date}</td>
            <td>${a.time}</td>
            <td>${a.clientName}</td>
            <td>${a.serviceId}</td>
            <td class="status-confirmed">${a.status}</td>
        </tr>`;
        tableBody.insertAdjacentHTML('beforeend', row);
    });
}
