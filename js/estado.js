// Estado global del juego. Variables compartidas por el motor y los controladores.
// SUELO y posicionActual se leen del registro de jugadores (jugadores[0] = humano).
// Mientras haya un solo personaje, el registro devuelve 9 y 50, o sea NADA cambia a simple vista.
const SUELO = (typeof jugadores !== 'undefined' && jugadores[0]) ? jugadores[0].suelo : 9;
const UMBRAL_LOOP = 700;
const UMBRAL_POSE = 400;
let orientacion = 1;
let posicionActual = (typeof jugadores !== 'undefined' && jugadores[0]) ? jugadores[0].spawn : 50;
let animacionActual = null;
let frameActual = 0;
let intervaloAnimacion = null;
let bucleActivo = null;
let holdModoActivo = null;
let enAire = false;
let bucleRetorno = 'posicion_inicial';
let enSuelo = false;
