// Animacion: Caminando hacia atras (secuencia de 4 fotogramas invertidos)
// Usa la funcion invertir() para reutilizar los mismos frames de caminando
// pero en orden inverso (04 -> 03 -> 02 -> 01).
// Desplazamiento negativo: se mueve en direccion contraria a la orientacion.
animaciones.caminando_atras = {
    frames: invertir([
        R + 'caminando/01.png',
        R + 'caminando/02.png',
        R + 'caminando/03.png',
        R + 'caminando/04.png'
    ]),
    fps: 8,
    loop: false,
    desplazamiento: -60
};
