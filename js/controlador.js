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
                setTimeout(() => {
                    if (!comboActivo) {
                        animar('idle');
                    }
                }, 300);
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
    
    try {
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
                
                const intervalo = 1000 / anim.fps;
                const esUltima = (i === secuencia.length - 1);
                const duracionMaxima = esUltima && anim.loop ? 1200 : (anim.frames.length * 1000 / anim.fps) + 200;
                
                intervaloAnimacion = setInterval(() => {
                    frameActual++;
                    if (frameActual >= anim.frames.length) {
                        if (anim.loop && !esUltima) {
                            frameActual = 0;
                        } else {
                            detenerAnimacion();
                            resolve();
                            return;
                        }
                    }
                    personaje.src = anim.frames[frameActual];
                }, intervalo);
                
                setTimeout(() => {
                    detenerAnimacion();
                    resolve();
                }, duracionMaxima);
            });
            
            await new Promise(r => setTimeout(r, 150));
        }
    } catch (error) {
        console.error('Error en combo:', error);
    }
    
    comboActivo = false;
    detenerAnimacion();
    info.textContent = '✅ Combo completado';
    setTimeout(() => animar('idle'), 200);
}
