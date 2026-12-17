// Controlador del boton Agachado.
// Tipo pose: mantener sostiene la pose, toque corto hace agachamiento momentaneo
// o suelta si ya estaba sostenido.
controladores.push({
    anim: 'agachado',
    tipo: 'pose',
    umbral: 400,
    onCorto: function() {
        if (bucleActivo === 'agachado') soltarPose();
        else poseMomentanea('agachado');
    },
    onMantener: function() { activarPose('agachado'); },
    onSoltar: function() { }
});
