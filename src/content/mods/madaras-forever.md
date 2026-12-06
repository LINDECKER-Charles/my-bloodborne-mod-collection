---
name: Madaras forever
order: 3
tagline: Becoming the League's master no longer costs you your summon.
summary: >-
  The Younger Madaras Twin stays summonable once Valtr's quest is over: wear the Impurity rune and
  his mark is back in the Forbidden Woods, at Byrgenwerth and in the Hunter's Nightmare.
description: >-
  Bloodborne mod for bbport and shadPS4: the Younger Madaras Twin stays summonable after Valtr's
  quest. Wear the Impurity rune and his mark returns.
banner: ../../assets/mods/madaras-forever/banner.webp
bannerAlt: >-
  Madaras forever — the Younger Madaras Twin stays summonable once Valtr's quest is over
cover: ../../assets/mods/madaras-forever/cover.webp
coverAlt: >-
  Madaras forever: the Impurity rune and the Old Hunter Bell, and the Younger Madaras Twin
  summonable again
icon: ../../assets/mods/madaras-forever/icon.png
iconAlt: The Impurity rune
nexus: https://www.nexusmods.com/bloodborne/mods/861
github: https://github.com/LINDECKER-Charles/bloodborne-mod-madaras-forever
companion: false
patch: '1.09'
targets:
  - name: bbport
    status: confirmed
  - name: shadPS4
    status: confirmed
facts:
  - label: Online
    text: >-
      Only local event files change, nothing is sent to the server. No executable patch: it stays
      active online under bbport.
  - label: Game files
    text: >-
      None in the repository: the tool builds the mod from your own dump, and refuses to write
      anything if your game differs from what it expects.
  - label: Other mods
    text: >-
      With the tool, bbmod mods are merged together into zz-bbmod. A mod that replaces the same event
      files outside bbmod can override it: keep zz-bbmod last.
  - label: Your save
    text: >-
      No flag of its own: the mod only shows the game's own mark. Uninstalled, the game's rules apply
      again.
---

## How it works

In the game, taking the Master's Iron Helm at the end of Valtr's quest makes you the League's
master, and the game then never shows Madaras' summon mark again, in any New Game+: the save is
locked.

With the mod, as long as you wear the **Impurity rune** and Madaras is alive, his mark shows again
in the **Forbidden Woods**, at **Byrgenwerth** and in the **Hunter's Nightmare**, on the game's other
conditions — Old Hunter Bell, the area's boss alive, room for a summon. Ring the bell there and he
comes, as before the quest ended.

![Ending Valtr's quest makes Madaras' summon mark disappear; with the mod, wear the Impurity rune and his mark is back in three places](../../assets/mods/madaras-forever/how-it-works.webp)

It only adds events to the game's event files. The tool ships it as a
[bbmod](https://github.com/LINDECKER-Charles/bloodborne-formats/blob/main/docs/bbmod/STANDARD.md)
package: merged with your other bbmod mods on top of the files the game loads, instead of replacing
them.

## Install

Requires bbport or shadPS4 and Bloodborne PS4 (CUSA03173, patch 1.09). Pick one target per game:
bbport also loads shadPS4's `<game>-mods` folder.

**Ready to use** — the mod already built for patch 1.09, from Nexus Mods or the GitHub releases: a
plain archive with the three event files, no executable. Extract it into bbport's `mods` folder or
copy it into shadPS4's `<game>-mods` folder, then restart the game.

**With the tool** — builds the mod from your own dump and merges it with your other bbmod mods.
Windows only, on GitHub.

![Two ways to install: ready to use from GitHub or Nexus Mods, or with the tool from GitHub](../../assets/mods/madaras-forever/install.webp)
