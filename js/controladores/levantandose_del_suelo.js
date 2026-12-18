// Controlador del boton Levantandose del suelo.
// Regla de oro: SOLO se activa si enSuelo es true (personaje derribado).
// Desde de pie, agachado, bloqueado o en el aire, se niega con aviso.
controladores.push({
    anim: 'levantandose_del_suelo',
    tipo: 'simple',
    onClick: function() {
        // Unica condicion de entrada: debe estar en el suelo.
        if (!enSuelo) {
            info.textContent = '⚠️ Solo puedes levantarte si estas DERribado en el suelo';
            return;
        }

        // PUERTA ABIERTA PARA EL FUTURO (estamina):
        // Cuando exista el sistema de vida, aqui se consultara la estamina
        // para decidir si puede levantarse o queda derrotado para siempre.
        // Ejemplo de como se engancha:
        //   if (estamina < 20) { info.textContent = '💀 Sin estamina para levantarse'; return; }
        // Por ahora no hay estamina, asi que siempre puede levantarse.

        // Salir del estado de suelo y animar la subida.
        enSuelo = false;
        bucleRetorno = 'posicion_inicial';
        detenerBucle();
        animar('levantandose_del_suelo', 'una');
    }
});
