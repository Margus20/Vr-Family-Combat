// Controlador del boton Derribado al suelo.
// onClick unico: si no esta en el suelo, interrumpe TODO y lo tira;
// si ya esta en el suelo, lo levanta (provisional hasta el boton de levantarse).
controladores.push({
    anim: 'derribado_al_suelo',
    tipo: 'simple',
    onClick: function() {
        if (enSuelo) {
            // Levantarse del suelo (puente temporal, sin estamina aun)
            enSuelo = false;
            bucleRetorno = 'posicion_inicial';
            detenerBucle();
            activarBucle('posicion_inicial');
            return;
        }
        // Tirar: interrumpe cualquier estado, incluso un salto en el aire
        enAire = false;
        detenerBucle();
        animar('derribado_al_suelo', 'una');
    }
});
