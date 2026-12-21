// Animaciones del golpe izquierdo: variantes por postura.

animaciones.golpe_izquierdo_de_pie = {
    frames: [
        R + 'golpe_de_pie_izquierdo/01.png'
    ],
    fps: 14,
    loop: false
};

animaciones.golpe_izquierdo_agachado = {
    frames: [
        R + 'golpe_izquierdo_agachado/crouch_punch_01.png'
    ],
    fps: 14,
    loop: false
};

// Variante AIRE: usa solo el fotograma 02 (el unico donde lanza el puno).
// Se dibuja con overlay sobre la parabola del salto.
animaciones.golpe_izquierdo_aire = {
    frames: [
        R + 'golpe_izquierdo_enel_aire/02.png'
    ],
    fps: 14,
    loop: false
};
