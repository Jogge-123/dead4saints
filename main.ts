namespace SpriteKind {
    export const Reload = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Reload, function (sprite, otherSprite) {
    if (ammoLeft < 10) {
        ammoLeft = 10
        info.setScore(10)
        mySprite.say("Got ammo!", 800)
    }
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . 4 f f f f f 4 . . . . . 
        . . 8 8 8 8 8 8 8 8 8 8 8 . . . 
        . . 8 8 8 8 8 8 8 8 8 8 8 . . . 
        . . 8 8 8 8 8 8 8 8 8 8 8 . . . 
        . . . 8 8 8 8 8 8 8 8 8 . . . . 
        . . . . 8 8 8 8 8 8 8 . . . . . 
        . . . . 8 8 8 8 8 8 8 . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . 4 f f f f f 4 . . . . . 
        . . 8 8 8 8 8 8 8 8 8 8 8 . . . 
        . . 8 8 8 8 8 8 8 8 8 8 8 . . . 
        . . 8 8 8 8 8 8 8 8 8 8 8 . . . 
        . . . 8 8 8 8 8 8 8 8 8 . . . . 
        . . . . 8 8 8 8 8 8 8 . . . . . 
        . . . . 8 8 8 8 8 8 8 . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . . . . . f f f . . . . . 
        `],
    200,
    true
    )
    characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.FacingUp))
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (ammoLeft > 0) {
        projectile = sprites.createProjectileFromSprite(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . f a a f . . . . . . 
            . . . . . . a a a a . . . . . . 
            . . . . . . a a f a . . . . . . 
            . . . . . . f a a a . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, mySprite, 80, 0)
        ammoLeft += -1
        info.changeScoreBy(-1)
        if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.FacingUp))) {
            projectile.setVelocity(0, -100)
        } else if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.FacingRight))) {
            projectile.setVelocity(100, 0)
        } else if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.FacingLeft))) {
            projectile.setVelocity(-100, 0)
        } else if (characterAnimations.matchesRule(mySprite, characterAnimations.rule(Predicate.FacingDown))) {
            projectile.setVelocity(0, 100)
        }
    }
    pause(500)
})
function radiusAttack () {
    for (let value of sprites.allOfKind(SpriteKind.Enemy)) {
        if (spriteutils.distanceBetween(mySprite, value) < radius) {
            value.follow(mySprite, 40)
        } else {
            value.follow(mySprite, 0)
        }
    }
}
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`myAnim`,
    200,
    true
    )
    characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.FacingLeft))
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f 4 4 4 4 4 f . . . . . 
        . . . . 4 f 4 4 4 f 4 . . . . . 
        . . . . 4 4 f f f 4 4 . . . . . 
        . . 8 8 8 8 9 4 9 8 8 8 8 . . . 
        . . 8 8 8 8 8 9 8 8 8 8 8 . . . 
        . . 8 8 8 4 4 a f a a a f . . . 
        . . . 8 8 4 a a a a f 4 4 . . . 
        . . . . 8 8 f a 8 8 8 4 4 . . . 
        . . . . 8 8 8 9 8 8 8 . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f 4 4 4 4 4 f . . . . . 
        . . . . 4 f 4 4 4 f 4 . . . . . 
        . . . . 4 4 f f f 4 4 . . . . . 
        . . 8 8 8 8 9 4 9 8 8 8 8 . . . 
        . . 8 8 8 8 8 9 8 8 8 8 8 . . . 
        . . 8 8 8 4 4 a f a a a f . . . 
        . . . 8 8 4 a a a a f 4 4 . . . 
        . . . . 8 8 f a 8 8 8 4 4 . . . 
        . . . . 8 8 8 9 8 8 8 . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . . . . . f f f . . . . . 
        `],
    200,
    true
    )
    characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.FacingRight))
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    pause(500)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f 4 4 4 4 4 f . . . . . 
        . . . . 4 f 4 4 4 f 4 . . . . . 
        . . . . 4 4 f f f 4 4 . . . . . 
        . . 8 8 8 8 9 4 9 8 8 8 8 . . . 
        . . 8 8 8 8 8 a 8 8 8 8 8 . . . 
        . . 8 8 8 4 a f a 4 8 8 8 . . . 
        . . . 8 8 4 4 a 4 4 8 8 . . . . 
        . . . . 8 8 8 a 8 8 8 . . . . . 
        . . . . 8 8 8 9 8 8 8 . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f 4 4 4 4 4 f . . . . . 
        . . . . 4 f 4 4 4 f 4 . . . . . 
        . . . . 4 4 f f f 4 4 . . . . . 
        . . 8 8 8 8 9 4 9 8 8 8 8 . . . 
        . . 8 8 8 8 8 a 8 8 8 8 8 . . . 
        . . 8 8 8 4 a f a 4 8 8 8 . . . 
        . . . 8 8 4 4 a 4 4 8 8 . . . . 
        . . . . 8 8 8 a 8 8 8 . . . . . 
        . . . . 8 8 8 9 8 8 8 . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f f f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . f f f . f f f . . . . . 
        . . . . . . . . f f f . . . . . 
        `],
    200,
    true
    )
    characterAnimations.setCharacterState(mySprite, characterAnimations.rule(Predicate.FacingDown))
})
info.onLifeZero(function () {
    game.gameOver(false)
})
function spawnEnemy_1 () {
    for (let value of tiles.getTilesByType(assets.tile`myTile`)) {
        myEnemy_1 = sprites.create(img`
            . . . f f f f f f f f f . . . . 
            . . . f f f f f f f f f . . . . 
            . . . f 7 7 7 7 7 7 7 f . . . . 
            . . . . 7 f 7 7 7 f 7 . . . . . 
            . . . . 7 7 f f f 7 7 . . . . . 
            . . 8 7 8 8 9 7 9 8 8 8 7 . . . 
            . . 8 8 8 7 8 9 8 8 8 8 8 . . . 
            . 8 8 8 8 8 8 9 8 8 7 8 8 8 . . 
            . 8 8 . 8 8 8 9 8 8 7 . 8 8 . . 
            . 8 8 . 7 7 8 9 8 7 7 . 8 8 . . 
            . 7 7 . 7 8 8 9 8 8 8 . 7 7 . . 
            . 7 7 . f f f f f f f . 7 7 . . 
            . . . . f f f f f f f . . . . . 
            . . . . f 7 f . f 7 f . . . . . 
            . . . . 7 f f . f f f . . . . . 
            . . . . f f f . f f f . . . . . 
            `, SpriteKind.Enemy)
        tiles.placeOnTile(myEnemy_1, value)
        tiles.setTileAt(value, sprites.castle.tilePath5)
    }
}
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite)
})
let moving = false
let myEnemy_1: Sprite = null
let projectile: Sprite = null
let ammoLeft = 0
let radius = 0
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`level1`)
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . f f f f f f f . . . . . 
    . . . . f 4 4 4 4 4 f . . . . . 
    . . . . 4 f 4 4 4 f 4 . . . . . 
    . . . . 4 4 f f f 4 4 . . . . . 
    . . 8 8 8 8 9 4 9 8 8 8 8 . . . 
    . . 8 8 8 8 8 a 8 8 8 8 8 . . . 
    . . 8 8 8 4 a f a 4 8 8 8 . . . 
    . . . 8 8 4 4 a 4 4 8 8 . . . . 
    . . . . 8 8 8 a 8 8 8 . . . . . 
    . . . . 8 8 8 9 8 8 8 . . . . . 
    . . . . f f f f f f f . . . . . 
    . . . . f f f f f f f . . . . . 
    . . . . f f f . f f f . . . . . 
    . . . . f f f . f f f . . . . . 
    . . . . f f f . f f f . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
let GoujonChest = sprites.create(img`
    . f f f f f f f f f f f f f f . 
    f 4 4 4 4 4 4 4 4 4 4 4 4 4 4 f 
    f 4 4 4 4 a f a a a a 4 4 4 4 f 
    f 4 4 4 4 a a a a f a 4 4 4 4 f 
    f 4 4 4 4 f a a a a f 4 4 4 4 f 
    f 4 4 4 4 4 4 4 4 4 4 4 4 4 4 f 
    f f f f f f f f f f f f f f f f 
    f 4 4 4 4 4 f d d f 4 4 4 4 4 f 
    f 4 4 4 4 4 f d d f 4 4 4 4 4 f 
    f 4 4 4 4 4 f f f f 4 4 4 4 4 f 
    f 4 4 4 4 4 4 4 4 4 4 4 4 4 4 f 
    f 4 4 4 4 4 4 4 4 4 4 4 4 4 4 f 
    f 4 4 4 4 4 4 4 4 4 4 4 4 4 4 f 
    f 4 4 4 4 4 4 4 4 4 4 4 4 4 4 f 
    f f f f f f f f f f f f f f f f 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Reload)
GoujonChest.setPosition(20, 16)
radius = 200
spawnEnemy_1()
info.setLife(3)
info.setScore(10)
ammoLeft = 10
game.onUpdate(function () {
    radiusAttack()
    moving = controller.left.isPressed() || (controller.up.isPressed() || (controller.right.isPressed() || controller.down.isPressed()))
    if (!(moving)) {
        animation.stopAnimation(animation.AnimationTypes.All, mySprite)
    }
})
