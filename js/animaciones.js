// Esqueleto de animaciones. Define las variables compartidas
// y el objeto vacio que los modulos van llenando.

// Ruta base de las imagenes del personaje
const R = 'img/marcos_tulio/';
const SM = R + 'salto_mortal/';

// Funcion auxiliar: devuelve el arreglo de fotogramas en orden inverso.
const invertir = arr => [...arr].reverse();

// Todos los sprites miran hacia la DERECHA. El volteo lo decide
// unicamente la orientacion (boton Girar) en el motor.
const animacionesIzquierda = [];

// Objeto global que los modulos van llenando.
const animaciones = {};
