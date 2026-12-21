// Animaciones del golpe derecho: variantes por postura.
// Solo la variante DE PIE tiene secuencia completa hoy (5 fotogramas).
// Agachado y aire quedan sin registrar -> el boton no hace nada en esas posturas.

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

// Variante AGACHADO: cuando crees la carpeta, descomenta y agrega los fotogramas.
// animaciones.golpe_derecho_agachado = {
//     frames: [
//         R + 'golpe_derecho_agachado/01.png',
//         R + 'golpe_derecho_agachado/02.png',
//         R + 'golpe_derecho_agachado/03.png'
//     ],
//     fps: 14,
//     loop: false
// };

// Variante AIRE: requiere el modulo overlay (siguiente paso).
// animaciones.golpe_derecho_aire = { ... };
