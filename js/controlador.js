let animacionActual = null;
let frameActual = 0;
let intervaloAnimacion = null;
let posicionActual = 50;
let orientacion = 1;
const SUELO = 11;
const UMBRAL_LOOP = 700;
const UMBRAL_POSE = 400;
let bucleActivo = null;
let holdModoActivo = null;
let tInicio = 0;
let tmBucle = null;
let acaboDeMantener = false;

function log(msg, tipo) {
    tipo = tipo || 'info';
    if (typeof window.log === 'function') {
        window.log(msg, tipo);
    } else {
        console.log('[' + tipo + '] ' + msg);
    }
}

// Sonda inmediata: si esto aparece en consola, el archivo se esta ejecutando
log('🔍 CONTROLADOR NUEVO CARGADO', 'info');

// ============ DIAGNOSTICO BLINDADO (no puede tumbar el archivo) ============
try {
    if (typeof botones !== 'undefined' && Array.isArray(botones)) {
        log('✅ botones con ' + botones.length + ' items: ' + botones.map(b => b.anim).join(', '), 'info');
        botones.forEach(function(b, i) {
            log('📋 Botón ' + i + ': "' + b.etiqueta + '" anim="' + b.anim + '" dual=' + b.dual + ' hold=' + (b.hold || 'no definido'), 'info');
        });
    } else {
        log('⚠️ botones no existe o no es array (revisa el orden de carga del HTML)', 'warn');
    }

    if (typeof animaciones !== 'undefined' && animaciones) {
        log('✅ animaciones con ' + Object.keys(animaciones).length + ' claves: ' + Object.keys(animaciones).join(', '), 'info');
        Object.keys(animaciones).forEach(function(nombre) {
            var anim = animaciones[nombre];
            log('🎬 "' + nombre + '": ' + anim.frames.length + ' frames, fps=' + anim.fps + ', loop=' + anim.loop, 'info');
        });
    } else {
        log('⚠️ animaciones no existe (revisa que js/animaciones.js cargue ANTES que el controlador)', 'warn');
    }
} catch (err) {
    log('❌ El diagnostico fallo pero el controlador sigue vivo: ' + err.message, 'error');
}
// ============ FIN DIAGNOSTICO BLINDADO ============

function detenerAnimacion() {
    if (intervaloAnimacion) { clearInterval(intervaloAnimacion); intervaloAnimacion = null; }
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
    log('🔄 Girar: orientacion=' + orientacion, 'info');
}

function animar(nombre, modo) {
    modo = modo || 'auto';
    log('▶ animar("' + nombre + '","' + modo + '")', 'debug');
    detenerAnimacion();
    const anim = animaciones[nombre];
    if (!anim) { log('❌ Sin animacion "' + nombre + '"', 'error'); info.textContent = '❌ Sin animación: ' + nombre; return; }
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

function activarPose(nombre) {
    log('🧎 activarPose("' + nombre + '")', 'debug');
    detenerAnimacion();
    const anim = animaciones[nombre];
    if (!anim) { log('❌ No existe animacion para pose "' + nombre + '"', 'error'); return; }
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

function soltarPose() {
    log('⬆️ soltarPose()', 'debug');
    const btn = document.querySelector(`[data-anim="${bucleActivo}"]`);
    if (btn) btn.classList.remove('btn-activo');
    activarBucle('posicion_inicial');
}

function poseMomentanea(nombre) {
    log('⚡ poseMomentanea("' + nombre + '")', 'debug');
    activarPose(nombre);
    setTimeout(() => { if (bucleActivo === nombre) soltarPose(); }, 700);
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
    if (animacionActual && animaciones[animacionActual]) {
        personaje.src = animaciones[animacionActual].frames[animaciones[animacionActual].frames.length - 1];
    }
    info.textContent = '⏸ ' + (animacionActual || '').toUpperCase() + ' en pausa';
}

function construirBotones() {
    log('🔨 construirBotones con ' + botones.length + ' botones', 'debug');
    const cont = document.getElementById('botonera');
    if (!cont) { log('❌ No existe #botonera', 'error'); return; }
    botones.forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'btn ' + b.clase;
        btn.textContent = b.etiqueta;
        btn.dataset.anim = b.anim;

        if (b.dual) {
            const esPose = b.hold === 'pose';
            const umbral = esPose ? UMBRAL_POSE : UMBRAL_LOOP;
            log('🎯 dual "' + b.etiqueta + '" modo=' + (esPose ? 'pose' : 'loop') + ' umbral=' + umbral, 'info');

            const down = (e) => {
                e.preventDefault();
                acaboDeMantener = false;
                tInicio = Date.now();
                clearTimeout(tmBucle);
                log('👇 ' + b.etiqueta + ' ' + e.type, 'debug');
                tmBucle = setTimeout(() => {
                    acaboDeMantener = true;
                    log('⏱ ' + b.etiqueta + ' MANTENIDO', 'debug');
                    if (esPose) activarPose(b.anim); else activarBucle(b.anim);
                }, umbral);
            };
            const up = (e) => {
                e.preventDefault();
                clearTimeout(tmBucle);
                log('👆 ' + b.etiqueta + ' ' + e.type + ' dur=' + (Date.now() - tInicio) + 'ms mantenido=' + acaboDeMantener, 'debug');
                if (esPose && acaboDeMantener) soltarPose();
            };
            const click = (e) => {
                e.preventDefault();
                log('🖱 ' + b.etiqueta + ' click mantenido=' + acaboDeMantener, 'debug');
                if (acaboDeMantener) { acaboDeMantener = false; return; }
                if (esPose) poseMomentanea(b.anim);
                else { if (bucleActivo === b.anim) detenerBucle(); else animar(b.anim, 'una'); }
            };

            btn.addEventListener('touchstart', down, { passive: false });
            btn.addEventListener('touchend', up, { passive: false });
            btn.addEventListener('mousedown', down);
            btn.addEventListener('mouseup', up);
            btn.addEventListener('click', click);
            btn.addEventListener('mouseleave', () => clearTimeout(tmBucle));
        } else {
            btn.onclick = () => {
                log('🖱 ' + b.etiqueta + ' click simple', 'debug');
                if (bucleActivo) detenerBucle();
                animar(b.anim, 'auto');
            };
        }
        cont.appendChild(btn);
        log('✅ botón "' + b.etiqueta + '" añadido', 'info');
    });

    const girarBtn = document.createElement('button');
    girarBtn.className = 'btn btn-sistema';
    girarBtn.textContent = '🔄 Girar';
    girarBtn.onclick = girar;
    cont.appendChild(girarBtn);
}

function precargar() {
    Object.values(animaciones).forEach(a =>
        a.frames.forEach(f => {
            const img = new Image();
            img.onload = () => log('✅ img ' + f, 'debug');
            img.onerror = () => log('❌ img NO carga: ' + f, 'error');
            img.src = f;
        })
    );
}

window.addEventListener('load', () => {
    log('🚀 load disparado', 'info');
    if (typeof animaciones === 'undefined') {
        log('❌ En load falta animaciones: revisa que js/animaciones.js este en el HTML ANTES del controlador', 'error');
        info.textContent = '❌ Falta animaciones.js';
        return;
    }
    precargar();
    construirBotones();
    actualizarEtiquetas();
    setTimeout(() => activarBucle('posicion_inicial'), 300);
});
