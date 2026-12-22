// Animacion del PODER. Se divide en dos partes porque son dos objetos distintos.
// Parte 1: el personaje (frames 01 y 02) hace el gesto de lanzar y vuelve a su postura.
// Parte 2: la pelota (frame 03) es un proyectil independiente que viaja en linea recta.

// El personaje: solo los dos fotogramas del lanzamiento. Sin elevacion ni desplazamiento.
// fps: cuanto dura cada fotograma en pantalla. Ajustalo si el gesto se ve muy rapido.
animaciones.poder = {
    frames: [
        R + 'poder/01.png',
        R + 'poder/02.png'
    ],
    fps: 10,
    loop: false
};

// La pelota: un solo fotograma, el 03. Esta imagen NO se anima en el personaje,
// la mueve el sistema de proyectiles hacia adelante hasta chocar o salir de pantalla.
animaciones.poder_proyectil = {
    frames: [
        R + 'poder/03.png'
    ],
    fps: 1,
    loop: false
};
