// Controlador del boton Bloqueo de pie.
// Regla: solo se puede ejecutar si el personaje esta de pie
// (posicion_inicial o ya bloqueando de pie).
// Al soltar el bloqueo, vuelve a posicion inicial respirando.
controladores.push({
    anim: 'bloqueo_de_pie',
    tipo: 'pose',
    umbral: 400,

    onCorto: function() {
        // Condicion: debe estar de pie o ya bloqueando de pie.
        if (bucleActivo !== 'posicion_inicial' && bucleActivo !== 'bloqueo_de_pie') {
            info.textContent = '⚠️ Debes estar DE PIE para bloquear';
            return;
        }
        // Si ya esta bloqueando, soltar el bloqueo y volver a respirar.
        if (bucleActivo === 'bloqueo_de_pie') {
            activarBucle('posicion_inicial');
            return;
        }
        // Si esta de pie, bloqueo momentaneo medio segundo y vuelve a respirar.
        activarPose('bloqueo_de_pie');
        setTimeout(function() {
            if (bucleActivo === 'bloqueo_de_pie') activarBucle('posicion_inicial');
        }, 500);
    },

    onMantener: function() {
        // Condicion: debe estar de pie o ya bloqueando de pie.
        if (bucleActivo !== 'posicion_inicial' && bucleActivo !== 'bloqueo_de_pie') {
            info.textContent = '⚠️ Debes estar DE PIE para bloquear';
            return;
        }
        // Bloqueo sostenido. Al soltar, el toque corto posterior lo desbloquea.
        activarPose('bloqueo_de_pie');
    },

    onSoltar: function() {
        // No hace nada al soltar el dedo: el bloqueo queda sostenido
        // hasta que el usuario de un toque corto para desbloquear.
    }
});
