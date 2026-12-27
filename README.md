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

The initial version targets Foundry VTT 14.371 and D&D5e 6.1.x, based on the
upstream CPR and CAT manifests.

The following tables are a snapshot of the latest listed releases in the
official Foundry VTT catalog, checked on **2026-12-27**. For Foundry itself,
the version is from the official release notes. The catalog version is
informational, not a new minimum requirement. "Verified" refers to the
publisher's declared Foundry compatibility, not testing by this project.
Click a module's catalog link for the current release information.

| Component | Minimum / target | Latest catalog version | Foundry compatibility of that release | Requirement |
| --- | --- | --- | --- | --- |
| [Foundry VTT](https://foundryvtt.com/) | 14.371 (v14) | [14.371](https://foundryvtt.com/releases/14.371) | V14 stable | Platform |
| [D&D5e](https://foundryvtt.com/packages/dnd5e) (`dnd5e`) | 6.1.0–6.999 | 6.1.2 | 14.367+ (verified 14) | System |
| [Coven's Automation Toolkit](https://github.com/chrisk123999/covens-automation-toolkit) (`cat`) — [Catalog](https://foundryvtt.com/packages/cat) | 1.0.1 | 1.0.1 | 14–14 (verified 14) | Direct dependency |
| [Midi-QOL](https://foundryvtt.com/packages/midi-qol) (`midi-qol`) | 14.7.4 | 14.7.5 | 14.371–14.999 (verified 14.371) | Required by CAT |
| [Dynamic Active Effects](https://foundryvtt.com/packages/dae) (`dae`) | 14.6.12 | 14.6.14 | 14.371–14.999 (verified 14.371) | Required by CAT |
| [libWrapper](https://foundryvtt.com/packages/lib-wrapper) (`lib-wrapper`) | As specified by CAT | 1.13.5.1 | 0.6.5+ (verified 14) | Required by CAT |

Install CAT and its dependencies according to its manifest. This kit currently
calls only CAT's public API. These versions are not claims of compatibility
testing in a live world.

## Modules for animations (optional)

The animation ecosystem follows the CPR README. None of these packages is a
hard dependency of the kit; individual future automations may need them.

| Module | Latest catalog version | Foundry compatibility of that release | Purpose / notes |
| --- | --- | --- | --- |
| [Sequencer](https://foundryvtt.com/packages/sequencer/) | 4.3.2 | 13–14 (verified 14) | Animation and effect playback |
| Jules & Ben's Animated Assets (JB2A) — [Free](https://foundryvtt.com/packages/JB2A_DnD5e) / [Patreon & documentation](https://jb2a.com/) | 0.9.5 (Free); Patreon version not established from the catalog | Free: 10+ (verified 14) | Alternative asset providers; Patreon compatibility not independently verified |
| [Animated Spell Effects: Cartoon (Chris's fork)](https://github.com/chrisk123999/animated-spell-effects-cartoon) — [Original catalog entry](https://foundryvtt.com/packages/animated-spell-effects-cartoon) | 0.4.5 (original) | 0.5.5–10.291 (verified 10) | ⚠️ Original catalog release does not support V14; fork compatibility is not established by this catalog entry |

No animation or animation-specific asset is shipped in this scaffold.

> [!WARNING]
> The official catalog release of Animated Spell Effects: Cartoon (0.4.5)
> declares a maximum Foundry version of 10.291. CPR references Chris's fork
> separately; the original catalog entry is not evidence that the fork works
> on V14. Check the fork's own manifest and test it before using it. Do not
> install the original catalog release in a V14 world expecting supported
> operation.

## Optional module ecosystem

These are the companion modules listed in the upstream CPR README, plus CPR
itself. The initial implementation only reports whether they are installed and
active; it does not yet implement feature-specific integrations with them.

| Module | Latest catalog version | Foundry compatibility of that release | Planned integration area / notes |
| --- | --- | --- | --- |
| [Cauldron of Plentiful Resources](https://github.com/chrisk123999/chris-premades) — [Catalog](https://foundryvtt.com/packages/chris-premades) | 2.2.1 | 14–14 (verified 14) | Coexistence with an independent CAT source |
| [Gambit's Premades](https://foundryvtt.com/packages/gambits-premades) | 3.0.8 | 14.369–14 (verified 14) | Automation coexistence |
| [Midi Item Showcase Community](https://foundryvtt.com/packages/midi-item-showcase-community) | 2.6.1 | 14–14.999 (verified 14.369) | Automation coexistence |
| [Universal Animations](https://foundryvtt.com/packages/universal-animations) | 0.4.0 | 13–13.999 (verified 13.348) | ⚠️ No V14-compatible release listed; animation interoperability deferred |
| [Visual Active Effects](https://foundryvtt.com/packages/visual-active-effects) | 14.0.3 | 14–14 (verified 14) | Active effect presentation; V14 release is available |
| [D&D Beyond Importer](https://foundryvtt.com/packages/ddb-importer/) | 7.7.0 | 14–14 (verified 14) | Imported item compatibility |
| [Tidy5e Sheet](https://foundryvtt.com/packages/tidy5e-sheet/) | 15.3.0 | 14+ (verified 14) | Character and item sheet compatibility |
| [Token Magic FX](https://foundryvtt.com/packages/tokenmagic) | 0.8.4 | 14–14 (verified 14.363) | Token effects |
| [Boss Loot / BLFX](https://foundryvtt.com/creators/boss-loot/) — [Free](https://foundryvtt.com/packages/boss-loot-assets-free) / [Premium](https://foundryvtt.com/packages/boss-loot-assets-premium) | 2.4.9 (Free); 3.6.4 (Premium) | Free: 13–14 (verified 14.369); Premium: 14–14 (verified 14.371) | Asset and animation interoperability; D&D5e 6.x editor support not established by catalog descriptions |

> [!WARNING]
> Universal Animations 0.4.0 has a declared maximum Foundry version of
> 13.999. No V14-compatible release was listed in the official catalog at
> the snapshot date. Do not rely on it for V14 features until a compatible
> release is available and tested.

> [!NOTE]
> Visual Active Effects 14.0.3 explicitly supports Foundry V14. Its older
> update date alone does not make it incompatible. Packages verified on an
> earlier V14 build are not necessarily verified on 14.371 specifically.
> Foundry compatibility alone also does not establish D&D5e 6.x compatibility
> or interoperability with this kit, CAT, or other installed modules.

The manifest recommends known candidate module IDs without making them required.
The recommendations are an ecosystem inventory, not a guarantee of
compatibility; the two legacy catalog entries identified above must not be
treated as supported V14 installations. Optional IDs and API versions have not
been independently checked against all of the providers' manifests. JB2A
variants and Boss Loot / BLFX are deliberately not individual manifest
recommendations: asset variants are alternatives, and exact package IDs can
vary. Their diagnostic entries may match an installed module's display title as
well as a known ID. Before adding an integration, verify its precise module ID
and documented API; title matches alone are not an API contract.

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
