let animacionActual = null;
let frameActual = 0;
let intervaloAnimacion = null;
let comboActivo = false;
let posicionActual = 50;
let orientacion = 1; // 1 = mirando derecha, -1 = mirando izquierda

function detenerAnimacion() {
    if (intervaloAnimacion) {
        clearInterval(intervaloAnimacion);
        intervaloAnimacion = null;
    }
}

function aplicarVolteo(nombre) {
    const esIzquierda = animacionesIzquierda.includes(nombre);
    // Sprites de ataque miran derecha; sprites de idle miran izquierda.
    // Decidimos voltear según la orientación actual del personaje.
    const debeVoltear = (orientacion === 1 && esIzquierda) || (orientacion === -1 && !esIzquierda);
    if (debeVoltear) {
        personaje.classList.add('volteado');
    } else {
        personaje.classList.remove('volteado');
    }
}

function aplicarDesplazamiento(anim, progreso) {
    if (!anim.desplazamiento && !anim.elevacion) return;
    
    const desplazamientoTotal = anim.desplazamiento || 0;
    const elevacionTotal = anim.elevacion || 0;
    
    // El desplazamiento se traduce a pantalla según la orientación
    const desplazamientoActual = desplazamientoTotal * progreso * orientacion;
    const curvaElevacion = 4 * progreso * (1 - progreso);
    const elevacionActual = elevacionTotal * curvaElevacion;
    
    personaje.style.left = `calc(${posicionActual}% + ${desplazamientoActual}px)`;
    personaje.style.bottom = `calc(20% + ${elevacionActual}px)`;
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

function animar(nombre) {
    if (comboActivo) return;
    
    // Detener cualquier animación anterior inmediatamente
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

    // Mostrar el primer frame inmediatamente
    personaje.src = anim.frames[0];
    
    // Aplicar posición inicial si tiene desplazamiento
    if (anim.desplazamiento || anim.elevacion) {
        aplicarDesplazamiento(anim, 0);
    }

    const intervalo = 1000 / anim.fps;
    const totalFrames = anim.frames.length;

    intervaloAnimacion = setInterval(() => {
        // Incrementar frame
        frameActual++;
        
        // Si ya mostramos todos los frames
        if (frameActual >= totalFrames) {
            detenerAnimacion();
            
            // Solo idle y walk son animaciones en loop
            if (anim.loop) {
                frameActual = 0;
                personaje.src = anim.frames[0];
            } else {
                // Las demás animaciones se ejecutan una vez
                info.textContent = '✓ ' + nombre.toUpperCase() + ' completada';
                
                // Mantener la posición final si hubo desplazamiento
                if (anim.desplazamiento) {
                    const desplazamientoEnPorcentaje = (anim.desplazamiento / 10) * orientacion;
                    posicionActual += desplazamientoEnPorcentaje;
                    posicionActual = Math.max(10, Math.min(90, posicionActual));
                    personaje.style.left = `${posicionActual}%`;
                    personaje.style.bottom = '20%';
                }
                
                // Volver al idle después de 500ms
                setTimeout(() => {
                    if (!comboActivo) {
                        animar('idle');
                    }
                }, 500);
                return;
            }
        } else {
            // Mostrar el siguiente frame
            personaje.src = anim.frames[frameActual];
            
            // Aplicar desplazamiento progresivo
            if (anim.desplazamiento || anim.elevacion) {
                const progreso = frameActual / totalFrames;
                aplicarDesplazamiento(anim, progreso);
            }
        }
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
                const totalFrames = anim.frames.length;
                
                intervaloAnimacion = setInterval(() => {
                    frameActual++;
                    
                    if (frameActual >= totalFrames) {
                        if (anim.loop && !esUltima) {
                            frameActual = 0;
                            personaje.src = anim.frames[0];
                        } else {
                            detenerAnimacion();
                            resolve();
                            return;
                        }
                    } else {
                        personaje.src = anim.frames[frameActual];
                        
                        if (anim.desplazamiento || anim.elevacion) {
                            const progreso = frameActual / totalFrames;
                            aplicarDesplazamiento(anim, progreso);
                        }
                    }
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
    posicionActual = 50;
    personaje.style.left = '50%';
    personaje.style.bottom = '20%';
    info.textContent = '✅ Combo completado';
    setTimeout(() => animar('idle'), 200);
}
