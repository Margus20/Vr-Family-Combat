// Animaciones de la patada derecha: variantes por postura.

animaciones.patada_derecha_de_pie = {
    frames: [
        R + 'patada_de_pie_derecha/01.png',
        R + 'patada_de_pie_derecha/02.png',
        R + 'patada_de_pie_derecha/03.png'
    ],
    fps: 14,
    loop: false
};

animaciones.patada_derecha_agachado = {
    frames: [
        R + 'patada_derecha_agachado/01.png'
    ],
    fps: 14,
    loop: false
};

// Variante AIRE: usa solo el fotograma 02 (la patada lanzada).
// Se dibuja con overlay sobre la parabola del salto.
animaciones.patada_derecha_aire = {
    frames: [
        R + 'patada_voladora_derecha/02.png'
    ],
    fps: 14,
    loop: false
};
