// Loader de scripts. En vez de escribir las rutas a mano, se declara cada
// movimiento UNA vez y el bucle genera sus archivos automaticamente.
// Para agregar un boton nuevo: agrega su nombre al array de abajo y crea
// sus archivos en js/botones/, js/controladores/ y js/animaciones/.

// Movimientos que tienen animacion (boton + controlador + animacion)
const movimientos = ['posicion_inicial', 'agachado', 'bloqueo_agachado'];

// Acciones del sistema que no tienen animacion (boton + controlador)
const acciones = ['girar'];

// Todos los nombres juntos, para cargar botones y controladores
const todos = movimientos.concat(acciones);

// 1. Botones
todos.forEach(function(n) {
    document.write('<script src="js/botones/' + n + '.js"><\/script>');
});

// 2. Controladores
todos.forEach(function(n) {
    document.write('<script src="js/controladores/' + n + '.js"><\/script>');
});

// 3. Esqueleto de animaciones + modulos (solo los que tienen animacion)
document.write('<script src="js/animaciones.js"><\/script>');
movimientos.forEach(function(n) {
    document.write('<script src="js/animaciones/' + n + '.js"><\/script>');
});

// 4. Motor del juego
document.write('<script src="js/estado.js"><\/script>');
document.write('<script src="js/motor.js"><\/script>');

// 5. Controlador principal
document.write('<script src="js/controlador.js"><\/script>');
