// Lista de animaciones que miran hacia la IZQUIERDA y necesitan voltearse
const animacionesIzquierda = ['idle', 'walk', 'crouch', 'victory'];

const animaciones = {
    idle: {
        frames: [
            'img/marcos_tulio/marcos_tulio_idle_01.png',
            'img/marcos_tulio/marcos_tulio_idle_02.png',
            'img/marcos_tulio/marcos_tulio_idle_03.png',
            'img/marcos_tulio/marcos_tulio_idle_04.png'
        ],
        fps: 6,
        loop: true
    },
    walk: {
        frames: [
            'img/marcos_tulio/marcos_tulio_walk_01.png',
            'img/marcos_tulio/marcos_tulio_walk_02.png',
            'img/marcos_tulio/marcos_tulio_walk_03.png',
            'img/marcos_tulio/marcos_tulio_walk_04.png',
            'img/marcos_tulio/marcos_tulio_walk_05.png',
            'img/marcos_tulio/marcos_tulio_walk_06.png'
        ],
        fps: 10,
        loop: true
    },
    jump: {
        frames: [
            'img/marcos_tulio/marcos_tulio_jump_01.png',
            'img/marcos_tulio/marcos_tulio_jump_02.png',
            'img/marcos_tulio/marcos_tulio_jump_03.png'
        ],
        fps: 12,
        loop: false
    },
    crouch: {
        frames: [
            'img/marcos_tulio/marcos_tulio_crouch_01.png',
            'img/marcos_tulio/marcos_tulio_crouch_02.png'
        ],
        fps: 8,
        loop: true
    },
    punch: {
        frames: [
            'img/marcos_tulio/marcos_tulio_punch_01.png',
            'img/marcos_tulio/marcos_tulio_punch_02.png',
            'img/marcos_tulio/marcos_tulio_punch_03.png',
            'img/marcos_tulio/marcos_tulio_punch_04.png',
            'img/marcos_tulio/marcos_tulio_punch_05.png',
            'img/marcos_tulio/marcos_tulio_punch_06.png'
        ],
        fps: 15,
        loop: false
    },
    punch_left: {
        frames: ['img/marcos_tulio/marcos_tulio_punch_left_01.png'],
        fps: 15,
        loop: false
    },
    kick: {
        frames: [
            'img/marcos_tulio/marcos_tulio_kick_01.png',
            'img/marcos_tulio/marcos_tulio_kick_02.png',
            'img/marcos_tulio/marcos_tulio_kick_03.png',
            'img/marcos_tulio/marcos_tulio_kick_04.png',
            'img/marcos_tulio/marcos_tulio_kick_05.png',
            'img/marcos_tulio/marcos_tulio_kick_06.png'
        ],
        fps: 12,
        loop: false
    },
    kick_left: {
        frames: [
            'img/marcos_tulio/marcos_tulio_kick_left_01.png',
            'img/marcos_tulio/marcos_tulio_kick_left_02.png'
        ],
        fps: 12,
        loop: false
    },
    lowkick: {
        frames: ['img/marcos_tulio/marcos_tulio_lowkick_01.png'],
        fps: 12,
        loop: false
    },
    sweep: {
        frames: ['img/marcos_tulio/marcos_tulio_sweep_01.png'],
        fps: 10,
        loop: false
    },
    crouch_punch: {
        frames: ['img/marcos_tulio/marcos_tulio_crouch_punch_01.png'],
        fps: 15,
        loop: false
    },
    flying_kick: {
        frames: ['img/marcos_tulio/marcos_tulio_flying_kick_01.png'],
        fps: 12,
        loop: false
    },
    spinning_kick: {
        frames: ['img/marcos_tulio/marcos_tulio_spinning_kick_01.png'],
        fps: 12,
        loop: false
    },
    jump_punch_left: {
        frames: ['img/marcos_tulio/marcos_tulio_jump_punch_left_01.png'],
        fps: 15,
        loop: false
    },
    jump_punch_right: {
        frames: ['img/marcos_tulio/marcos_tulio_jump_punch_right_01.png'],
        fps: 15,
        loop: false
    },
    uppercut: {
        frames: ['img/marcos_tulio/marcos_tulio_uppercut_01.png'],
        fps: 15,
        loop: false
    },
    special: {
        frames: [
            'img/marcos_tulio/marcos_tulio_special_01.png',
            'img/marcos_tulio/marcos_tulio_special_02.png',
            'img/marcos_tulio/marcos_tulio_special_03.png'
        ],
        fps: 10,
        loop: false
    },
    backflip: {
        frames: [
            'img/marcos_tulio/marcos_tulio_backflip_01.png',
            'img/marcos_tulio/marcos_tulio_backflip_02.png',
            'img/marcos_tulio/marcos_tulio_backflip_03.png',
            'img/marcos_tulio/marcos_tulio_backflip_04.png',
            'img/marcos_tulio/marcos_tulio_backflip_05.png'
        ],
        fps: 15,
        loop: false
    },
    flip: {
        frames: [
            'img/marcos_tulio/marcos_tulio_flip_01.png',
            'img/marcos_tulio/marcos_tulio_flip_02.png',
            'img/marcos_tulio/marcos_tulio_flip_03.png',
            'img/marcos_tulio/marcos_tulio_flip_04.png',
            'img/marcos_tulio/marcos_tulio_flip_05.png'
        ],
        fps: 15,
        loop: false
    },
    low_defense: {
        frames: ['img/marcos_tulio/marcos_tulio_low_defense_01.png'],
        fps: 8,
        loop: true
    },
    high_defense: {
        frames: ['img/marcos_tulio/marcos_tulio_high_defense_01.png'],
        fps: 8,
        loop: true
    },
    hit: {
        frames: [
            'img/marcos_tulio/marcos_tulio_hit_01.png',
            'img/marcos_tulio/marcos_tulio_hit_02.png',
            'img/marcos_tulio/marcos_tulio_hit_03.png',
            'img/marcos_tulio/marcos_tulio_hit_04.png'
        ],
        fps: 10,
        loop: false
    },
    defeat: {
        frames: [
            'img/marcos_tulio/marcos_tulio_defeat_01.png',
            'img/marcos_tulio/marcos_tulio_defeat_02.png',
            'img/marcos_tulio/marcos_tulio_defeat_03.png',
            'img/marcos_tulio/marcos_tulio_defeat_04.png',
            'img/marcos_tulio/marcos_tulio_defeat_05.png',
            'img/marcos_tulio/marcos_tulio_defeat_06.png'
        ],
        fps: 8,
        loop: false
    },
    victory: {
        frames: [
            'img/marcos_tulio/marcos_tulio_victory_01.png',
            'img/marcos_tulio/marcos_tulio_victory_02.png',
            'img/marcos_tulio/marcos_tulio_victory_03.png',
            'img/marcos_tulio/marcos_tulio_victory_04.png'
        ],
        fps: 8,
        loop: false
    }
};
