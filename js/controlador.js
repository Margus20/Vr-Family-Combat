let animacionActual = null;
let frameActual = 0;
let intervaloAnimacion = null;
let posicionActual = 50;
let orientacion = 1; // 1 = mirando derecha, -1 = mirando izquierda
const SUELO = 11;    // debe coincidir con el bottom del #personaje en el CSS
const UMBRAL = 700;  // ms para detectar pulsación larga (subido para Voice Access)
let bucleActivo = null; // nombre de la animación en bucle, o null
let holdModoActivo = null; // 'loop' o 'pose'
let tInicio = 0;
let tmBucle = null;
let ultimoClick = 0; // protección contra eventos duplicados de Voice Access

// Función de log que usa la consola visual si existe
function log(msg, tipo = 'info') {
    if (typeof window.log === 'function') {
        window.log(msg, tipo);
    } else {
        console.log('[' + tipo + '] ' + msg);
    }
}

// ============ DIAGNÓSTICO INICIAL ============
log('🔍 INICIANDO DIAGNÓSTICO...', 'debug');

if (typeof botones === 'undefined') {
    log('❌ ERROR: El array "botones" no existe', 'error');
} else {
    log('✅ Array "botones" existe con ' + botones.length + ' elementos', 'info');
}

if (typeof animaciones === 'undefined') {
    log('❌ ERROR: El objeto "animaciones" no existe', 'error');
} else {
    log('✅ Objeto "animaciones" existe con ' + Object.keys(animaciones).length + ' animaciones', 'info');
}

if (typeof animacionesIzquierda === 'undefined') {
    log('⚠️ ADVERTENCIA: "animacionesIzquierda" no existe', 'warn');
} else {
    log('✅ "animacionesIzquierda" existe con ' + animacionesIzquierda.length + ' elementos', 'info');
}

// Verificar cada botón
botones.forEach(function(b, i) {
    log('📋 Botón ' + i + ': "' + b.etiqueta + '" -> anim="' + b.anim + '", clase="' + b.clase + '", dual=' + b.dual + ', hold=' + (b.hold || 'no definido'), 'info');
    if (!b.anim) log('❌ Botón ' + i + ' no tiene "anim"', 'error');
    if (!b.etiqueta) log('❌ Botón ' + i + ' no tiene "etiqueta"', 'error');
    if (!b.clase) log('❌ Botón ' + i + ' no tiene "clase"', 'error');
    if (b.dual && !b.hold) log('⚠️ Botón ' + i + ' es dual pero no tiene "hold"', 'warn');
});

// Verificar cada animación
Object.keys(animaciones).forEach(function(nombre) {
    var anim = animaciones[nombre];
    log('🎬 Animación "' + nombre + '": ' + anim.frames.length + ' frames, fps=' + anim.fps + ', loop=' + anim.loop, 'info');
    if (!anim.frames || anim.frames.length === 0) {
        log('❌ Animación "' + nombre + '" no tiene frames', 'error');
    }
    if (!anim.fps) {
        log('⚠️ Animación "' + nombre + '" no tiene fps', 'warn');
    }
});

log('✅ DIAGNÓSTICO COMPLETADO', 'info');
// ============ FIN DIAGNÓSTICO INICIAL ============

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
    log('🔄 Girar: orientación=' + orientacion, 'info');
}

// modo: 'bucle' repite siempre, 'una' ejecuta un ciclo y para, 'auto' respeta anim.loop
function animar(nombre, modo = 'auto') {
    log('▶ animar("' + nombre + '", "' + modo + '")', 'debug');
    detenerAnimacion();
    const anim = animaciones[nombre];
    if (!anim) {
        log('❌ Animación "' + nombre + '" no encontrada', 'error');
        info.textContent = '❌ Sin animación: ' + nombre;
        return;
    }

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
    log('🔁 activarBucle("' + nombre + '")', 'debug');
    bucleActivo = nombre;
    holdModoActivo = 'loop';
    animar(nombre, 'bucle');
    const btn = document.querySelector(`[data-anim="${nombre}"]`);
    if (btn) btn.classList.add('btn-activo');
}

// Pose fija: muestra el último fotograma y lo deja congelado.
function activarPose(nombre) {
    log('🧎 activarPose("' + nombre + '")', 'debug');
    detenerAnimacion();
    const anim = animaciones[nombre];
    if (!anim) {
        log('❌ Animación "' + nombre + '" no encontrada para pose', 'error');
        return;
    }
    aplicarVolteo(nombre);
    animacionActual = nombre;
    bucleActivo = nombre;
    holdModoActivo = 'pose';
    personaje.src = anim.frames[anim.frames.length - 1];
    if (anim.desplazamiento || anim.elevacion) aplicarDesplazamiento(anim, 1);
    info.textContent = '🧎 ' + nombre.toUpperCase() + ' [MANTENIENDO]';
    const btn = document.querySelector(`[data-anim="${nombre}"]`);
    if (btn) btn.classList.add('btn-activo');
}

// Soltar una pose -> volver a posicion inicial respirando.
function soltarPose() {
    log('⬆️ soltarPose()', 'debug');
    const btn = document.querySelector(`[data-anim="${bucleActivo}"]`);
    if (btn) btn.classList.remove('btn-activo');
    activarBucle('posicion_inicial');
}

