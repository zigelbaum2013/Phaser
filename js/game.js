/**
 * Phaser 3 Game - minimal setup
 */

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#2d2d2d',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

function preload() {
    // Load your assets here
    // this.load.image('key', 'path/to/image.png');
    // this.load.spritesheet('key', 'path/to/sprite.png', { frameWidth: 32, frameHeight: 32 });
}

function create() {
    this.add.text(400, 300, "Phaser 3 is ready!\nStart building your game.", {
        fontSize: '24px',
        color: '#ffffff',
        align: 'center'
    }).setOrigin(0.5);

    this.cursors = this.input.keyboard.createCursorKeys();
}

function update(time, delta) {
    // Game loop - runs every frame
}
