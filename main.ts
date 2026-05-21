let _var = 0
input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.showLeds(`
        # # . # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.showLeds(`
        . . . . .
        # . . . #
        # # . # #
        # # # # #
        # # # # #
        `)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        # . . . #
        # # . # #
        `)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        # # # # .
        # . . . #
        # # # # #
        # . . # .
        # . . . #
        `)
    basic.showLeds(`
        # # # # .
        # . . . #
        # # # # .
        # . . . .
        # . . . .
        `)
    basic.showLeds(`
        . # # # #
        # . . . .
        . # # # .
        . . . . #
        # # # # .
        `)
    basic.pause(200)
    _var = randint(1, 3)
    if (_var == 1) {
        basic.showLeds(`
            . # . # .
            . . # . .
            . # . # .
            . # . # .
            . . . . .
            `)
    } else if (_var == 2) {
        basic.showLeds(`
            . . . . .
            . # # # .
            . # # # .
            . # # # .
            . . . . .
            `)
    } else {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    }
    basic.pause(5000)
})
basic.forever(function () {
	
})
