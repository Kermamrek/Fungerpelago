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
Coming soon! We are looking to automate building the .apworld and creating releases using Github Actions, but for right now the Nightly will have very similar install instructions.

## Installing the Nightly (Unstable)
1. Click the green "Code" button at the top, then "Download .zip"
2. Extract `fear&hunger` into your Fear & Hunger install directory, choosing to overwrite any duplicate files.
3. Extract `fungerpelago.apworld` into your Archipelago directory, inside the `custom_worlds` folder.

## Running Fungerpelago
1. Configure the settings as you would with any other APWorld, using the options creator.
2. Put the resulting `.yaml` file in your Archipelago directory, under `/Players`. If somebody else is hosting the world, send the `.yaml` file to them and have them do that.
3. Generate the seed.
4. **Important**: Once the seed is generated, there will be a file created inside the seed's `.zip` archive called `fungerpelago_data.json`. **This file is required for Fungerpelago to run**. Extract that file from the seed's `.zip`, or have the host send it to you.
5. Place `fungerpelago_data.json` inside the root directory of your Fear & Hunger installation (For example, `steamapps/common/Fear & Hunger`). This file may change every time you generate, so make sure to also copy `fungerpelago_data.json` every time you start a new Archipelago seed!
6. Once you've copied over your personalized data file, it's as simple as starting a new game in Fear & Hunger and following the instructions there.

# Known issues
* Right now there are a few quality of life options inside the options creator that don't do anything. We are currently debating if we should include them or not, but they probably will be removed or changed in the future. The "Ending" option also doesn't do anything, and you can get any ending you want regardless of what you set that as.
* Coinflips are currently not implemented, so any item that is obtained from them will not be randomized through Archipelago.
* There is no item logic implemented in the sense of game progression, so it is possible to get impossible seeds. For example, there is nothing yet saying you require the Cube of the Depths to enter Ma'habre.
* Using https://archipelago.gg/uploads to host a game gives an error due to `fungerpelago_data.json` being in the host zip file. A current workaround if using the website is to re-zip everything *but* the data json file after the seed is created.

# Changes
Right now changes are hosted on [CHANGES.md](https://github.com/Kermamrek/Fungerpelago/blob/main/CHANGES.md), however this may change in the future.
