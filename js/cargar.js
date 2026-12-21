// Loader de scripts. En vez de escribir las rutas a mano, se declara cada
// movimiento UNA vez y el bucle genera sus archivos automaticamente.
//
// REGLA DE ORO: el array movimientos es una lista ACUMULATIVA. Cada boton
// nuevo se AGREGA al final, nunca se reemplaza ni se borra un nombre
// anterior. Si un boton desaparece, es porque se borro su nombre de aqui.
//
// Para agregar un boton nuevo:
//   1. Agrega su nombre al final del array movimientos (o acciones).
//   2. Crea js/botones/NOMBRE.js
//   3. Crea js/controladores/NOMBRE.js
//   4. Si tiene animacion, crea js/animaciones/NOMBRE.js

// Movimientos que tienen animacion (boton + controlador + animacion)
const movimientos = [
    'posicion_inicial',
    'agachado',
    'bloqueo_agachado',
    'bloqueo_de_pie',
    'caminando',
    'caminando_atras',
    'corriendo',
    'derribado_al_suelo',
    'levantandose_del_suelo'
];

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

// 4. Motor del juego (modularizado en js/motor/)
// ORDEN IMPORTANTE: utilidades e interfaz primero (son dependencias),
// luego normalizador (necesita utilidades), luego animacion y estados (las usan),
// y precarga al final.
document.write('<script src="js/estado.js"><\/script>');
document.write('<script src="js/motor/utilidades.js"><\/script>');
document.write('<script src="js/motor/interfaz.js"><\/script>');
document.write('<script src="js/motor/normalizador.js"><\/script>');
document.write('<script src="js/motor/animacion.js"><\/script>');
document.write('<script src="js/motor/estados.js"><\/script>');
document.write('<script src="js/motor/precarga.js"><\/script>');

// 5. Controlador principal
document.write('<script src="js/controlador.js"><\/script>');
