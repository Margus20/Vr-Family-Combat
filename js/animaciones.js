// Esqueleto de animaciones. Define las variables compartidas
// y el objeto vacio que los modulos van llenando.

// Ruta base de las imagenes del personaje.
// Se lee del registro de jugadores (el primero que tenga activo: true).
// Si el registro no existe o no hay nadie activo, usa 'img/marcos_tulio/' por defecto.
const jugadorActivo = (typeof jugadores !== 'undefined') ? jugadores.find(function(j) { return j.activo; }) : null;
const R = jugadorActivo ? jugadorActivo.carpeta : 'img/marcos_tulio/';
const SM = R + 'salto_mortal/';

// Funcion auxiliar: devuelve el arreglo de fotogramas en orden inverso.
const invertir = arr => [...arr].reverse();

// Todos los sprites miran hacia la DERECHA. El volteo lo decide
// unicamente la orientacion (boton Girar) en el motor.
const animacionesIzquierda = [];

// Objeto global que los modulos van llenando.
const animaciones = {};

// Animacion: Posicion inicial (reposo en bucle)
animaciones.posicion_inicial = {
    frames: [
        R + 'posicion_inicial/idle_01.png',
        R + 'posicion_inicial/idle_02.png',
        R + 'posicion_inicial/idle_03.png'
    ],
    fps: 5,
    loop: true
};
