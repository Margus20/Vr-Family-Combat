// Loader de scripts. Cada boton se declara UNA vez y el bucle genera sus rutas.
// REGLA DE ORO: las listas son ACUMULATIVAS, cada boton nuevo se AGREGA al final.

const movimientos = [
    'posicion_inicial',
    'agachado',
    'caminando',
    'caminando_atras',
    'corriendo',
    'derribado_al_suelo',
    'levantandose_del_suelo',
    'salto',
    'salto_mortal',
    'salto_mortal_adelante',
    'voltereta_apoyado_en_manos',
    'voltereta_apoyado_en_manos_atras',
    'ganador',
    'golpe_recibido'
];

// 'bloqueo' es accion: genera boton y controlador, pero NO busca animacion propia,
// porque reutiliza bloqueo_de_pie y bloqueo_agachado segun la postura.
const acciones = ['girar', 'bloqueo'];

// Golpes con variantes por postura
const golpes = ['golpe_derecho', 'golpe_izquierdo', 'patada_derecha', 'patada_izquierda', 'uppercut', 'poder'];

// Animaciones de bloqueo: ya no son botones propios, pero sus fotogramas se siguen
// cargando porque el boton fusionado 'bloqueo' las reutiliza segun la postura.
const animacionesBloqueo = ['bloqueo_de_pie', 'bloqueo_agachado'];

const conBoton = movimientos.concat(acciones).concat(golpes);

// 1. Botones
conBoton.forEach(function(n) {
    document.write('<script src="js/botones/' + n + '.js"><\/script>');
});

// 2. Controladores
conBoton.forEach(function(n) {
    document.write('<script src="js/controladores/' + n + '.js"><\/script>');
});

// 3. Esqueleto de animaciones + modulos
document.write('<script src="js/animaciones.js"><\/script>');
movimientos.forEach(function(n) {
    document.write('<script src="js/animaciones/' + n + '.js"><\/script>');
});
golpes.forEach(function(n) {
    document.write('<script src="js/animaciones/' + n + '.js"><\/script>');
});
animacionesBloqueo.forEach(function(n) {
    document.write('<script src="js/animaciones/' + n + '.js"><\/script>');
});

// 4. Cerebro de variantes (mapa + deteccion de postura)
document.write('<script src="js/variantes.js"><\/script>');

// 5. Motor del juego (modularizado en js/motor/)
document.write('<script src="js/jugadores.js"><\/script>');
document.write('<script src="js/estado.js"><\/script>');
document.write('<script src="js/motor/utilidades.js"><\/script>');
document.write('<script src="js/motor/interfaz.js"><\/script>');
document.write('<script src="js/motor/normalizador.js"><\/script>');
document.write('<script src="js/motor/overlay.js"><\/script>');
document.write('<script src="js/motor/animacion.js"><\/script>');
document.write('<script src="js/motor/estados.js"><\/script>');
document.write('<script src="js/motor/precarga.js"><\/script>');
document.write('<script src="js/motor/proyectil.js"><\/script>');
document.write('<script src="js/escenarios.js"><\/script>');
document.write('<script src="js/motor/escenario.js"><\/script>');

// 6. Controlador principal
document.write('<script src="js/controlador.js"><\/script>');
