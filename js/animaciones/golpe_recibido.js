// Animacion: Golpe recibido (reaccion al impacto).
// 3 fotogramas, sin elevacion, con retroceso leve/mediano hacia atras.
// desplazamiento NEGATIVO = retrocede (hacia atras respecto a su orientacion).
// Si en pantalla lo ves AVANZAR en vez de retroceder, cambia -40 por 40.
// Para ver los fotogramas mas despacio y analizarlos, baja fps de 8 a 6.
animaciones.golpe_recibido = {
    frames: [
        R + 'golpe_recibido/hit_01.png',
        R + 'golpe_recibido/hit_02.png',
        R + 'golpe_recibido/hit_03.png'
    ],
    fps: 8,
    loop: false,
    desplazamiento: -40,
    terminal: false
};
