# D&D5e Support Premade Kit

An independent Foundry VTT module for additional D&D5e premade automations.
It uses [Coven's Automation Toolkit (CAT)](https://github.com/chrisk123999/covens-automation-toolkit)
for the automation engine and is designed to work alongside
[Cauldron of Plentiful Resources (CPR)](https://github.com/chrisk123999/chris-premades).
It is not a fork, replacement, or official extension of either project.

**Status:** 0.1.0 development scaffold. No spells, items, compendiums, or game
mechanics are automated yet. No actor, item, effect, or other game document is
modified by enabling this version.

## Required modules

The initial version targets the requirements in the upstream CPR and CAT
development manifests, rather than a verified combination of released versions.

| Component | Minimum / target | Requirement |
| --- | --- | --- |
| [Foundry VTT](https://foundryvtt.com/) | 14.371 (v14) | Platform |
| [D&D5e](https://foundryvtt.com/packages/dnd5e) (`dnd5e`) | 6.1.0–6.999 | System |
| [Coven's Automation Toolkit](https://github.com/chrisk123999/covens-automation-toolkit) (`cat`) | 1.0.1 | Direct dependency |
| [Midi-QOL](https://foundryvtt.com/packages/midi-qol) (`midi-qol`) | 14.7.4 | Required by CAT |
| [Dynamic Active Effects](https://foundryvtt.com/packages/dae) (`dae`) | 14.6.12 | Required by CAT |
| [libWrapper](https://foundryvtt.com/packages/lib-wrapper) (`lib-wrapper`) | As specified by CAT | Required by CAT |

Install CAT and its dependencies according to its manifest. This kit currently
calls only CAT's public API. The versions above are development targets, not
claims of compatibility testing in a live world.

## Modules for animations (optional)

The animation ecosystem follows the CPR README. None of these packages is a
hard dependency of the kit; individual future automations may need them.

| Module | Purpose |
| --- | --- |
| [Sequencer](https://foundryvtt.com/packages/sequencer/) | Animation and effect playback |
| Jules & Ben's Animated Assets (JB2A) — [Free](https://foundryvtt.com/packages/JB2A_DnD5e) / [Patreon & documentation](https://jb2a.com/) | Free or Patreon asset provider (alternatives) |
| [Animated Spell Effects: Cartoon](https://github.com/chrisk123999/animated-spell-effects-cartoon/releases/download/0.4.6/module.json) | Additional animated assets |

No animation or animation-specific asset is shipped in this scaffold.

## Optional module ecosystem

These are the companion modules listed in the upstream CPR README, plus CPR
itself. The initial implementation only reports whether they are installed and
active; it does not yet implement feature-specific integrations with them.

| Module | Planned integration area |
| --- | --- |
| [Cauldron of Plentiful Resources](https://github.com/chrisk123999/chris-premades) | Coexistence with an independent CAT source |
| [Gambit's Premades](https://foundryvtt.com/packages/gambits-premades) | Automation coexistence |
| [Midi Item Showcase Community](https://foundryvtt.com/packages/midi-item-showcase-community) | Automation coexistence |
| [Universal Animations](https://foundryvtt.com/packages/universal-animations) | Animation interoperability |
| [Visual Active Effects](https://foundryvtt.com/packages/visual-active-effects) | Active effect presentation |
| [D&D Beyond Importer](https://foundryvtt.com/packages/ddb-importer/) | Imported item compatibility |
| [Tidy5e Sheet](https://foundryvtt.com/packages/tidy5e-sheet/) | Character and item sheet compatibility |
| [Token Magic FX](https://foundryvtt.com/packages/tokenmagic) | Token effects |
| [Boss Loot / BLFX](https://foundryvtt.com/creators/boss-loot/) — [Animation Editor](https://foundryvtt.com/packages/boss-loot-assets-premium) | Asset and animation interoperability |

The manifest recommends known candidate module IDs without making them required.
Optional IDs and API versions have not been independently checked against all
of the providers' manifests. JB2A variants and Boss Loot / BLFX are deliberately
not individual manifest recommendations: asset variants are alternatives, and
exact package IDs can vary. Their diagnostic entries may match an installed
module's display title as well as a known ID. Before adding an integration,
verify its precise module ID and documented API; title matches alone are not
an API contract.

## Main features (planned)

Independent premade spells, items, class and monster features, with separate
2014 and 2024 rulesets; opt-in mechanics and quality-of-life extensions;
optional animation and third-party interoperability. The current version
provides the registration infrastructure and diagnostics only.

## Design

- Own module ID, CAT source namespace and localization keys.
- Register new macro definitions through CAT's public API at Foundry `setup`.
- Register the source name and own Item compendiums (once present) at `catReady`.
- Keep shared, 2014, 2024 and generic macro definitions separate.
- Never write to CPR's registries, settings or flags. Do not register an overwrite
  of another module's macro. Future overlapping functionality must be an explicit,
  opt-in design choice; this scaffold does not implement a conflict resolver.
- Use CAT's supported utilities and events rather than cloning its engine.

## Layout

```text
module.json                  Foundry manifest
package.json                 Local Node test commands
scripts/
  module.mjs                 Foundry lifecycle and diagnostic API
  constants.mjs              Module IDs and rulesets
  settings.mjs               Client-side debug setting
  integrations/
    cat.mjs                  CAT API adapter
    cpr.mjs                  Optional CPR detection
    optional.mjs             Optional ecosystem diagnostics
  macros/
    index.mjs                Namespaced registration and validation
    all.mjs                  Shared rules
    legacy.mjs               D&D5e 2014
    modern.mjs               D&D5e 2024
    generic.mjs              Generic automations
lang/                        English and Italian localization
packData/                    Future compendium source data
test/                        Node unit and lifecycle tests
```

## Local development

Requires Node.js 20+ for tests. The browser code uses native ES modules; there
are no build dependencies or bundling steps yet. To install locally, place the
project files under `<Foundry user data>/Data/modules/dnd5e-support-premade-kit/` (or
symlink that path to the checkout), start Foundry and enable the module in a D&D5e
world with CAT enabled. CPR can be enabled or disabled independently.

```sh
npm test
```

After Foundry has loaded, inspect integration status in the browser console:

```js
game.modules.get('dnd5e-support-premade-kit').api.getStatus()
```

With CAT active and initialized, expect `macros: 'ready'`, `macroCount: 0`,
`source: 'ready'` and `compendiumsScanned: false`. CPR status is informational.
The `optionalModules` field reports the optional ecosystem, including animation
providers; absent modules are normal. The debug setting is off by default. Local tests use mocked Foundry/CAT APIs;
a real Foundry v14 world test is still required. No release URLs are published.

## Adding the first automation

Add a CAT-compatible descriptor to the appropriate macro collection. The
registry supplies `source: 'dnd5e-support-premade-kit'` and the collection's ruleset.
Supply the `identifier` and CAT-supported trigger/metadata fields; consult the
CAT API schema and existing upstream examples for the actual trigger contracts.
Do not add duplicate identifiers within the same ruleset. Add a corresponding
Item compendium only when there is real content, then declare it in `module.json`.

## Acknowledgements and licensing

The project layout and registration lifecycle are inspired by CPR. CAT is used
as an external dependency, not vendored. See the upstream projects for their
respective MIT license notices. No upstream source files, compendium data or
assets are bundled here. A license for this new project has not yet been selected
by its owner.
