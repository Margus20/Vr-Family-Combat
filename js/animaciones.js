// Ruta base de las imágenes del personaje
const R = 'img/marcos_tulio/';
const SM = R + 'salto_mortal/';

// Función auxiliar: devuelve el arreglo de fotogramas en orden inverso.
// Así el salto hacia adelante reutiliza las MISMAS imágenes del salto
// hacia atrás, sin duplicar rutas.
const invertir = arr => [...arr].reverse();

// Arreglos de fotogramas CONFIRMADOS (nombres internos verificados en GitHub)
const framesPosicionInicial = [
    R + 'posicion_inicial/idle_01.png',
    R + 'posicion_inicial/idle_02.png',
    R + 'posicion_inicial/idle_03.png'
];

const framesSaltoMortal = [
    SM + 'backflip_01.png',
    SM + 'backflip_02.png',
    SM + 'backflip_03.png',
    SM + 'backflip_04.png',
    SM + 'backflip_05.png'
];

// Agachado es una POSE de un solo fotograma, no una secuencia.
const framesAgachado = [
    R + 'agachado/crouch_02.png'
];

// Todos los sprites se generaron mirando hacia la DERECHA, así que
// ninguna animación necesita volteo base. El volteo lo decide
// únicamente la orientación (botón Girar) en el controlador.
const animacionesIzquierda = [];

const animaciones = {

    // Reposo: se ejecuta en bucle mientras no se pulse ningún botón.
    // fps 5 hace que el ciclo de 3 imágenes dure 0.6s, respiración rápida y natural.
    posicion_inicial: {
        frames: framesPosicionInicial,
        fps: 5,
        loop: true
    },

    // Agachado: pose fija de un solo fotograma. El controlador la sostiene
    // mientras el botón esté presionado y al soltar regresa a reposo.
    agachado: {
        frames: framesAgachado,
        fps: 4,
        loop: false
    },

    // Salto mortal hacia atrás: secuencia 01 -> 05, se desplaza hacia atrás.
    salto_mortal: {
        frames: framesSaltoMortal,
        fps: 4,
        loop: false,
        desplazamiento: -200,
        elevacion: 80
    },

    // Salto mortal hacia adelante: secuencia invertida 05 -> 01, se desplaza hacia adelante.
    salto_mortal_adelante: {
        frames: invertir(framesSaltoMortal),
        fps: 4,
        loop: false,
        desplazamiento: 200,
        elevacion: 80
    }

    // >>> PLANTILLA PARA LOS DEMÁS BOTONES <<<
    // Copia este bloque, pégalo aquí y rellena los nombres reales
    // de los archivos internos de la carpeta correspondiente:
    //
    // ,
    // nombre_carpeta: {
    //     frames: [
    //         R + 'nombre_carpeta/archivo_01.png',
    //         R + 'nombre_carpeta/archivo_02.png'
    //     ],
    //     fps: 8,
    //     loop: false,
    //     desplazamiento: 0,
    //     elevacion: 0
    // }
    //
    // Carpetas pendientes por confirmar (una por vez):
    // caminando, corriendo, salto, voltereta_apoyado_en_manos,
    // golpe_de_pie_derecho, golpe_de_pie_izquierdo, golpe_izquierdo_agachado,
    // uppercut, patada_de_pie_derecha, patada_de_pie_izquierda,
    // patada_baja_izquierda, patada_derecha_agachado, patada_voladora_derecha,
    // patada_voladora_izquierda, golpe_derecho_enel_aire, golpe_izquierdo_enel_aire,
    // bloqueo_de_pie, bloqueo_agachado, golpe_recibido, derribado_al_suelo,
    // levantandose_del_suelo, ganador, poder

};
