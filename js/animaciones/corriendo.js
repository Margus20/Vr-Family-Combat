// Animacion: Corriendo (7 fotogramas para fluidez natural)
// fps 8 = igual que caminando, para que el cambio de fotogramas sea el mismo ritmo.
// desplazamiento 200 = ajustado al ciclo largo de 7 frames para que avance rapido.
animaciones.corriendo = {
    frames: [
        R + 'corriendo/00.png',
        R + 'corriendo/01.png',
        R + 'corriendo/02.png',
        R + 'corriendo/03.png',
        R + 'corriendo/04.png',
        R + 'corriendo/05.png',
        R + 'corriendo/06.png'
    ],
    fps: 12,
    loop: false,
    desplazamiento: 120
};
