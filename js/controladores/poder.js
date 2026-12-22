// Controlador del boton Poder (proyectil).
// Un solo toque. Solo se activa desde de pie o agachado.
// Jamas en el aire, jamas derribado, jamas en otra postura.
// El personaje hace el gesto (2 frames) y al terminar lanza la pelota.
// La pelota viaja independiente hasta chocar o salir de pantalla.
controladores.push({
    anim: 'poder',
    tipo: 'simple',
    onClick: function() {
        // No lanzar si esta derribado en el suelo.
        if (enSuelo) {
            info.textContent = '⚠️ Estás derribado, levántate primero';
            return;
        }
        // Detectar postura ANTES de animar.
        const postura = detectarPostura();
        // No lanzar si esta en el aire.
        if (postura === 'aire') {
            info.textContent = '⚠️ No puedes lanzar poder en el aire';
            return;
        }
        // Solo permitir desde de_pie o agachado.
        if (postura !== 'de_pie' && postura !== 'agachado') {
            return;
        }
        // Guardar la postura de origen para volver despues.
        bucleRetorno = (postura === 'agachado') ? 'agachado' : 'posicion_inicial';
        // 1. Animar el gesto del personaje (frames 01 y 02).
        animar('poder', 'una');
        // 2. Cuando termine el gesto, lanzar la pelota.
        // El gesto dura (1000/fps) * numFrames = (1000/10) * 2 = 200ms.
        // Esperamos 250ms para asegurar que el personaje ya mostro el frame 02.
        setTimeout(function() {
            const anim = animaciones.poder_proyectil;
            if (anim && anim.frames[0]) {
                lanzarProyectil(anim.frames[0]);
            }
        }, 250);
    }
});
