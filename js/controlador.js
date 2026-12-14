let animacionActual = null;
let frameActual = 0;
let intervaloAnimacion = null;
let posicionActual = 50;
let orientacion = 1; // 1 = mirando derecha, -1 = mirando izquierda
const SUELO = 11;    // debe coincidir con el bottom del #personaje en el CSS
const UMBRAL = 700;  // ms para detectar pulsación larga (subido para Voice Access)
let bucleActivo = null; // nombre de la animación en bucle, o null
let tInicio = 0;
let tmBucle = null;
let ultimoClick = 0; // protección contra eventos duplicados de Voice Access

function detenerAnimacion() {
    if (intervaloAnimacion) {
        clearInterval(intervaloAnimacion);
        intervaloAnimacion = null;
    }
}

function aplicarVolteo(nombre) {
    const esIzq = animacionesIzquierda.includes(nombre);
    const debe = (orientacion === 1 && esIzq) || (orientacion === -1 && !esIzq);
    personaje.classList.toggle('volteado', debe);
}

function aplicarDesplazamiento(anim, p) {
    if (!anim.desplazamiento && !anim.elevacion) return;
    const d = (anim.desplazamiento || 0) * p * orientacion;
    const e = (anim.elevacion || 0) * 4 * p * (1 - p);
    personaje.style.left = `calc(${posicionActual}% + ${d}px)`;
    personaje.style.bottom = `calc(${SUELO}% + ${e}px)`;
}

function actualizarEtiquetas() {
    const a = document.getElementById('etq-atras');
    const d = document.getElementById('etq-adelante');
    if (orientacion === 1) {
        a.style.left='5%'; a.style.right='auto'; a.textContent='← ATRÁS';
        d.style.right='5%'; d.style.left='auto'; d.textContent='ADELANTE →';
    } else {
        a.style.right='5%'; a.style.left='auto'; a.textContent='ATRÁS →';
        d.style.left='5%'; d.style.right='auto'; d.textContent='← ADELANTE';
    }
}

function girar() {
    orientacion = orientacion === 1 ? -1 : 1;
    if (animacionActual) aplicarVolteo(animacionActual);
    actualizarEtiquetas();
    info.textContent = '🔄 ' + (orientacion === 1 ? 'Mirando a la DERECHA' : 'Mirando a la IZQUIERDA');
}

// modo: 'bucle' repite siempre, 'una' ejecuta un ciclo y para, 'auto' respeta anim.loop
function animar(nombre, modo = 'auto') {
    detenerAnimacion();
    const anim = animaciones[nombre];
    if (!anim) { info.textContent = '❌ Sin animación: ' + nombre; return; }

    aplicarVolteo(nombre);
    frameActual = 0;
    animacionActual = nombre;
    const total = anim.frames.length;
    const repetir = modo === 'bucle' || (modo === 'auto' && anim.loop);

    personaje.src = anim.frames[0];
    if (anim.desplazamiento || anim.elevacion) aplicarDesplazamiento(anim, 0);
    info.textContent = (repetir ? '🔁 ' : '▶ ') + nombre.toUpperCase() + ' · fase 1/' + total + (repetir ? ' [BUCLE]' : '');

    const intervalo = 1000 / anim.fps;
    intervaloAnimacion = setInterval(() => {
        frameActual++;
        if (frameActual >= total) {
            if (repetir) {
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
                // tras un golpe, volver al reposo VIVO (bucle)
                setTimeout(() => activarBucle('posicion_inicial'), 500);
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
    animar(nombre, 'bucle');
    const btn = document.querySelector(`[data-anim="${nombre}"]`);
    if (btn) btn.classList.add('btn-activo');
}

function detenerBucle() {
    if (bucleActivo) {
        const btn = document.querySelector(`[data-anim="${bucleActivo}"]`);
        if (btn) btn.classList.remove('btn-activo');
    }
    bucleActivo = null;
    detenerAnimacion();
    // deja el personaje quieto en su último frame
    if (animacionActual && animaciones[animacionActual]) {
        personaje.src = animaciones[animacionActual].frames[animaciones[animacionActual].frames.length - 1];
    }
    info.textContent = '⏸ ' + (animacionActual || '').toUpperCase() + ' en pausa';
}

function construirBotones() {
    const cont = document.getElementById('botonera');
    botones.forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'btn ' + b.clase;
        btn.textContent = b.etiqueta;
        btn.dataset.anim = b.anim;

        if (b.dual) {
            const down = (e) => {
                e.preventDefault();
                e.stopPropagation();
                tInicio = Date.now();
                clearTimeout(tmBucle);
                tmBucle = setTimeout(() => {
                    // mantener: si ya está en bucle este, lo saca; si no, lo mete
                    if (bucleActivo === b.anim) detenerBucle();
                    else activarBucle(b.anim);
                }, UMBRAL);
            };
            const up = (e) => {
                e.preventDefault();
                e.stopPropagation();
                clearTimeout(tmBucle);
                const dur = Date.now() - tInicio;
                if (dur < UMBRAL) {
                    // toque corto
                    if (bucleActivo === b.anim) {
                        detenerBucle();            // estaba en bucle -> apagar
                    } else {
                        if (bucleActivo) detenerBucle();
                        animar(b.anim, 'una');     // estaba quieto -> un ciclo
                    }
                }
            };
            btn.addEventListener('touchstart', down, { passive: false });
            btn.addEventListener('touchend', up, { passive: false });
            btn.addEventListener('mousedown', (e) => {
                // Si hubo un click por voz hace menos de 100ms, ignorar duplicado
                if (Date.now() - ultimoClick < 100) return;
                down(e);
            });
            btn.addEventListener('mouseup', (e) => {
                if (Date.now() - ultimoClick < 100) return;
                up(e);
            });
            btn.addEventListener('click', (e) => {
                // Marca el momento del click para filtrar el duplicado de Voice Access
                ultimoClick = Date.now();
                e.preventDefault();
            });
            btn.addEventListener('mouseleave', () => clearTimeout(tmBucle));
        } else {
            btn.onclick = () => {
                if (bucleActivo) detenerBucle();
                animar(b.anim, 'auto');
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
    // arranca VIVO en bucle
    setTimeout(() => activarBucle('posicion_inicial'), 300);
});
