/**
 * I need to find a way to make it faster each time you go up a level. I know I have the right idea, but I don't know how to get it perfect.
 */
input.onButtonPressed(Button.B, function () {
    if (true) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    }
    basic.showIcon(IconNames.Yes)
    music.play(music.stringPlayable("D E F G A B C5 - ", 500), music.PlaybackMode.UntilDone)
    Level2 = 1
    if (true) {
        Level2 = 1
        basic.pause(500)
        basic.showIcon(IconNames.Heart)
        basic.clearScreen()
        basic.pause(500)
        basic.showIcon(IconNames.SmallHeart)
        basic.clearScreen()
        basic.pause(500)
        basic.showIcon(IconNames.Cow)
        basic.clearScreen()
        basic.pause(500)
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
        basic.clearScreen()
        basic.pause(500)
        basic.showIcon(IconNames.Square)
        basic.clearScreen()
        basic.pause(500)
        basic.clearScreen()
        music.play(music.stringPlayable("E F G A B A B - ", 500), music.PlaybackMode.UntilDone)
        basic.showString("End Game!")
    }
})
let Level2 = 0
basic.showString("PLAY!")
basic.showLeds(`
    . # . # .
    . # . # .
    . # # # .
    . . . # .
    . . . # .
    `)
let Level = 1
basic.forever(function () {
    if (Level) {
        basic.pause(1000)
        basic.showIcon(IconNames.Heart)
        basic.clearScreen()
        basic.pause(1000)
        basic.showIcon(IconNames.SmallHeart)
        basic.clearScreen()
        basic.pause(1000)
        basic.showIcon(IconNames.Cow)
        basic.clearScreen()
        basic.pause(1000)
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
        basic.clearScreen()
        basic.pause(1000)
        basic.showIcon(IconNames.Square)
        basic.clearScreen()
        basic.pause(1000)
    }
})
