let animacionActual = null;
let frameActual = 0;
let intervaloAnimacion = null;
let comboActivo = false;

function detenerAnimacion() {
    if (intervaloAnimacion) {
        clearInterval(intervaloAnimacion);
        intervaloAnimacion = null;
    }
}

function aplicarVolteo(nombre) {
    if (animacionesIzquierda.includes(nombre)) {
        personaje.classList.add('volteado');
    } else {
        personaje.classList.remove('volteado');
    }
}

function animar(nombre) {
    if (comboActivo) return;
    
    detenerAnimacion();

    const anim = animaciones[nombre];
    if (!anim) {
        info.textContent = '❌ Animación no encontrada: ' + nombre;
        return;
    }

    aplicarVolteo(nombre);
    frameActual = 0;
    animacionActual = nombre;
    info.textContent = '▶ ' + nombre.toUpperCase();

    personaje.src = anim.frames[0];

    const intervalo = 1000 / anim.fps;

    intervaloAnimacion = setInterval(() => {
        frameActual++;
        
        if (frameActual >= anim.frames.length) {
            if (anim.loop) {
                frameActual = 0;
            } else {
                detenerAnimacion();
                info.textContent = '✓ ' + nombre.toUpperCase() + ' completada';
                if (!comboActivo) {
                    setTimeout(() => animar('idle'), 500);
                }
                return;
            }
        }
        
        personaje.src = anim.frames[frameActual];
    }, intervalo);
}

async function ejecutarCombo(nombreCombo) {
    if (comboActivo) return;
    
    const secuencia = combos[nombreCombo];
    if (!secuencia) return;
    
    comboActivo = true;
    info.textContent = '🔥 COMBO: ' + nombreCombo.toUpperCase();
    
    for (let i = 0; i < secuencia.length; i++) {
        await new Promise((resolve) => {
            const anim = animaciones[secuencia[i]];
            if (!anim) {
                resolve();
                return;
            }
            
            aplicarVolteo(secuencia[i]);
            frameActual = 0;
            personaje.src = anim.frames[0];
            
            const duracionTotal = (anim.frames.length * 1000) / anim.fps;
            const intervalo = 1000 / anim.fps;
            
            intervaloAnimacion = setInterval(() => {
                frameActual++;
                if (frameActual >= anim.frames.length) {
                    if (anim.loop && i < secuencia.length - 2) {
                        frameActual = 0;
                    } else {
                        detenerAnimacion();
                        resolve();
                        return;
                    }
                }
                personaje.src = anim.frames[frameActual];
            }, intervalo);
            
            if (anim.loop) {
                setTimeout(() => {
                    detenerAnimacion();
                    resolve();
                }, duracionTotal);
            }
        });
        
        await new Promise(r => setTimeout(r, 100));
    }
    
    comboActivo = false;
    info.textContent = '✅ Combo completado';
    setTimeout(() => animar('idle'), 300);
}
