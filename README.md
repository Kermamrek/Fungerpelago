# Fungerpelago
Archipelago mod for Fear & Hunger

# Setup

## Prerequisites

### Updating nw.js
You will likely need to update your `nw.js` file inside your Fear & Hunger directory. Make sure you do this before installing Fungerpelago:
https://itch.io/blog/484532/how-to-update-nwjs-in-rpg-maker-mv-for-rpg-devs

OR

https://forums.rpgmakerweb.com/threads/how-to-update-nw-js-to-dramatically-improve-game-performance.131620/

Both guides are roughly the same, pick whatever you prefer.

### Enabling console (optional)
If you wish to enable the console to diagnose bugs, you can do so by editing `rpg_managers.js`:

https://forums.rpgmakerweb.com/threads/open-console-after-deployment.99531/#post-895451

## Installing the Stable Release
Coming soon!

## Installing the Nightly (Unstable)
1. Click the green "Code" button at the top, then "Download .zip"
2. Extract `fear&hunger` into your Fear & Hunger install directory, choosing to overwrite any duplicate files.
3. Extract `fungerpelago.apworld` into your Archipelago directory, inside the `custom_worlds` folder.

## Running Fungerpelago
Configure the settings as you would with any other APWorld, and then send the resulting `.yaml` options file to the host of your world (or have them configure things for you). There is one key difference however: After generating the `.yaml`, Archipelago will also create a file called `fungerpelago_data.json` in its root directory. This is **required** to play Fungerpelago, so copy it over to the root directory of Fear & Hunger (For example, `steamapps/common/Fear & Hunger`). This file may change every time you generate a new `.yaml` file, so make sure to also copy `fungerpelago_data.json` every time you change your APWorld settings!

Once you've copied over your personalized data file, it's as simple as starting a new game in Fear & Hunger and following the instructions there.

# Changes
Right now changes are hosted on [CHANGES.md](https://github.com/Kermamrek/Fungerpelago/blob/main/CHANGES.md), however this may change in the future.
