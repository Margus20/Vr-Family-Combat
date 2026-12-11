// Rutas base para no repetir el prefijo en cada línea
const R = 'img/marcos_tulio/';
const SM = R + 'salto_mortal/';

// Función auxiliar: devuelve el arreglo de fotogramas en orden inverso.
// Así el salto/voltereta hacia adelante reutiliza las MISMAS imágenes
// del salto/voltereta hacia atrás, sin duplicar rutas.
const invertir = arr => [...arr].reverse();

// Arreglos de fotogramas definidos una sola vez
const framesBackflip = [
    SM + 'backflip_01.png',
    SM + 'backflip_02.png',
    SM + 'backflip_03.png',
    SM + 'backflip_04.png',
    SM + 'backflip_05.png'
];

const framesFlip = [
    R + 'marcos_tulio_flip_01.png',
    R + 'marcos_tulio_flip_02.png',
    R + 'marcos_tulio_flip_03.png',
    R + 'marcos_tulio_flip_04.png',
    R + 'marcos_tulio_flip_05.png'
];

// Todos los sprites fueron generados mirando hacia la DERECHA, así que
// ninguna animación necesita volteo base. La lista queda vacía y el
// volteo lo decide únicamente la orientación (botón Girar) en el controlador.
const animacionesIzquierda = [];

const animaciones = {
    idle: {
        frames: [
            R + 'marcos_tulio_idle_01.png',
            R + 'marcos_tulio_idle_02.png',
            R + 'marcos_tulio_idle_03.png',
            R + 'marcos_tulio_idle_04.png'
        ],
        fps: 8,
        loop: true
    },
    walk: {
        frames: [
            R + 'marcos_tulio_walk_01.png',
            R + 'marcos_tulio_walk_02.png',
            R + 'marcos_tulio_walk_03.png',
            R + 'marcos_tulio_walk_04.png',
            R + 'marcos_tulio_walk_05.png',
            R + 'marcos_tulio_walk_06.png'
        ],
        fps: 10,
        loop: true
    },
    jump: {
        frames: [
            R + 'marcos_tulio_jump_01.png',
            R + 'marcos_tulio_jump_02.png',
            R + 'marcos_tulio_jump_03.png'
        ],
        fps: 8,
        loop: false,
        elevacion: 90
    },
    crouch: {
        frames: [
            R + 'marcos_tulio_crouch_01.png',
            R + 'marcos_tulio_crouch_02.png'
        ],
        fps: 8,
        loop: true
    },
    punch: {
        frames: [
            R + 'marcos_tulio_punch_01.png',
            R + 'marcos_tulio_punch_02.png',
            R + 'marcos_tulio_punch_03.png',
            R + 'marcos_tulio_punch_04.png',
            R + 'marcos_tulio_punch_05.png',
            R + 'marcos_tulio_punch_06.png'
        ],
        fps: 15,
        loop: false
    },
    punch_left: {
        frames: [R + 'marcos_tulio_punch_left_01.png'],
        fps: 15,
        loop: false
    },
    kick: {
        frames: [
            R + 'marcos_tulio_kick_01.png',
            R + 'marcos_tulio_kick_02.png',
            R + 'marcos_tulio_kick_03.png',
            R + 'marcos_tulio_kick_04.png',
            R + 'marcos_tulio_kick_05.png',
            R + 'marcos_tulio_kick_06.png'
        ],
        fps: 12,
        loop: false
    },
    kick_left: {
        frames: [
            R + 'marcos_tulio_kick_left_01.png',
            R + 'marcos_tulio_kick_left_02.png'
        ],
        fps: 12,
        loop: false
    },
    lowkick: {
        frames: [R + 'marcos_tulio_lowkick_01.png'],
        fps: 12,
        loop: false
    },
    sweep: {
        frames: [R + 'marcos_tulio_sweep_01.png'],
        fps: 10,
        loop: false
    },
    crouch_punch: {
        frames: [R + 'marcos_tulio_crouch_punch_01.png'],
        fps: 15,
        loop: false
    },
    flying_kick: {
        frames: [R + 'marcos_tulio_flying_kick_01.png'],
        fps: 6,
        loop: false,
        desplazamiento: 160,
        elevacion: 110
    },
    spinning_kick: {
        frames: [R + 'marcos_tulio_spinning_kick_01.png'],
        fps: 6,
        loop: false,
        desplazamiento: 140,
        elevacion: 100
    },
    jump_punch_left: {
        frames: [R + 'marcos_tulio_jump_punch_left_01.png'],
        fps: 6,
        loop: false,
        desplazamiento: 120,
        elevacion: 100
    },
    jump_punch_right: {
        frames: [R + 'marcos_tulio_jump_punch_right_01.png'],
        fps: 6,
        loop: false,
        desplazamiento: 120,
        elevacion: 100
    },
    uppercut: {
        frames: [R + 'marcos_tulio_uppercut_01.png'],
        fps: 15,
        loop: false
    },
    special: {
        frames: [
            R + 'marcos_tulio_special_01.png',
            R + 'marcos_tulio_special_02.png',
            R + 'marcos_tulio_special_03.png'
        ],
        fps: 10,
        loop: false
    },
    backflip: {
        frames: framesBackflip,
        fps: 6,
        loop: false,
        desplazamiento: -200,
        elevacion: 80
    },
    forwardflip: {
        frames: invertir(framesBackflip),
        fps: 6,
        loop: false,
        desplazamiento: 200,
        elevacion: 80
    },
    flip: {
        frames: framesFlip,
        fps: 6,
        loop: false,
        desplazamiento: 180,
        elevacion: 70
    },
    flip_atras: {
        frames: invertir(framesFlip),
        fps: 6,
        loop: false,
        desplazamiento: -180,
        elevacion: 70
    },
    low_defense: {
        frames: [R + 'marcos_tulio_low_defense_01.png'],
        fps: 8,
        loop: true
    },
    high_defense: {
        frames: [R + 'marcos_tulio_high_defense_01.png'],
        fps: 8,
        loop: true
    },
    hit: {
        frames: [
            R + 'marcos_tulio_hit_01.png',
            R + 'marcos_tulio_hit_02.png',
            R + 'marcos_tulio_hit_03.png',
            R + 'marcos_tulio_hit_04.png'
        ],
        fps: 10,
        loop: false
    },
    defeat: {
        frames: [
            R + 'marcos_tulio_defeat_01.png',
            R + 'marcos_tulio_defeat_02.png',
            R + 'marcos_tulio_defeat_03.png',
            R + 'marcos_tulio_defeat_04.png',
            R + 'marcos_tulio_defeat_05.png',
            R + 'marcos_tulio_defeat_06.png'
        ],
        fps: 8,
        loop: false
    },
    victory: {
        frames: [
            R + 'marcos_tulio_victory_01.png',
            R + 'marcos_tulio_victory_02.png',
            R + 'marcos_tulio_victory_03.png',
            R + 'marcos_tulio_victory_04.png'
        ],
        fps: 8,
        loop: false
    }
};
