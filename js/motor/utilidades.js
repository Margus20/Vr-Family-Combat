// Modulo: Utilidades del motor.
// Funciones auxiliares de calculo y transformacion visual.
// No saben que existen los botones, solo hacen matematicas.

// Convierte pixeles a porcentaje segun el ancho del escenario.
// Arregla el "frenado" al final de cada ciclo de desplazamiento.
function pixelesAPorcentaje(pixeles) {
    const escenario = document.getElementById('escenario');
    const anchoEscenario = escenario.offsetWidth;
    return (pixeles / anchoEscenario) * 100;
}

// Aplica el volteo horizontal segun la orientacion y si la animacion
// esta en la lista de animacionesIzquierda.
function aplicarVolteo(nombre) {
    const esIzq = (typeof animacionesIzquierda !== 'undefined') && animacionesIzquierda.includes(nombre);
    const debe = (orientacion === 1 && esIzq) || (orientacion === -1 && !esIzq);
    personaje.classList.toggle('volteado', debe);
}

// Aplica el desplazamiento horizontal y la elevacion vertical
// durante la interpolacion entre fotogramas.
function aplicarDesplazamiento(anim, p) {
    if (!anim.desplazamiento && !anim.elevacion) return;
    const d = (anim.desplazamiento || 0) * p * orientacion;
    const e = (anim.elevacion || 0) * Math.sin(Math.PI * p);
    personaje.style.left = 'calc(' + posicionActual + '% + ' + d + 'px)';
    personaje.style.bottom = 'calc(' + SUELO + '% + ' + e + 'px)';
}
