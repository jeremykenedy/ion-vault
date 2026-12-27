# Host integration contract

| Field | Value |
| --- | --- |
| Saver ID | `ion-vault` |
| Repository | `jeremykenedy/ion-vault` |
| Package | `com.jeremykenedy.ionvault` |
| Dream | `com.jeremykenedy.ionvault/.VaultDreamService` |
| Settings | `com.jeremykenedy.ionvault/.SettingsActivity` |
| APK | `ion-vault.apk` |
| Checksum | `ion-vault.apk.sha256` |
| Preview | `res/drawable-nodpi/screensaver_preview.jpg` |
| Schema | `content://com.jeremykenedy.ionvault.settings/schema` |
| Values | `content://com.jeremykenedy.ionvault.settings/settings` |

Use [the 1.1.0 release](https://github.com/jeremykenedy/ion-vault/releases/tag/v1.1.0) and verify the APK against its checksum. The signing certificate SHA256 is `bb5e1e5b3f7522e4a3d9d829ed96ad5d20cac5b4555c7b8ab6e5db32e593e2a4`.

Query the provider for accepted values, then write one key at a time. Settings apply when the next preview or dream begins.

```sh
adb -s YOUR_TV_IP:5555 shell content query --uri content://com.jeremykenedy.ionvault.settings/schema
adb -s YOUR_TV_IP:5555 shell content update --uri content://com.jeremykenedy.ionvault.settings/settings --bind key:s:palette --bind value:s:amber
```

The provider exposes only visual preferences. Fire TV UI discovers the installed DreamService independently of its download catalog. For a new catalog pin, check the exact release size and digest, regenerate the preview from the reviewed scene, and verify selection, preview and Back on TV. The Toolkit registry uses the same ID, component and APK name.

The preview activity is `com.jeremykenedy.ionvault/.PreviewActivity`. API 23 is the minimum. The Apache-2.0 release APK has 123876 bytes. Its SHA-256 digest is `e07cc82e8366f2ca99c543e6cb9bf24d49e39693e5cbf7d3d5e546d4add87365`.
