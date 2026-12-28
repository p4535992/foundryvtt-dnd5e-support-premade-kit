import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {MODULE_ID, MODULE_TITLE, REQUIRED_MODULE_IDS} from '../scripts/constants.mjs';
import {OPTIONAL_MODULES, getOptionalModuleStatus} from '../scripts/integrations/optional.mjs';

const manifest = JSON.parse(readFileSync(new URL('../module.json', import.meta.url), 'utf8'));
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('manifest, package, and runtime share the renamed module identity', () => {
    assert.equal(MODULE_ID, 'support-premade-kit-dnd5e');
    assert.equal(manifest.id, MODULE_ID);
    assert.equal(pkg.name, MODULE_ID);
    assert.equal(manifest.title, MODULE_TITLE);
});

test('CAT, Midi-QOL and DAE are required and optional modules never become hard dependencies', () => {
    assert.deepEqual(REQUIRED_MODULE_IDS, ['cat', 'midi-qol', 'dae']);
    assert.deepEqual(manifest.relationships.requires.map(mod => mod.id), REQUIRED_MODULE_IDS);
    assert.deepEqual(manifest.relationships.requires.map(mod => mod.compatibility.minimum), ['1.0.1', '14.7.4', '14.6.12']);
    const recommended = manifest.relationships.recommends.map(mod => mod.id);
    assert.equal(new Set(recommended).size, recommended.length);
    assert.deepEqual(recommended.sort(), Object.entries(OPTIONAL_MODULES)
        .filter(([key]) => !['jb2a', 'bossLoot', 'animatedSpellEffectsCartoon', 'animatedSpellEffectsClassic', 'universalAnimations'].includes(key))
        .flatMap(([, spec]) => spec.ids).concat(['JB2A_DnD5e', 'boss-loot-assets-free']).sort());
    assert.ok(recommended.every(id => !REQUIRED_MODULE_IDS.includes(id)));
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

test('DFreds Convenient Effects is optional and its status uses the exact module ID', () => {
    const id = 'dfreds-convenient-effects';
    assert.ok(manifest.relationships.recommends.some(mod => mod.id === id));
    assert.ok(!manifest.relationships.requires.some(mod => mod.id === id));
    assert.deepEqual(getOptionalModuleStatus(new Map()).dfredsConvenientEffects,
        {installed: false, active: false, modules: []});
    for (const active of [false, true]) {
        const modules = new Map([[id, {active, version: '9.3.5'}]]);
        assert.deepEqual(getOptionalModuleStatus(modules).dfredsConvenientEffects,
            {installed: true, active, modules: [{id, active, version: '9.3.5'}]});
    }
});
