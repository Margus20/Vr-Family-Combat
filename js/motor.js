// Motor de animacion. Funciones puras que mueven al personaje.
// No sabe que existen los botones, solo sabe animar.

function detenerAnimacion() {
    if (intervaloAnimacion) { clearInterval(intervaloAnimacion); intervaloAnimacion = null; }
}

// Funcion auxiliar: convierte pixeles a porcentaje segun el ancho del escenario.
// Esto arregla el "frenado" al final de cada ciclo, porque antes se usaba /10
// como factor arbitrario y la posicion retrocedia visualmente al reiniciar el ciclo.
function pixelesAPorcentaje(pixeles) {
    const escenario = document.getElementById('escenario');
    const anchoEscenario = escenario.offsetWidth;
    return (pixeles / anchoEscenario) * 100;
}

function aplicarVolteo(nombre) {
    const esIzq = (typeof animacionesIzquierda !== 'undefined') && animacionesIzquierda.includes(nombre);
    const debe = (orientacion === 1 && esIzq) || (orientacion === -1 && !esIzq);
    personaje.classList.toggle('volteado', debe);
}

function aplicarDesplazamiento(anim, p) {
    if (!anim.desplazamiento && !anim.elevacion) return;
    const d = (anim.desplazamiento || 0) * p * orientacion;
    const e = (anim.elevacion || 0) * 4 * p * (1 - p);
    personaje.style.left = 'calc(' + posicionActual + '% + ' + d + 'px)';
    personaje.style.bottom = 'calc(' + SUELO + '% + ' + e + 'px)';
}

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

function girar() {
    orientacion = orientacion === 1 ? -1 : 1;
    if (animacionActual) aplicarVolteo(animacionActual);
    actualizarEtiquetas();
    info.textContent = '🔄 ' + (orientacion === 1 ? 'Mirando a la DERECHA' : 'Mirando a la IZQUIERDA');
}

function animar(nombre, modo) {
    modo = modo || 'auto';
    detenerAnimacion();
    const anim = animaciones[nombre];
    if (!anim) { info.textContent = '❌ Sin animacion: ' + nombre; return; }
    aplicarVolteo(nombre);
    frameActual = 0;
    animacionActual = nombre;
    const total = anim.frames.length;
    const repetir = modo === 'bucle' || (modo === 'auto' && anim.loop);
    // Si la animacion tiene elevacion, marcamos que esta en el aire
    if (anim.elevacion) { enAire = true; }
    // AJUSTE 1: si NO tiene elevacion Y NO es terminal, aseguramos que pise el suelo
    // (arregla interrumpir un salto en el aire: baja y luego anima)
    // EXCLUYE animaciones terminales para que mantengan su propio movimiento vertical
    if (!anim.elevacion && !anim.terminal) { personaje.style.bottom = SUELO + '%'; }
    personaje.src = anim.frames[0];
    if (anim.desplazamiento || anim.elevacion) aplicarDesplazamiento(anim, 0);
    info.textContent = (repetir ? '🔁 ' : '▶ ') + nombre.toUpperCase() + ' · fase 1/' + total + (repetir ? ' [BUCLE]' : '');
    const intervalo = 1000 / anim.fps;
    intervaloAnimacion = setInterval(function() {
        frameActual++;
        if (frameActual >= total) {
            if (repetir) {
                // FIX: conversion correcta de pixeles a porcentaje
                if (anim.desplazamiento) {
                    posicionActual += pixelesAPorcentaje(anim.desplazamiento) * orientacion;
                    posicionActual = Math.max(10, Math.min(90, posicionActual));
                    // Si llego al borde, detener el bucle
                    if (posicionActual <= 10 || posicionActual >= 90) {
                        detenerAnimacion();
                        bucleActivo = null;
                        holdModoActivo = null;
                        personaje.style.left = posicionActual + '%';
                        personaje.style.bottom = SUELO + '%';
                        info.textContent = '⏸ ' + nombre.toUpperCase() + ' en borde';
                        const btn = document.querySelector('[data-anim="' + nombre + '"]');
                        if (btn) btn.classList.remove('btn-activo');
                        setTimeout(function() { activarBucle(bucleRetorno || 'posicion_inicial'); }, 400);
                        return;
                    }
                }
                frameActual = 0;
                personaje.src = anim.frames[0];
                info.textContent = '🔁 ' + nombre.toUpperCase() + ' · fase 1/' + total + ' [BUCLE]';
                if (anim.desplazamiento) {
                    personaje.style.left = posicionActual + '%';
                }
            } else {
                detenerAnimacion();
                enAire = false;
                info.textContent = '✓ ' + nombre.toUpperCase() + ' completada';
                // FIX: conversion correcta de pixeles a porcentaje
                if (anim.desplazamiento) {
                    const dPct = pixelesAPorcentaje(anim.desplazamiento) * orientacion;
                    posicionActual = Math.max(10, Math.min(90, posicionActual + dPct));
                    personaje.style.left = posicionActual + '%';
                    personaje.style.bottom = SUELO + '%';
                }
                // AJUSTE 2: si es animacion terminal (derribado), se queda
                // en el ultimo fotograma en lugar de volver a de pie
                if (anim.terminal) {
                    enSuelo = true;
                    // AJUSTE 4: bajar el fotograma final segun ajusteY.
                    // ajusteY es PORCENTAJE de la altura real del personaje en pantalla.
                    // El motor mide personaje.offsetHeight y calcula los pixeles
                    // exactos para ESTE dispositivo. Asi es responsivo de verdad.
                    // Valor -12.5 viene del diagnostico: 12.5% de hueco en defeat_04.
                    if (anim.ajusteY) {
                        const bajadaPx = personaje.offsetHeight * (anim.ajusteY / 100);
                        personaje.style.bottom = 'calc(' + SUELO + '% + ' + bajadaPx + 'px)';
                    }
                    info.textContent = '💀 ' + nombre.toUpperCase() + ' [EN SUELO]';
                    return;
                }
                setTimeout(function() { activarBucle(bucleRetorno || 'posicion_inicial'); }, 500);
                return;
            }
        } else {
            personaje.src = anim.frames[frameActual];
            info.textContent = (repetir ? '🔁 ' : '▶ ') + nombre.toUpperCase() + ' · fase ' + (frameActual + 1) + '/' + total + (repetir ? ' [BUCLE]' : '');
            if (anim.desplazamiento || anim.elevacion) aplicarDesplazamiento(anim, frameActual / total);
        }
    }, intervalo);
}

function activarBucle(nombre) {
    bucleActivo = nombre;
    holdModoActivo = 'loop';
    animar(nombre, 'bucle');
    const btn = document.querySelector('[data-anim="' + nombre + '"]');
    if (btn) btn.classList.add('btn-activo');
}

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

function soltarPose() {
    const btn = document.querySelector('[data-anim="' + bucleActivo + '"]');
    if (btn) btn.classList.remove('btn-activo');
    activarBucle('posicion_inicial');
}

function poseMomentanea(nombre) {
    activarPose(nombre);
    setTimeout(function() { if (bucleActivo === nombre) soltarPose(); }, 700);
}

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

function precargar() {
    Object.values(animaciones).forEach(function(a) {
        a.frames.forEach(function(f) {
            const img = new Image();
            img.src = f;
        });
    });
}
