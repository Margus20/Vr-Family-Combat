// Controlador del boton Posicion inicial.
// Tipo loop: mantener activa bucle, toque corto detiene o hace un ciclo.
controladores.push({
    anim: 'posicion_inicial',
    tipo: 'loop',
    umbral: 400,
    onCorto: function() {
        if (bucleActivo === 'posicion_inicial') detenerBucle();
        else animar('posicion_inicial', 'una');
    },
    onMantener: function() { activarBucle('posicion_inicial'); },
    onSoltar: function() { }
});
