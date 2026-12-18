// Estado global del juego. Variables compartidas por el motor y los controladores.
const SUELO = 9;
const UMBRAL_LOOP = 700;
const UMBRAL_POSE = 400;
let orientacion = 1;
let posicionActual = 50;
let animacionActual = null;
let frameActual = 0;
let intervaloAnimacion = null;
let bucleActivo = null;
let holdModoActivo = null;
let enAire = false;
let bucleRetorno = 'posicion_inicial';
let enSuelo = false;
