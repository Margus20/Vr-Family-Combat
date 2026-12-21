// Animaciones de la patada izquierda: variantes por postura.

animaciones.patada_izquierda_de_pie = {
    frames: [
        R + 'patada_de_pie_izquierda/01.png',
        R + 'patada_de_pie_izquierda/02.png'
    ],
    fps: 14,
    loop: false
};

// Variante AGACHADO: la carpeta real se llama patada_baja_izquierda,
// pero aqui la registramos con el nombre logico patada_izquierda_agachado
// para que el boton funcione coherente.
animaciones.patada_izquierda_agachado = {
    frames: [
        R + 'patada_baja_izquierda/01.png'
    ],
    fps: 14,
    loop: false
};

// Variante AIRE: usa solo el fotograma 02 (la patada voladora).
// Se dibuja con overlay sobre la parabola del salto.
animaciones.patada_izquierda_aire = {
    frames: [
        R + 'patada_voladora_izquierda/02.png'
    ],
    fps: 14,
    loop: false
};
