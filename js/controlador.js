let animacionActual = null;
let frameActual = 0;
let intervaloAnimacion = null;
let posicionActual = 50;
let orientacion = 1; // 1 = mirando derecha, -1 = mirando izquierda
const SUELO = 11;    // debe coincidir con el bottom del #personaje en el CSS
const UMBRAL_PULSACION_LARGA = 400; // ms para activar bucle
let bucleActivo = null; // nombre de la animación en bucle, o null
let tiempoPresionado = 0;
let timeoutBucle = null;

function detenerAnimacion() {
    if (intervaloAnimacion) {
        clearInterval(intervaloAnimacion);
        intervaloAnimacion = null;
    }
}

function aplicarVolteo(nombre) {
    const esIzquierda = animacionesIzquierda.includes(nombre);
    const debeVoltear = (orientacion === 1 && esIzquierda) || (orientacion === -1 && !esIzquierda);
    personaje.classList.toggle('volteado', debeVoltear);
}

function aplicarDesplazamiento(anim, progreso) {
    if (!anim.desplazamiento && !anim.elevacion) return;
    const dTotal = anim.desplazamiento || 0;
    const eTotal = anim.elevacion || 0;
    const dActual = dTotal * progreso * orientacion;
    const curva = 4 * progreso * (1 - progreso);
    const eActual = eTotal * curva;
    personaje.style.left = `calc(${posicionActual}% + ${dActual}px)`;
    personaje.style.bottom = `calc(${SUELO}% + ${eActual}px)`;
}

function actualizarEtiquetas() {
    const atras = document.getElementById('etq-atras');
    const adel = document.getElementById('etq-adelante');
    if (orientacion === 1) {
        atras.style.left = '5%'; atras.style.right = 'auto'; atras.textContent = '← ATRÁS';
        adel.style.right = '5%'; adel.style.left = 'auto'; adel.textContent = 'ADELANTE →';
    } else {
        atras.style.right = '5%'; atras.style.left = 'auto'; atras.textContent = 'ATRÁS →';
        adel.style.left = '5%'; adel.style.right = 'auto'; adel.textContent = '← ADELANTE';
    }
}

function girar() {
    orientacion = orientacion === 1 ? -1 : 1;
    if (animacionActual) aplicarVolteo(animacionActual);
    actualizarEtiquetas();
    info.textContent = '🔄 ' + (orientacion === 1 ? 'Mirando a la DERECHA' : 'Mirando a la IZQUIERDA');
}

function animar(nombre, forzarBucle = false) {
    detenerAnimacion();
    const anim = animaciones[nombre];
    if (!anim) { info.textContent = '❌ Sin animación: ' + nombre; return; }

    aplicarVolteo(nombre);
    frameActual = 0;
    animacionActual = nombre;
    const total = anim.frames.length;
    info.textContent = '▶ ' + nombre.toUpperCase() + ' · fase 1/' + total;

    personaje.src = anim.frames[0];
    if (anim.desplazamiento || anim.elevacion) aplicarDesplazamiento(anim, 0);

    const intervalo = 1000 / anim.fps;
    intervaloAnimacion = setInterval(() => {
        frameActual++;
        if (frameActual >= total) {
            if (anim.loop || forzarBucle) {
                frameActual = 0;
                personaje.src = anim.frames[0];
                info.textContent = '🔁 ' + nombre.toUpperCase() + ' · fase 1/' + total + ' [BUCLE]';
            } else {
                detenerAnimacion();
                info.textContent = '✓ ' + nombre.toUpperCase() + ' completada';
                if (anim.desplazamiento) {
                    const dPct = (anim.desplazamiento / 10) * orientacion;
                    posicionActual = Math.max(10, Math.min(90, posicionActual + dPct));
                    personaje.style.left = `${posicionActual}%`;
                    personaje.style.bottom = `${SUELO}%`;
                }
                setTimeout(() => animar('posicion_inicial'), 500);
                return;
            }
        } else {
            personaje.src = anim.frames[frameActual];
            const sufijo = forzarBucle ? ' [BUCLE]' : '';
            info.textContent = '▶ ' + nombre.toUpperCase() + ' · fase ' + (frameActual + 1) + '/' + total + sufijo;
            if (anim.desplazamiento || anim.elevacion) aplicarDesplazamiento(anim, frameActual / total);
        }
    }, intervalo);
}

function activarBucle(nombre) {
    bucleActivo = nombre;
    animar(nombre, true);
    const btn = document.querySelector(`[data-anim="${nombre}"]`);
    if (btn) btn.classList.add('btn-activo');
}

function desactivarBucle() {
    if (bucleActivo) {
        const btn = document.querySelector(`[data-anim="${bucleActivo}"]`);
        if (btn) btn.classList.remove('btn-activo');
    }
    bucleActivo = null;
    detenerAnimacion();
    animar('posicion_inicial');
}

function manejarBotonDual(nombre) {
    if (bucleActivo === nombre) {
        desactivarBucle();
        return;
    }
    if (bucleActivo) {
        const btnAnterior = document.querySelector(`[data-anim="${bucleActivo}"]`);
        if (btnAnterior) btnAnterior.classList.remove('btn-activo');
        bucleActivo = null;
    }
    animar(nombre);
}

function construirBotones() {
    const cont = document.getElementById('botonera');
    botones.forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'btn ' + b.clase;
        btn.textContent = b.etiqueta;
        btn.dataset.anim = b.anim;

        if (b.dual) {
            const iniciarPresion = (e) => {
                e.preventDefault();
                tiempoPresionado = Date.now();
                timeoutBucle = setTimeout(() => {
                    activarBucle(b.anim);
                }, UMBRAL_PULSACION_LARGA);
            };
            const finalizarPresion = (e) => {
                e.preventDefault();
                clearTimeout(timeoutBucle);
                const duracion = Date.now() - tiempoPresionado;
                if (duracion < UMBRAL_PULSACION_LARGA && bucleActivo !== b.anim) {
                    manejarBotonDual(b.anim);
                }
            };
            btn.addEventListener('touchstart', iniciarPresion, { passive: false });
            btn.addEventListener('touchend', finalizarPresion, { passive: false });
            btn.addEventListener('mousedown', iniciarPresion);
            btn.addEventListener('mouseup', finalizarPresion);
            btn.addEventListener('mouseleave', () => clearTimeout(timeoutBucle));
        } else {
            btn.onclick = () => {
                if (bucleActivo) desactivarBucle();
                animar(b.anim);
            };
        }
        cont.appendChild(btn);
    });

    const girarBtn = document.createElement('button');
    girarBtn.className = 'btn btn-sistema';
    girarBtn.textContent = '🔄 Girar';
    girarBtn.onclick = girar;
    cont.appendChild(girarBtn);
}

function precargar() {
    Object.values(animaciones).forEach(a =>
        a.frames.forEach(f => { const img = new Image(); img.src = f; })
    );
}

window.addEventListener('load', () => {
    precargar();
    construirBotones();
    actualizarEtiquetas();
    setTimeout(() => animar('posicion_inicial'), 300);
});
