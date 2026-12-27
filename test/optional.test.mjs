import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {MODULE_ID, MODULE_TITLE} from '../scripts/constants.mjs';
import {OPTIONAL_MODULES, getOptionalModuleStatus} from '../scripts/integrations/optional.mjs';

const manifest = JSON.parse(readFileSync(new URL('../module.json', import.meta.url), 'utf8'));
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('manifest, package, and runtime share the renamed module identity', () => {
    assert.equal(MODULE_ID, 'dnd5e-support-premade-kit');
    assert.equal(manifest.id, MODULE_ID);
    assert.equal(pkg.name, MODULE_ID);
    assert.equal(manifest.title, MODULE_TITLE);
});

test('CAT remains required and optional modules never become hard dependencies', () => {
    assert.deepEqual(manifest.relationships.requires.map(mod => mod.id), ['cat']);
    const recommended = manifest.relationships.recommends.map(mod => mod.id);
    assert.equal(new Set(recommended).size, recommended.length);
    assert.deepEqual(recommended.sort(), Object.entries(OPTIONAL_MODULES)
        .filter(([key]) => !['jb2a', 'bossLoot', 'animatedSpellEffectsCartoon', 'animatedSpellEffectsClassic'].includes(key))
        .flatMap(([, spec]) => spec.ids).sort());
});

test('all optional integrations are reported as absent on a minimal installation', () => {
    const status = getOptionalModuleStatus(new Map());
    assert.equal(Object.keys(status).length, 13);
    for (const entry of Object.values(status)) {
        assert.deepEqual(entry, {installed: false, active: false, modules: []});
    }
});

test('optional status distinguishes inactive and active modules and asset alternatives', () => {
    const modules = new Map([
        ['sequencer', {active: true, version: '1.0.0'}],
        ['tidy5e-sheet', {active: false, version: '2.0.0'}],
        ['JB2A_DnD5e', {active: false}],
        ['jb2a_patreon', {active: true}],
        ['custom-blfx-id', {title: 'BLFX - Boss Loot', active: true}],
        ['other', {title: 'Other module', active: true}]
    ]);
    const status = getOptionalModuleStatus(modules);
    assert.equal(status.sequencer.active, true);
    assert.equal(status.tidy5e.installed, true);
    assert.equal(status.tidy5e.active, false);
    assert.deepEqual(status.jb2a.modules.map(mod => mod.id), ['JB2A_DnD5e', 'jb2a_patreon']);
    assert.equal(status.jb2a.active, true);
    assert.deepEqual(status.bossLoot.modules, [{id: 'custom-blfx-id', active: true, version: null}]);
    assert.equal(status.cpr.installed, false);
    assert.equal(modules.size, 6);
});
