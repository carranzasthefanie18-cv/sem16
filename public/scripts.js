const video = document.getElementById('video');
const btnMarcar = document.getElementById('btnMarcar');
const status = document.getElementById('status');

// 1. Iniciar cámara correctamente
async function iniciarCamara() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (err) {
        console.error("Error al acceder a la cámara:", err);
        alert("Por favor, permite el acceso a la cámara para continuar.");
    }
}

// 2. Lógica de validación al presionar el botón
btnMarcar.addEventListener('click', () => {
    if (!navigator.geolocation) {
        alert("Tu navegador no soporta geolocalización.");
        return;
    }

    navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        
        // Aquí defines las coordenadas de tu centro de trabajo
        const WORK_LAT = -12.0464; 
        const WORK_LON = -77.0428;
        
        // Cálculo de distancia (en metros aproximados)
        const distancia = Math.sqrt(Math.pow(latitude - WORK_LAT, 2) + Math.pow(longitude - WORK_LON, 2)) * 111000;

        if (distancia < 100) { // Si está a menos de 100 metros
            alert("¡Ubicación validada! Iniciando reconocimiento facial...");
            // Aquí llamarás a la función de reconocimiento facial
        } else {
            alert("Acceso denegado: No te encuentras en tu lugar de trabajo.");
        }
    }, (err) => {
        alert("Debes permitir el acceso a tu ubicación para marcar asistencia.");
    });
});

iniciarCamara();
