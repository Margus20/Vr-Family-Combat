// Boton: Bloqueo fusionado (rojo, centro). Un solo boton cubre los dos bloqueos.
// Detecta la postura al pulsar: de pie hace bloqueo_de_pie, agachado hace bloqueo_agachado.
botones.push({
    anim: 'bloqueo',
    etiqueta: 'Bloqueo',
    clase: 'btn-ataque btn-centro',
    dual: true,
    hold: 'pose'
});
