controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    metal,
    assets.animation`hide`,
    500,
    false
    )
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runMovementAnimation(
    sonic,
    animation.animationPresets(animation.easeRight),
    500,
    false
    )
    animation.runImageAnimation(
    sonic,
    assets.animation`spindash peelout`,
    500,
    false
    )
})
controller.anyButton.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.player2.moveSprite(metal)
    controller.moveSprite(sonic)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runMovementAnimation(
    sonic,
    animation.animationPresets(animation.easeLeft),
    500,
    false
    )
    animation.runImageAnimation(
    sonic,
    assets.animation`peelout also spindash`,
    500,
    false
    )
})
controller.player2.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    animation.runMovementAnimation(
    metal,
    animation.animationPresets(animation.easeLeft),
    100,
    false
    )
    animation.runImageAnimation(
    metal,
    assets.animation`boost 1`,
    100,
    false
    )
})
let sonic: Sprite = null
let metal: Sprite = null
metal = sprites.create(assets.image`metal`, SpriteKind.Player)
sonic = sprites.create(assets.image`sonic`, SpriteKind.Player)
characterAnimations.runFrames(
sonic,
assets.animation`stand`,
500,
characterAnimations.rule(Predicate.NotMoving)
)
characterAnimations.runFrames(
sonic,
assets.animation`run left`,
500,
characterAnimations.rule(Predicate.MovingLeft)
)
characterAnimations.runFrames(
sonic,
assets.animation`run right`,
500,
characterAnimations.rule(Predicate.MovingRight)
)
tiles.setCurrentTilemap(tilemap`level1`)
characterAnimations.runFrames(
metal,
assets.animation`stand 2`,
500,
characterAnimations.rule(Predicate.NotMoving)
)
characterAnimations.runFrames(
metal,
assets.animation`run 3`,
500,
characterAnimations.rule(Predicate.MovingLeft)
)
characterAnimations.runFrames(
metal,
assets.animation`run 4`,
500,
characterAnimations.rule(Predicate.MovingRight)
)
characterAnimations.runFrames(
sonic,
assets.animation`run down`,
500,
characterAnimations.rule(Predicate.MovingDown)
)
characterAnimations.runFrames(
sonic,
assets.animation`run up`,
500,
characterAnimations.rule(Predicate.MovingUp)
)
