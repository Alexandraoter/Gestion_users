// SIMULACIÓN DE BASE DE DATOS
let db = {
    usuarios: [
        { email: 'admin@clinica.com', password: 'admin123', nombre: 'Carlos Admin' },
        { email: 'doctor@clinica.com', password: 'doctor123', nombre: 'Dr. Pérez' }
    ]
};

function doLogin() {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;
    const errorDiv = document.getElementById('login-error');

    // CONEXIÓN CON LA "BD" (Búsqueda en el objeto JS)
    const user = db.usuarios.find(u => u.email === email && u.password === pass);

    if (user) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('app').style.display = 'block';
        console.log("Sesión iniciada por: " + user.nombre);
    } else {
        errorDiv.style.display = 'block';
    }
}

function doLogout() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('app').style.display = 'none';
}

function navTo(page) {
    document.getElementById('page-title').textContent = page.charAt(0).toUpperCase() + page.slice(1);
    // Aquí puedes añadir lógica para ocultar/mostrar divs de páginas
}