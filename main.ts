controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
	
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . 4 f . . . . . . . 
        . . . . . . 4 4 4 4 . . . . . . 
        . . . . . . f 4 4 f . . . . . . 
        . . . . . . 4 4 4 4 . . . . . . 
        . . . . . . 4 4 f 4 . . . . . . 
        . . . . . . f 4 4 4 . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, mySprite, 0, 0)
    if (true) {
    	
    } else if (false) {
    	
    } else if (false) {
    	
    } else {
    	
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
	
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
	
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
	
})
let projectile: Sprite = null
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`level1`)
mySprite = sprites.create(img`
    . . . f f f f f f f f f . . . . 
    . . . f f f f f f f f f . . . . 
    . . . f 4 4 4 4 4 4 4 f . . . . 
    . . . . 4 f 4 4 4 f 4 . . . . . 
    . . . . 4 4 f f f 4 4 . . . . . 
    . . 8 8 8 8 9 4 9 8 8 8 8 . . . 
    . . 8 8 8 8 8 9 8 8 8 8 8 . . . 
    . 8 8 8 8 8 8 9 8 8 8 8 8 8 . . 
    . 8 8 . 8 8 8 9 8 8 8 . 8 8 . . 
    . 8 8 . 8 8 8 9 8 8 8 . 8 8 . . 
    . 8 8 . 8 8 8 9 8 8 8 . 8 8 . . 
    . 4 4 . f f f f f f f . 4 4 . . 
    . 4 4 . f f f f f f f . 4 4 . . 
    . . . . f f f . f f f . . . . . 
    . . . . f f f . f f f . . . . . 
    . . . . f f f . f f f . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
let shootDirection = 1
