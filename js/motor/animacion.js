// Modulo: Animacion del motor.
// Funcion principal que ejecuta cualquier secuencia de fotogramas.
// Es la funcion mas grande y compleja del motor.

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
    // AJUSTE 1: si NO tiene elevacion, NO es terminal y NO declara ajusteY,
    // aseguramos que pise el suelo al inicio (arregla interrumpir un salto).
    // Se excluyen las terminales (brinquito del derribo) y las que traen ajusteY
    // (levantarse: debe empezar bajado, con continuidad desde el suelo).
    if (!anim.elevacion && !anim.terminal && !anim.ajusteY) {
        personaje.style.bottom = SUELO + '%';
    }
    // AJUSTE 5: si NO es terminal pero declara ajusteY, lo aplicamos al primer
    // fotograma para que empiece apoyado en el suelo (levantandose del suelo).
    if (!anim.terminal && anim.ajusteY) {
        const bajadaPx = personaje.offsetHeight * (anim.ajusteY / 100);
        personaje.style.bottom = 'calc(' + SUELO + '% + ' + bajadaPx + 'px)';
    }
    personaje.src = anim.frames[0];
    aplicarNormalizacion(); // NUEVO: aplicar escala despues de cambiar src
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
                aplicarNormalizacion(); // NUEVO: aplicar escala despues de cambiar src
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
            aplicarNormalizacion(); // NUEVO: aplicar escala despues de cambiar src
            info.textContent = (repetir ? '🔁 ' : '▶ ') + nombre.toUpperCase() + ' · fase ' + (frameActual + 1) + '/' + total + (repetir ? ' [BUCLE]' : '');
            if (anim.desplazamiento || anim.elevacion) aplicarDesplazamiento(anim, frameActual / total);
        }
    }, intervalo);
}
