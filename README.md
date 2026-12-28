# Support Premade Kit - D&D5e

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
| [Midi-QOL](https://foundryvtt.com/packages/midi-qol) (`midi-qol`) | 14.7.4 | 14.7.5 | 14.371–14.999 (verified 14.371) | Direct dependency (also required by CAT) |
| [Dynamic Active Effects](https://foundryvtt.com/packages/dae) (`dae`) | 14.6.12 | 14.6.14 | 14.371–14.999 (verified 14.371) | Direct dependency (also required by CAT) |
| [libWrapper](https://foundryvtt.com/packages/lib-wrapper) (`lib-wrapper`) | As specified by CAT | 1.13.5.1 | 0.6.5+ (verified 14) | Required by CAT |

The manifest declares CAT, Midi-QOL and DAE as direct required modules using
CAT 1.0.1's minimum versions. Install their transitive dependencies according
to the upstream manifests. CAT's public API and native Foundry ActiveEffects
are used; no private Midi-QOL or DAE API is called. These versions do not
constitute live-world compatibility testing.

## Modules for animations (optional)

The animation ecosystem follows the CPR README. None of these packages is a
hard dependency of the kit; individual future automations may need them.

| Module | Latest catalog version | Foundry compatibility of that release | Purpose / notes |
| --- | --- | --- | --- |
| [Sequencer](https://foundryvtt.com/packages/sequencer/) | 4.3.2 | 13–14 (verified 14) | Animation and effect playback |
| Jules & Ben's Animated Assets (JB2A) — [Free](https://foundryvtt.com/packages/JB2A_DnD5e) / [Patreon & documentation](https://jb2a.com/) | 0.9.5 (Free); Patreon version not established from the catalog | Free: 10+ (verified 14) | Alternative asset providers; Patreon compatibility not independently verified |
| [Animated Spell Effects: Cartoon (jendave)](https://github.com/jendave/animated-spell-effects-cartoon) — [Original catalog entry](https://foundryvtt.com/packages/animated-spell-effects-cartoon) | 0.4.5 (original catalog release) | Original: 0.5.5–10.291; jendave source manifest: minimum 11, verified 14 | Integrated asset source; no separate module required |
| [Animated Spell Effects (classic)](https://github.com/jackkerouac/animated-spell-effects) | Source manifest: 0.6.5 (not a catalog version) | Source declares compatibility with 0.7.9 only | Integrated asset source; legacy scripts not loaded |

### Integrated animation asset libraries

Both Jack Kerouac collections use regular, versioned media files inside
`assets/animated-spell-effects/`. No Git submodule or separate installation
of the legacy animation modules is required.
Sources, credits and original licenses are recorded in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

| Library | WebM upstream | OGG upstream |
| --- | ---: | ---: |
| [Cartoon](https://github.com/jendave/animated-spell-effects-cartoon) | 845 | 151 |
| [Classic](https://github.com/jackkerouac/animated-spell-effects) | 376 | 0 |
| Total | 1,221 | 151 |

> [!IMPORTANT]
> The complete pinned animation library is committed: 1,372 original media
> files (1,330,014,938 bytes). See the
> [local asset index](assets/animated-spell-effects/index.json), which records
> `complete: true`. No further import is required; the procedure below
> can reproduce the pinned library.

From a clean Git checkout with Node.js 20+ and Git installed:

```sh
npm run assets:import
npm test
git add assets/animated-spell-effects
git commit -m "Vendor complete pinned animation libraries"
```

The importer fetches the pinned revisions into temporary Git repositories,
copies the media and original notices as regular files, checks the Git blob
hashes, counts and byte totals, and generates the local asset index. It does
not commit or push automatically. Push the resulting commit using your own
Git credentials after reviewing the import. The assets are not Git-ignored.
The module itself does not contact the upstream repositories at runtime.

When Sequencer is active, the kit registers its own database at
`sequencer.ready` using the namespace `support-premade-kit-dnd5e-ase`.
Paths are based on the original filenames. Sounds are available through the
kit's asset API. For example, with the current committed files:

```js
const api = game.modules.get('support-premade-kit-dnd5e').api;
const assets = await api.getAnimationAssets();
const file = await api.getAnimationAssetPath('classic.spell-effects.air.clouds_lightning_circle_01');
// With Sequencer:
// await new Sequence().effect().file('support-premade-kit-dnd5e-ase.classic.spell-effects.air.clouds_lightning_circle_01').atLocation(token).play();
```

The adapter does not execute the old upstream scripts or overwrite their
database namespaces. It is not a transparent replacement for animation paths
hardcoded by CPR or other modules. Real Foundry V14 playback testing and
applicable redistribution rights and GPL obligations still require review.

See [assets/README.md](assets/README.md) for the import procedure and the
meaning of the index's completeness flag.

## Optional module ecosystem

These are candidate companion modules inspired by the upstream CPR README,
plus CPR itself and DFreds Convenient Effects. The initial implementation only reports whether they are installed and
active; it does not yet implement feature-specific integrations with them.

| Module | Latest catalog version | Foundry compatibility of that release | Planned integration area / notes |
| --- | --- | --- | --- |
| [Cauldron of Plentiful Resources](https://github.com/chrisk123999/chris-premades) — [Catalog](https://foundryvtt.com/packages/chris-premades) | 2.2.1 | 14–14 (verified 14) | Coexistence with an independent CAT source |
| [Gambit's Premades](https://foundryvtt.com/packages/gambits-premades) | 3.0.8 | 14.369–14 (verified 14) | Automation coexistence |
| [Midi Item Showcase Community](https://foundryvtt.com/packages/midi-item-showcase-community) | 2.6.1 | 14–14.999 (verified 14.369) | Automation coexistence |
| [Universal Animations](https://foundryvtt.com/packages/universal-animations) | 0.4.0 | 13–13.999 (verified 13.348) | ⚠️ No V14-compatible release listed in the snapshot; diagnostic detection only, not a manifest recommendation |
| [DFreds Convenient Effects](https://foundryvtt.com/packages/dfreds-convenient-effects) | See catalog | See catalog; live compatibility not tested | Optional active effect management; detection only, no API calls yet |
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
> DFreds Convenient Effects is an optional effect management tool, not a
> replacement for an animation playback engine. Catalog compatibility does
> not establish D&D5e 6.x compatibility or interoperability with this kit,
> CAT, or other installed modules. Live-world testing is still required.

The manifest recommends known candidate module IDs without making them required.
The recommendations are an ecosystem inventory, not a guarantee of
compatibility. Universal Animations remains diagnostic-only until a V14-compatible release is available.
The two vendored Animated Spell Effects source modules are not recommendations.
The manifest recommends Sequencer, DFreds, Token Magic FX, JB2A Free
(`JB2A_DnD5e`) and BLFX Free (`boss-loot-assets-free`), alongside the existing
D&D5e companion modules. Paid variants remain diagnostic alternatives; do not
activate conflicting variants together. BLFX editor compatibility with D&D5e
6.x is not established; media availability does not establish editor support.
The latest BLFX release manifest was not available for direct inspection.
Before adding provider API calls, verify the precise module ID and API.

## Main features (planned)

Independent premade spells, items, class and monster features, with separate
2014 and 2024 rulesets; opt-in mechanics and quality-of-life extensions;
optional animation and third-party interoperability. The current version
provides the registration infrastructure, a complete versioned animation library
and diagnostics.

## Shared runtime infrastructure

The two Support Premade Kits use identical `scripts/core/runtime.mjs` and
`scripts/core/effects.mjs` implementations for module diagnostics, client
settings, logging, animation hooks and native ActiveEffect operations.
D&D5e automation descriptors remain separate (shared, 2014, 2024 and generic)
and run through CAT/Midi-QOL/DAE. ToV uses native Black Flag automations.
Neither kit automatically creates or removes effects when enabled.

The public API exposes `getStatus().requiredModules` and `effects.find(actor, key)`,
`effects.create(actor, key, data)`, and `effects.remove(actor, key)`.
Effect data must match the target system. Writes require actor ownership; the
helper tags created effects with this kit's flag and removes only matching
owned effects. Sequential repeated creation with the same key returns the
existing effect; concurrent requests are not deduplicated. DFreds and the
other optional modules are detected but their APIs are not called yet.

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
  core/                      Shared runtime, hooks, diagnostics and native effects
  integrations/
    cat.mjs                  CAT API adapter
    cpr.mjs                  Optional CPR detection
    optional.mjs             Optional ecosystem diagnostics
  animations/                Local asset catalog and Sequencer adapter
  macros/
    index.mjs                Namespaced registration and validation
    all.mjs                  Shared rules
    legacy.mjs               D&D5e 2014
    modern.mjs               D&D5e 2024
    generic.mjs              Generic automations
assets/                      Source lock and versioned local media
tools/                       Local full-library importer
licenses/                    Third-party license text
lang/                        English and Italian localization
packData/                    Future compendium source data
test/                        Node unit and lifecycle tests
```

## Local development

Requires Node.js 20+ for tests. The browser code uses native ES modules; there
are no build dependencies or bundling steps yet. To install locally, place the
project files under `<Foundry user data>/Data/modules/support-premade-kit-dnd5e/` (or
symlink that path to the checkout), start Foundry and enable the module in a D&D5e
world with CAT, Midi-QOL and DAE enabled. CPR can be enabled or disabled independently.

```sh
npm test
```

After Foundry has loaded, inspect integration status in the browser console:

```js
game.modules.get('support-premade-kit-dnd5e').api.getStatus()
```

With CAT active and initialized, expect `macros: 'ready'`, `macroCount: 0`,
`source: 'ready'` and `compendiumsScanned: false`. CPR status is informational.
The `optionalModules` field reports the optional ecosystem, including animation
providers; absent modules are normal. The debug setting is off by default. Local tests use mocked Foundry/CAT APIs;
a real Foundry v14 world test is still required. No release URLs are published.

## Adding the first automation

Add a CAT-compatible descriptor to the appropriate macro collection. The
registry supplies `source: 'support-premade-kit-dnd5e'` and the collection's ruleset.
Supply the `identifier` and CAT-supported trigger/metadata fields; consult the
CAT API schema and existing upstream examples for the actual trigger contracts.
Do not add duplicate identifiers within the same ruleset. Add a corresponding
Item compendium only when there is real content, then declare it in `module.json`.

## Acknowledgements and licensing

The project layout and registration lifecycle are inspired by CPR. CAT is used
as an external dependency, not vendored. See the upstream projects for their
respective MIT license notices. The two animation libraries are fully vendored as regular Git files with
pinned source references and an importer for the full libraries. Original
legacy runtime scripts are not executed. See
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for original authors, GPL v3
license links and distribution considerations. A license for this new project's
own code has not yet been selected by its owner.