function detenerBucle() {
    log('⏸ detenerBucle()', 'debug');
    if (bucleActivo) {
        const btn = document.querySelector(`[data-anim="${bucleActivo}"]`);
        if (btn) btn.classList.remove('btn-activo');
    }
    bucleActivo = null;
    holdModoActivo = null;
    detenerAnimacion();
    // deja el personaje quieto en su último frame
    if (animacionActual && animaciones[animacionActual]) {
        personaje.src = animaciones[animacionActual].frames[animaciones[animacionActual].frames.length - 1];
    }
    info.textContent = '⏸ ' + (animacionActual || '').toUpperCase() + ' en pausa';
}

function construirBotones() {
    log('🔨 construirBotones() con ' + botones.length + ' botones', 'debug');
    const cont = document.getElementById('botonera');
    if (!cont) {
        log('❌ No existe el elemento #botonera', 'error');
        return;
    }
    botones.forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'btn ' + b.clase;
        btn.textContent = b.etiqueta;
        btn.dataset.anim = b.anim;

        if (b.dual) {
            const modoHold = b.hold === 'pose' ? 'pose' : 'loop';
            log('🎯 Botón dual "' + b.etiqueta + '": modo=' + modoHold + ', umbral=' + UMBRAL + 'ms', 'info');

            const down = (e) => {
                log('👇 ' + b.etiqueta + ' - ' + e.type + ' (tipo=' + e.type + ')', 'debug');
                e.preventDefault();
                e.stopPropagation();
                tInicio = Date.now();
                clearTimeout(tmBucle);
                tmBucle = setTimeout(() => {
                    log('⏱ ' + b.etiqueta + ' - umbral alcanzado (' + UMBRAL + 'ms)', 'debug');
                    // mantener: si ya está activo este botón, lo saca; si no, lo mete
                    if (bucleActivo === b.anim) {
                        if (modoHold === 'pose') soltarPose();
                        else detenerBucle();
                    } else {
                        if (modoHold === 'pose') activarPose(b.anim);
                        else activarBucle(b.anim);
                    }
                }, UMBRAL);
            };
            const up = (e) => {
                log('👆 ' + b.etiqueta + ' - ' + e.type + ' (duración=' + (Date.now() - tInicio) + 'ms)', 'debug');
                e.preventDefault();
                e.stopPropagation();
                clearTimeout(tmBucle);
                const dur = Date.now() - tInicio;
                if (modoHold === 'pose') {
                    // Pose: al soltar, siempre volver a posicion inicial.
                    if (bucleActivo === b.anim) soltarPose();
                } else if (dur < UMBRAL) {
                    // Bucle con toque corto: un ciclo y volver al reposo.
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
                log('🖱 ' + b.etiqueta + ' - mousedown', 'debug');
                // Si hubo un click por voz hace menos de 100ms, ignorar duplicado
                if (Date.now() - ultimoClick < 100) {
                    log('⚠️ mousedown ignorado (duplicado de Voice Access)', 'warn');
                    return;
                }
                down(e);
            });
            btn.addEventListener('mouseup', (e) => {
                log('🖱 ' + b.etiqueta + ' - mouseup', 'debug');
                if (Date.now() - ultimoClick < 100) {
                    log('⚠️ mouseup ignorado (duplicado de Voice Access)', 'warn');
                    return;
                }
                up(e);
            });
            btn.addEventListener('click', (e) => {
                log('🖱 ' + b.etiqueta + ' - click (bucleActivo="' + bucleActivo + '")', 'debug');
                // Marca el momento del click para filtrar el duplicado de Voice Access
                ultimoClick = Date.now();
                e.preventDefault();
            });
            btn.addEventListener('mouseleave', () => {
                log('🖱 ' + b.etiqueta + ' - mouseleave', 'debug');
                clearTimeout(tmBucle);
            });
        } else {
            btn.onclick = () => {
                log('🖱 ' + b.etiqueta + ' - click simple', 'debug');
                if (bucleActivo) detenerBucle();
                animar(b.anim, 'auto');
            };
        }
        cont.appendChild(btn);
        log('✅ Botón "' + b.etiqueta + '" creado en el DOM', 'info');
    });

    const girarBtn = document.createElement('button');
    girarBtn.className = 'btn btn-sistema';
    girarBtn.textContent = '🔄 Girar';
    girarBtn.onclick = girar;
    cont.appendChild(girarBtn);
    log('✅ Botón Girar creado', 'info');
}

function precargar() {
    const totalFrames = Object.values(animaciones).reduce((sum, a) => sum + a.frames.length, 0);
    log('📦 Precargando ' + totalFrames + ' imágenes...', 'debug');
    Object.values(animaciones).forEach(a =>
        a.frames.forEach(f => {
            const img = new Image();
            img.onload = () => log('✅ Imagen cargada: ' + f, 'debug');
            img.onerror = () => log('❌ Error cargando imagen: ' + f, 'error');
            img.src = f;
        })
    );
}

window.addEventListener('load', () => {
    log('🚀 Página cargada completamente', 'info');
    precargar();
    construirBotones();
    actualizarEtiquetas();
    log('✅ Sistema inicializado, activando bucle de posición inicial...', 'info');
    // arranca VIVO en bucle
    setTimeout(() => activarBucle('posicion_inicial'), 300);
});
