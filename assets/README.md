# Animation assets

This directory contains a source lock (`sources.json`), not committed media
copies. The two pinned sources are Git submodules under `vendor/`. From a
Git checkout run:

```sh
git submodule update --init
npm run assets:prepare
```

Preparation is local, verifies the pinned Git object IDs and each copied blob,
and writes the generated index and original media into
`assets/animated-spell-effects/{cartoon,classic}/`. The output is ignored by Git.
No Foundry installation or network request is performed by the preparation
script itself. If the output already exists, move it aside before rerunning.

A normal GitHub source ZIP does not contain submodule contents or the generated
assets. Future distributable Foundry packages must explicitly include the
prepared output and notices, subject to the licensing review in
[THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md). They should not load or
include the original module scripts. A release packaging workflow has not yet
been configured.

See the root README for the runtime API.
