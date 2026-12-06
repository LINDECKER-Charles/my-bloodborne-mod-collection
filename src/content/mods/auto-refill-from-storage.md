---
name: Auto-refill from Storage
order: 1
tagline: No more trips to the storage between two bosses.
summary: >-
  Fire Paper, Beast Blood Pellets, Throwing Knives… your chosen consumables refill from storage
  exactly like Blood Vials and Quicksilver Bullets: at lamps, on death, on travel to the Hunter's
  Dream.
description: >-
  Bloodborne mod for bbport and shadPS4: your consumables refill from storage like Blood Vials, at
  lamps, on death and in the Hunter's Dream.
banner: ../../assets/mods/auto-refill-from-storage/banner.webp
bannerAlt: >-
  Auto-refill from Storage — your consumables restock from storage, just like Blood Vials and
  Quicksilver Bullets
cover: ../../assets/mods/auto-refill-from-storage/cover.webp
coverAlt: >-
  Auto-refill from Storage: consumables travel from the storage to the inventory, in the Hunter's
  Dream workshop
icon: ../../assets/mods/auto-refill-from-storage/icon.png
iconAlt: The storage icon of the game's menu
nexus: https://www.nexusmods.com/bloodborne/mods/856
github: https://github.com/LINDECKER-Charles/bloodborne-mod-auto-from-storage
companion: true
patch: '1.09'
targets:
  - name: bbport
    status: confirmed
  - name: shadPS4
    status: untested
facts:
  - label: Online
    text: Only local game files change, nothing is sent to the server. No executable patch.
  - label: Game files
    text: >-
      None in the repository nor its releases: the tool builds the mod from your own dump, then
      proves by diff that it changed nothing else. Only the ready-to-use file on Nexus Mods carries
      the modified file, built the same way from patch 1.09.
  - label: Other mods
    text: >-
      A param mod replaces the same file: the last loaded wins. With the tool, both can be stacked.
  - label: Seamless co-op (BBSC)
    text: Compatible — it replaces event files, not the params.
---

## How it works

The game's own refill moments — **rest at a lamp, die, travel to the Hunter's Dream** — now cover
your items too. Each consumable you picked is topped up to the amount you can carry, taken from the
storage, exactly like Blood Vials and Quicksilver Bullets already are.

![Rest at a lamp, die, travel to the Hunter's Dream: the three moments when your items refill](../../assets/mods/auto-refill-from-storage/how-it-works.webp)

## Your items, your choice

Nineteen consumables by default, each topped up to the amount you can carry. Pick your own in
`config/auto-refill-items.json`: the tool lists every accepted item in `config/README.txt`.

![The 19 default consumables, each topped up to the amount you can carry](../../assets/mods/auto-refill-from-storage/items.webp)

## Install

**Ready to use** — patch 1.09, default items, nothing to run. Download it from Nexus Mods, extract
it into bbport's `mods` folder or copy it into shadPS4's `<game>-mods` folder, then restart the game.

**With the tool** — your own items, another patch, or another param mod to keep. The tool, on the
GitHub releases, builds the mod from your own dump: extract it anywhere (not into bbport's `mods`
folder), double-click `install-bbport.cmd` or `install-shadps4.cmd`, then restart the game.

**With Bloodborne Legendary Run** — its Windows app installs, updates and uninstalls the mod from its
**Modding** page.

![Install: copy the ready-to-use mod into bbport's or shadPS4's mods folder, run the tool's install script, or use the Modding page of the Bloodborne Legendary Run Windows app](../../assets/mods/auto-refill-from-storage/install.webp)
