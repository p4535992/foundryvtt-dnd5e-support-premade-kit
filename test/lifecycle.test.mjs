import {test} from 'node:test';
import assert from 'node:assert/strict';
import {MODULE_ID, MODULE_TITLE} from '../scripts/constants.mjs';

test('module starts with CAT, Midi-QOL and DAE, no CPR, and no registered content', async () => {
    const hooks = new Map();
    const settings = new Map();
    const ownModule = {active: true, packs: new Set()};
    const sourceCalls = [];
    globalThis.Hooks = {once: (name, fn) => hooks.set(name, fn)};
    globalThis.game = {
        modules: new Map([[MODULE_ID, ownModule], ['cat', {active: true, version: '1.0.1'}],
            ['midi-qol', {active: true, version: '14.7.4'}], ['dae', {active: true, version: '14.6.12'}]]),
        settings: {
            register: (id, name, data) => settings.set(`${id}.${name}`, data.default),
            get: (id, name) => settings.get(`${id}.${name}`)
        }
    };
    try {
        await import('../scripts/module.mjs');
        hooks.get('init')();
        globalThis.cat = {api: {
            registerFnMacro: () => assert.fail('Unexpected macro'),
            registerSourceName: (...args) => sourceCalls.push(args)
        }};
        hooks.get('setup')();
        await hooks.get('catReady')();
        const status = ownModule.api.getStatus();
        assert.equal(status.macros, 'ready');
        assert.equal(status.macroCount, 0);
        assert.equal(status.source, 'ready');
        assert.equal(status.compendiumsScanned, false);
        assert.equal(status.cat.apiAvailable, true);
        assert.ok(Object.values(status.requiredModules).every(mod => mod.active));
        assert.equal(typeof ownModule.api.effects.create, 'function');
        assert.equal(status.cpr.active, false);
        assert.equal(status.optionalModules.cpr.active, false);
        assert.equal(status.optionalModules.sequencer.active, false);
        assert.equal(settings.has(`${MODULE_ID}.debug`), true);
        assert.deepEqual(sourceCalls, [[MODULE_ID, MODULE_TITLE]]);
    } finally {
        delete globalThis.Hooks;
        delete globalThis.game;
        delete globalThis.cat;
    }
});
