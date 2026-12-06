---
name: Repair Tool
order: 2
tagline: No more running back to the workshop with a worn weapon.
summary: >-
  Repair Powder, a new hunter tool sold by the Bath Messengers: one use repairs the right-hand
  weapon in your hand for a few Quicksilver Bullets. An optional file repairs both right-hand
  weapons.
description: >-
  Bloodborne mod for bbport and shadPS4: Repair Powder, a hunter tool sold in the Hunter's Dream,
  repairs your weapon for a few Quicksilver Bullets.
banner: ../../assets/mods/repair-tool/banner.webp
bannerAlt: Repair Tool — a hunter tool that repairs your weapons for Quicksilver Bullets
cover: ../../assets/mods/repair-tool/cover.webp
coverAlt: >-
  Repair Tool: 4 to 6 Quicksilver Bullets, Repair Powder, and the weapon in your hand repaired
icon: ../../assets/mods/repair-tool/icon.webp
iconAlt: The Repair Powder icon — a whetstone in its leather sheath beside a pouch of powder
nexus: https://www.nexusmods.com/bloodborne/mods/858
github: https://github.com/LINDECKER-Charles/bloodborne-mod-auto-repair-weapon
companion: true
patch: '1.09'
targets:
  - name: bbport
    status: confirmed
  - name: shadPS4
    status: untested
facts:
  - label: Where it is sold
    text: Bath Messengers, in the Hunter's Dream — 3000 Blood Echoes, always available.
  - label: Online
    text: >-
      Only local game files change, nothing is sent to the server. No executable patch; under
      bbport, online play is kept.
  - label: Game files
    text: >-
      None in the repository nor in the tool: the tool builds the mod from your own game files. The
      ready-to-use file carries the modified ones, built the same way from patch 1.09.
  - label: Other mods
    text: >-
      The tool builds on top of what the game loads, so it stacks with mods that change the same
      files. Under bbport, RepairTool must load last.
---

## How it works

**Repair Powder** goes on sale at the Bath Messengers in the Hunter's Dream, for 3000 Blood Echoes,
in all five of their lineups: it is always available. Equip it as a hunter tool and use it like a
paper: a 2-second halo shows on your weapon, and **the right-hand weapon in your hand is repaired**.

![The Repair Powder item card: icon, name and texts, and its line in the Bath Messengers' shop](../../assets/mods/repair-tool/items.webp)

- **Cost** — each use consumes 4 to 6 Quicksilver Bullets, 6 by default.
- **Weapon repaired** — the right-hand weapon in your hand by default; an alternative file repairs
  both right-hand weapons.
- **Any weapon**, elemental gems included: the papers' use limits are removed. Firearms do not wear
  out.
- **Its own icon** — a whetstone in its leather sheath beside a pouch of powder, made for this mod.

![Buy Repair Powder from the Bath Messengers, use it, the weapon in your hand is repaired](../../assets/mods/repair-tool/how-it-works.webp)

## Install

Requires bbport or shadPS4 and Bloodborne PS4 (CUSA03173, patch 1.09). Pick one target per game:
bbport also loads shadPS4's `<game>-mods` folder.

**Ready to use** — the mod already built for patch 1.09 with the default settings, from Nexus Mods
or the GitHub releases: a plain archive, no executable.

**With the tool** — builds the mod from your own dump, on top of your other mods, with your bullet
cost and icon. Distributed on GitHub only.

**With Bloodborne Legendary Run** — its Windows app builds the mod from your own game on its
**Modding** page, then shows new versions and enables, disables or uninstalls it.

![Three ways to install: ready to use from GitHub or Nexus Mods, with the tool from GitHub, or with the Bloodborne Legendary Run Windows app](../../assets/mods/repair-tool/install.webp)
