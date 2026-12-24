// Controlador del boton Golpe recibido.
// Boton simple: un toque interrumpe lo que sea y dispara la reaccion.
// No tiene restriccion de postura a proposito: se activa de pie, agachado o en el aire.
controladores.push({
    anim: 'golpe_recibido',
    tipo: 'simple',
    onClick: function() {
        animar('golpe_recibido', 'auto');
    }
});
