import {test} from 'node:test';
import assert from 'node:assert/strict';
import {collectMacros} from '../scripts/macros/index.mjs';
import {registerMacros, registerSource} from '../scripts/integrations/cat.mjs';
import {getCPRStatus} from '../scripts/integrations/cpr.mjs';
import {MODULE_ID, MODULE_TITLE} from '../scripts/constants.mjs';

test('initial macro collections are empty', () => {
    assert.deepEqual(collectMacros(), []);
});

test('identical identifiers in different rulesets remain distinct and namespaced', () => {
    const descriptors = collectMacros([
        {rules: '2014', entries: [{identifier: 'example'}]},
        {rules: '2024', entries: [{identifier: 'example'}]}
    ]);
    assert.deepEqual(descriptors, [
        {source: MODULE_ID, rules: '2014', identifier: 'example'},
        {source: MODULE_ID, rules: '2024', identifier: 'example'}
    ]);
});

test('duplicate identifiers within one ruleset are rejected', () => {
    assert.throws(() => collectMacros([
        {rules: 'all', entries: [{identifier: 'example'}]},
        {rules: 'all', entries: [{identifier: 'example'}]}
    ]), /Duplicate macro/);
});

test('a foreign source or mismatched ruleset cannot be registered', () => {
    assert.throws(() => collectMacros([{rules: 'all', entries: [
        {identifier: 'x', source: 'chris-premades'}
    ]}]), /Foreign source/);
    assert.throws(() => collectMacros([{rules: '2014', entries: [
        {identifier: 'x', rules: '2024'}
    ]}]), /Ruleset mismatch/);
});

test('invalid identifiers and rulesets are rejected', () => {
    assert.throws(() => collectMacros([{rules: 'all', entries: [{}]}]), /identifier/);
    assert.throws(() => collectMacros([{rules: '2030', entries: []}]), /Unknown ruleset/);
});

test('CAT macro registration passes only the descriptor, never overwrite', () => {
    const calls = [];
    const descriptors = collectMacros([{rules: 'all', entries: [{identifier: 'x'}]}]);
    assert.equal(registerMacros({registerFnMacro: (...args) => calls.push(args)}, descriptors), 1);
    assert.deepEqual(calls, [[descriptors[0]]]);
    assert.throws(() => registerMacros({registerFnMacro: () => false}, descriptors), /CAT rejected/);
});

test('CAT source is named but no empty compendium scan is triggered', async () => {
    const calls = [];
    const api = {
        registerSourceName: (...args) => calls.push(args),
        registerAutomationModule: () => assert.fail('Unexpected compendium scan')
    };
    assert.equal(await registerSource(api, {packs: new Set()}), false);
    assert.deepEqual(calls, [[MODULE_ID, MODULE_TITLE]]);
});

test('only own module is passed to the CAT scanner once Item packs exist', async () => {
    const calls = [];
    const api = {
        registerSourceName: (...args) => calls.push(args),
        registerAutomationModule: async (...args) => {
            calls.push(args);
            return [[]];
        }
    };
    assert.equal(await registerSource(api, {packs: new Set([{type: 'Item'}])}), true);
    assert.deepEqual(calls, [[MODULE_ID, MODULE_TITLE], [MODULE_ID, {}]]);
});

test('a CAT-disabled automation source is not reported as scanned', async () => {
    const api = {registerSourceName: () => {}, registerAutomationModule: async () => false};
    assert.equal(await registerSource(api, {packs: new Set([{type: 'Item'}])}), false);
});

test('CPR presence is optional and status is read-only', () => {
    assert.deepEqual(getCPRStatus(new Map()), {installed: false, active: false, version: null});
    assert.deepEqual(getCPRStatus(new Map([['chris-premades', {active: true, version: '1.0.0'}]])),
        {installed: true, active: true, version: '1.0.0'});
});
