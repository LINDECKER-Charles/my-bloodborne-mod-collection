# Design system — vendored from Bloodborne Legendary Run

The site wears the look of [Bloodborne Legendary Run](https://bloodborne-legendary-run.com): its tokens, fonts and
ornaments are copied here **verbatim** from `front/src/design-system/` of that project (branch `dev`, December 2026),
so this repository builds alone on GitHub Pages. Do not edit them in place: change them upstream, then copy them again.

| Here | Upstream | Notes |
|---|---|---|
| `tokens/_*.scss` | `front/src/design-system/tokens/` | Colors, typography, spacing, effects, textures, motion, base. `_primitives.scss` and `_select.scss` stay upstream: they target the app's own icons and controls. |
| `mixins/_engraved.scss` | `front/src/design-system/mixins/` | Engraved corners of the primary plaque. |
| `assets/fonts/` | `front/src/design-system/assets/fonts/` | Spectral (Production Type) and Shippori Mincho B1 (FONTDASU), Fontsource latin and latin-ext subsets, SIL OFL 1.1: see `assets/fonts/OFL.txt`. |
| `assets/ornaments/`, `assets/textures/` | `front/src/design-system/assets/` | Engraved corners, dividers and fleurons; the parchment texture. |
| `assets/world/hunters-mark.svg` | `front/public/assets/world/` | The Hunter's Mark, traced from the in-game illustration. |

The site's own layer lives next to this folder (`../site/`): compositions of these tokens, never a new color.
