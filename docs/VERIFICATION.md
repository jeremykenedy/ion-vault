# Device verification

## Version 1.1.0

The signed app opened its settings and preview on Google TV API 34 at 1920 by 1080. The two native captures show the scene advancing. The provider exposes 16 choices plus randomization. The host suite covers declared choices, defaults, invalid values, randomization and loading the four original settings without requiring the added controls.

[Current preview and settings](CONFIGURATION.md#current-preview) show this build. Native checks also exercised round geometry with copper and matte surfaces and square geometry with mirror reflections. Physical Fire TV performance and sustained frame rates remain unmeasured.

## Historical version 1.0.0

| Device | Result |
| --- | --- |
| Physical Fire TV AFTALMO, API 28 | Preview rendered and exited. The original screensaver and timers remained in place. |
| Google TV API 34 emulator | Select opened Preview. Back returned to settings. Automatic idle started the dream and Select ended it. |

The physical display capture is 1920x1080. The app limits the long edge of its render surface to 1280 pixels. Short SurfaceFlinger samples during development measured about 27 frames per second. These samples do not establish sustained performance, thermal behavior or 4K output.

The [thumbnail source](../art/screenshots/preview-source-firetv.png) is an unedited Fire TV capture before packaging. The [gallery](CONFIGURATION.md) shows the signed release. Android-free settings logic and installer tests passed their full line and branch coverage gates.

Physical Fire OS automatic idle, reboot persistence and other models remain unverified. Volunteers with other devices can report the model, OS and observed behavior on [GitHub](https://github.com/jeremykenedy/ion-vault/issues).
