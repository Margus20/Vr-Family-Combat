// Controlador del boton Bloqueo agachado.
// Regla: solo se puede ejecutar si el personaje esta agachado
// (pose sostenida o momentanea). Al soltar el bloqueo, el personaje
// NO vuelve a posicion inicial, se queda agachado.
controladores.push({
    anim: 'bloqueo_agachado',
    tipo: 'pose',
    umbral: 400,

    onCorto: function() {
        // Condicion: debe estar agachado o ya bloqueado agachado.
        if (bucleActivo !== 'agachado' && bucleActivo !== 'bloqueo_agachado') {
            info.textContent = '⚠️ Debes estar AGACHADO para bloquear';
            return;
        }
        // Si ya esta bloqueado, soltar el bloqueo pero mantener agachado.
        if (bucleActivo === 'bloqueo_agachado') {
            volverAgachado();
            return;
        }
        // Si esta agachado, bloqueo momentaneo medio segundo y relaja.
        activarPose('bloqueo_agachado');
        setTimeout(function() {
            if (bucleActivo === 'bloqueo_agachado') volverAgachado();
        }, 500);
    },

    onMantener: function() {
        // Condicion: debe estar agachado o ya bloqueado agachado.
        if (bucleActivo !== 'agachado' && bucleActivo !== 'bloqueo_agachado') {
            info.textContent = '⚠️ Debes estar AGACHADO para bloquear';
            return;
        }
        // Bloqueo sostenido. Al soltar, el toque corto posterior lo desbloquea.
        activarPose('bloqueo_agachado');
    },

    onSoltar: function() {
        // No hace nada al soltar el dedo: el bloqueo queda sostenido
        // hasta que el usuario de un toque corto para desbloquear.
    }
});

// Funcion auxiliar: quita el resaltado del bloqueo y reactiva la pose agachada.
function volverAgachado() {
    var btnBloqueo = document.querySelector('[data-anim="bloqueo_agachado"]');
    if (btnBloqueo) btnBloqueo.classList.remove('btn-activo');
    activarPose('agachado');
}
