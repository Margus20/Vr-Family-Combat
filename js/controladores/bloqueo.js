// Controlador del boton BLOQUEO fusionado (rojo, centro).
// Reemplaza a bloqueo_de_pie y bloqueo_agachado. Al pulsar mira la postura:
// de pie (posicion_inicial) ejecuta bloqueo_de_pie, agachado ejecuta bloqueo_agachado.
// Toque corto cuando ya bloquea -> desbloquea. Mantener -> bloqueo sostenido hasta un toque corto.
// El resaltado dorado del boton lo manejo aqui mismo, porque el boton ya no se llama
// bloqueo_de_pie ni bloqueo_agachado sino bloqueo.

function resaltarBloqueo() {
    var b = document.querySelector('[data-anim="bloqueo"]');
    if (b) b.classList.add('btn-activo');
}
function desresaltarBloqueo() {
    var b = document.querySelector('[data-anim="bloqueo"]');
    if (b) b.classList.remove('btn-activo');
}

controladores.push({
    anim: 'bloqueo',
    tipo: 'pose',
    umbral: 400,

    onCorto: function() {
        // Si ya esta bloqueando de pie, desbloquear y volver a respirar.
        if (bucleActivo === 'bloqueo_de_pie') {
            desresaltarBloqueo();
            activarBucle('posicion_inicial');
            return;
        }
        // Si ya esta bloqueando agachado, soltar el bloqueo pero seguir agachado.
        if (bucleActivo === 'bloqueo_agachado') {
            desresaltarBloqueo();
            activarPose('agachado');
            return;
        }
        // Estando de pie, bloqueo momentaneo medio segundo.
        if (bucleActivo === 'posicion_inicial') {
            resaltarBloqueo();
            activarPose('bloqueo_de_pie');
            setTimeout(function() {
                if (bucleActivo === 'bloqueo_de_pie') { desresaltarBloqueo(); activarBucle('posicion_inicial'); }
            }, 500);
            return;
        }
        // Estando agachado, bloqueo momentaneo medio segundo y relaja a agachado.
        if (bucleActivo === 'agachado') {
            resaltarBloqueo();
            activarPose('bloqueo_agachado');
            setTimeout(function() {
                if (bucleActivo === 'bloqueo_agachado') { desresaltarBloqueo(); activarPose('agachado'); }
            }, 500);
            return;
        }
        info.textContent = '⚠️ Debes estar DE PIE o AGACHADO para bloquear';
    },

    onMantener: function() {
        // De pie o ya bloqueando de pie -> bloqueo de pie sostenido.
        if (bucleActivo === 'posicion_inicial' || bucleActivo === 'bloqueo_de_pie') {
            resaltarBloqueo();
            activarPose('bloqueo_de_pie');
            return;
        }
        // Agachado o ya bloqueando agachado -> bloqueo agachado sostenido.
        if (bucleActivo === 'agachado' || bucleActivo === 'bloqueo_agachado') {
            resaltarBloqueo();
            activarPose('bloqueo_agachado');
            return;
        }
        info.textContent = '⚠️ Debes estar DE PIE o AGACHADO para bloquear';
    },

    onSoltar: function() {
        // El bloqueo sostenido queda activo hasta un toque corto que lo suelta.
    }
});
