// Animaciones del golpe derecho: variantes por postura.

animaciones.golpe_derecho_de_pie = {
    frames: [
        R + 'golpe_de_pie_derecho/01.png',
        R + 'golpe_de_pie_derecho/02.png',
        R + 'golpe_de_pie_derecho/03.png',
        R + 'golpe_de_pie_derecho/04.png',
        R + 'golpe_de_pie_derecho/05.png'
    ],
    fps: 14,
    loop: false
};

// Variante AGACHADO: cuando crees la carpeta, descomenta.
// animaciones.golpe_derecho_agachado = {
//     frames: [
//         R + 'golpe_derecho_agachado/01.png',
//         R + 'golpe_derecho_agachado/02.png',
//         R + 'golpe_derecho_agachado/03.png'
//     ],
//     fps: 14,
//     loop: false
// };

// Variante AIRE: usa overlay para no romper la parabola del salto.
animaciones.golpe_derecho_aire = {
    frames: [
        R + 'golpe_derecho_enel_aire/01.png'
    ],
    fps: 14,
    loop: false
};
