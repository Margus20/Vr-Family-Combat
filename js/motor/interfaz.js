// Modulo: Interfaz del motor.
// Funciones que actualizan elementos visuales y detienen la animacion.

// Detiene el intervalo de animacion si esta activo.
function detenerAnimacion() {
    if (intervaloAnimacion) { clearInterval(intervaloAnimacion); intervaloAnimacion = null; }
}

// Actualiza las etiquetas "ATRAS" y "ADELANTE" segun la orientacion.
function actualizarEtiquetas() {
    const a = document.getElementById('etq-atras');
    const d = document.getElementById('etq-adelante');
    if (orientacion === 1) {
        a.style.left='5%'; a.style.right='auto'; a.textContent='← ATRAS';
        d.style.right='5%'; d.style.left='auto'; d.textContent='ADELANTE →';
    } else {
        a.style.right='5%'; a.style.left='auto'; a.textContent='ATRAS →';
        d.style.left='5%'; d.style.right='auto'; d.textContent='← ADELANTE';
    }
}

// Gira la orientacion del personaje y actualiza las etiquetas.
function girar() {
    orientacion = orientacion === 1 ? -1 : 1;
    if (animacionActual) aplicarVolteo(animacionActual);
    actualizarEtiquetas();
    info.textContent = '🔄 ' + (orientacion === 1 ? 'Mirando a la DERECHA' : 'Mirando a la IZQUIERDA');
}
