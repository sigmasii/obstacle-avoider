let distance = 0
basic.forever(function () {
    distance = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P2,
    PingUnit.Centimeters
    )
    basic.showNumber(distance)
})
basic.forever(function () {
    if (distance < 15 && distance > 10) {
        music.play(music.stringPlayable("C C C C C C C C ", 120), music.PlaybackMode.UntilDone)
        music.setVolume(80)
    } else if (distance < 10 && distance > 5) {
        music.play(music.stringPlayable("F F F F F F F F ", 299), music.PlaybackMode.UntilDone)
        music.setVolume(120)
    } else if (distance < 5 && distance > 0) {
        music.play(music.stringPlayable("C5 C5 C5 C5 C5 C5 C5 C5 ", 401), music.PlaybackMode.UntilDone)
        music.setVolume(160)
    } else {
        music.stopAllSounds()
    }
})
