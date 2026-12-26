# Custom cars, loading screens and videos

[← Back to VHO](README.md)

Everything here is under **CUSTOM**. Pick your file, press **APPLY** with the game closed, done. VHO keeps its own copy, so you can move or delete yours afterwards.

![The Custom tab](images/app/custom.png)

## Smoked tails

Dark tail lights for the Altezza '99, S2000 '03, Evo VIII MR '04, Evo IX MR '06, WRX STI '04, '05 and '08, and the RX-8 R3 '11. They still light up. Check your brake, turn and reverse lights while parked.

## Dark interiors

Black cabins for the Starion '88, Chaser GT '91, Gloria '95, Soarer 2.5 GT-T '97, Impreza 22B '98 and LFA '10. Factory wood trim stays.

## Splash screen

The picture Windows shows while the game starts. PNG, JPG or BMP up to 24 MB.

| Picture | Best size |
| --- | --- |
| Launch image | 1920 × 1080 |
| Window image | 620 × 300 |

Other sizes work too. VHO crops them to fit.

## Loader icon

The little animation while the game loads. It comes with ViBunny Kisses. Uncheck it to get the game's own back.

To use your own, make a [Bink 2 video](#make-a-bink-2-video). Mine is 624 × 624, 2 seconds at 30 frames a second, and it loops. Up to 24 MB.

Want a different ViBunny? [Download three more](https://github.com/madvillainwill/VHO-ViBECHECK-HORiZON-OVERHAUL/releases/download/v5.2-beta/VHO-loader-icons.zip).

## Loading pictures

Up to three pictures that take turns while the game loads, 12 seconds each. PNG, JPG or BMP up to 24 MB. 3840 × 2160 looks best. No pictures means plain black with the loader icon.

## Menu video

Plays behind the start menu. It needs to be a [Bink 2 video](#make-a-bink-2-video), 16:9. It loops, so make the last frame match the first.

## Loading video

Plays instead of the loading pictures. Same file type as the menu video. Keep it light: a huge file has to load too.

## Make a Bink 2 video

The game only plays Bink 2 files (`.bk2`).

1. Get RAD Video Tools from [radgametools.com](https://www.radgametools.com/bnkdown.htm). It's free.
2. Open it, select your video and choose **Bink it!**
3. For a loader icon with a see-through background, include the alpha plane.
4. Press **Bink**. You get a `.bk2` file next to your video.
5. In VHO, choose **Browse...** and pick it.

If VHO says the file isn't a finished Bink 2 video, it was still being written or it's the older `.bik` type.
