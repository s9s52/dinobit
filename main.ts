input.onPinPressed(TouchPin.P0, function () {
    dino.move(1)
})
input.onButtonPressed(Button.A, function () {
    dino.move(1)
})
input.onButtonPressed(Button.B, function () {
    dino.move(-1)
})
input.onPinPressed(TouchPin.P1, function () {
    dino.move(-1)
})
let dino: game.LedSprite = null
dino = game.createSprite(0, 2)
dino.turn(Direction.Left, 90)
let Enemy = game.createSprite(3, randint(1, 3))
let _0 = game.createSprite(4, 0)
let _1 = game.createSprite(3, 0)
let _2 = game.createSprite(2, 0)
let _3 = game.createSprite(1, 0)
let _4 = game.createSprite(0, 0)
let _5 = game.createSprite(4, 4)
let _6 = game.createSprite(3, 4)
let _7 = game.createSprite(2, 4)
let _8 = game.createSprite(1, 4)
let _9 = game.createSprite(0, 4)
basic.forever(function () {
    if (dino.isTouching(Enemy)) {
        if (true) {
            game.gameOver()
        }
    } else if (Enemy.isTouchingEdge()) {
        if (true) {
            Enemy.set(LedSpriteProperty.X, 3)
            Enemy.set(LedSpriteProperty.Y, randint(1, 3))
            game.addScore(1)
        }
    }
})
basic.forever(function () {
    if (dino.isTouching(_0)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_1)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_2)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_3)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_4)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_5)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_6)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_7)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_8)) {
        if (true) {
            game.gameOver()
        }
    }
    if (dino.isTouching(_9)) {
        if (true) {
            game.gameOver()
        }
    }
})
loops.everyInterval(300, function () {
    Enemy.move(-1)
})
