def on_pin_pressed_p0():
    dino.move(1)
input.on_pin_pressed(TouchPin.P0, on_pin_pressed_p0)

def on_button_pressed_a():
    dino.move(1)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    dino.move(-1)
input.on_button_pressed(Button.B, on_button_pressed_b)

def on_pin_pressed_p1():
    dino.move(-1)
input.on_pin_pressed(TouchPin.P1, on_pin_pressed_p1)

dino: game.LedSprite = None
dino = game.create_sprite(0, 2)
dino.turn(Direction.LEFT, 90)
Enemy = game.create_sprite(3, randint(1, 3))
_0 = game.create_sprite(4, 0)
_1 = game.create_sprite(3, 0)
_2 = game.create_sprite(2, 0)
_3 = game.create_sprite(1, 0)
_4 = game.create_sprite(0, 0)
_5 = game.create_sprite(4, 4)
_6 = game.create_sprite(3, 4)
_7 = game.create_sprite(2, 4)
_8 = game.create_sprite(1, 4)
_9 = game.create_sprite(0, 4)

def on_forever():
    if dino.is_touching(Enemy):
        if True:
            game.game_over()
    else:
        if Enemy.is_touching_edge():
            if True:
                Enemy.set(LedSpriteProperty.X, 3)
                Enemy.set(LedSpriteProperty.Y, randint(1, 3))
                game.add_score(1)
basic.forever(on_forever)

def on_forever2():
    if dino.is_touching(_0):
        if True:
            game.game_over()
    if dino.is_touching(_1):
        if True:
            game.game_over()
    if dino.is_touching(_2):
        if True:
            game.game_over()
    if dino.is_touching(_3):
        if True:
            game.game_over()
    if dino.is_touching(_4):
        if True:
            game.game_over()
    if dino.is_touching(_5):
        if True:
            game.game_over()
    if dino.is_touching(_6):
        if True:
            game.game_over()
    if dino.is_touching(_7):
        if True:
            game.game_over()
    if dino.is_touching(_8):
        if True:
            game.game_over()
    if dino.is_touching(_9):
        if True:
            game.game_over()
basic.forever(on_forever2)

def on_every_interval():
    Enemy.move(-1)
loops.every_interval(300, on_every_interval)
