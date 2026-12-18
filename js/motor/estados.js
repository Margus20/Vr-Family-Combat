// Modulo: Estados del motor.
// Funciones que gestionan bucles, poses y detencion de movimientos.

// Activa un bucle continuo (caminar, correr, etc.)
function activarBucle(nombre) {
    bucleActivo = nombre;
    holdModoActivo = 'loop';
    animar(nombre, 'bucle');
    const btn = document.querySelector('[data-anim="' + nombre + '"]');
    if (btn) btn.classList.add('btn-activo');
}

// Detiene el bucle activo y resetea las variables de estado.
function detenerBucle() {
    if (bucleActivo) {
        const btn = document.querySelector('[data-anim="' + bucleActivo + '"]');
        if (btn) btn.classList.remove('btn-activo');
    }
    bucleActivo = null;
    holdModoActivo = null;
    enAire = false;
    // AJUSTE 3: al detener cualquier bucle, el personaje ya no esta en el suelo
    enSuelo = false;
    detenerAnimacion();
    if (animacionActual && animaciones[animacionActual]) {
        personaje.src = animaciones[animacionActual].frames[animaciones[animacionActual].frames.length - 1];
    }
    info.textContent = '⏸ ' + (animacionActual || '').toUpperCase() + ' en pausa';
}

// Activa una pose sostenida (agachado, bloqueo).
function activarPose(nombre) {
    detenerAnimacion();
    const anim = animaciones[nombre];
    if (!anim) return;
    aplicarVolteo(nombre);
    animacionActual = nombre;
    bucleActivo = nombre;
    holdModoActivo = 'pose';
    personaje.src = anim.frames[anim.frames.length - 1];
    if (anim.desplazamiento || anim.elevacion) aplicarDesplazamiento(anim, 1);
    info.textContent = '🧎 ' + nombre.toUpperCase() + ' [SOSTENIDO]';
    const btn = document.querySelector('[data-anim="' + nombre + '"]');
    if (btn) btn.classList.add('btn-activo');
}

// Suelta la pose activa y vuelve al bucle base.
function soltarPose() {
    const btn = document.querySelector('[data-anim="' + bucleActivo + '"]');
    if (btn) btn.classList.remove('btn-activo');
    activarBucle('posicion_inicial');
}

// Activa una pose momentanea (700ms) y luego la suelta sola.
function poseMomentanea(nombre) {
    activarPose(nombre);
    setTimeout(function() { if (bucleActivo === nombre) soltarPose(); }, 700);
}
