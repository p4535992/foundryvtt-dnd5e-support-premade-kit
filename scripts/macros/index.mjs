import {MODULE_ID, RULESETS} from '../constants.mjs';
import all from './all.mjs';
import legacy from './legacy.mjs';
import modern from './modern.mjs';
import generic from './generic.mjs';

// A descriptor is {identifier, ...CAT trigger and metadata fields}.
// Force the source to our own namespace and reject foreign sources.
export function collectMacros(groups = [
    {rules: 'all', entries: all},
    {rules: '2014', entries: legacy},
    {rules: '2024', entries: modern},
    {rules: 'all', entries: generic}
]) {
    const keys = new Set();
    const result = [];
    for (const {rules, entries} of groups) {
        if (!RULESETS.includes(rules)) throw new Error(`Unknown ruleset: ${rules}`);
        for (const entry of entries) {
            if (!entry || typeof entry.identifier !== 'string' || !entry.identifier.trim()) {
                throw new Error('Every macro requires a non-empty identifier.');
            }
            if (entry.source !== undefined && entry.source !== MODULE_ID) {
                throw new Error(`Foreign source is not allowed: ${entry.source}`);
            }
            if (entry.rules !== undefined && entry.rules !== rules) {
                throw new Error(`Ruleset mismatch: ${entry.identifier}`);
            }
            const key = JSON.stringify([rules, entry.identifier]);
            if (keys.has(key)) throw new Error(`Duplicate macro: ${entry.identifier} (${rules})`);
            keys.add(key);
            result.push({...entry, source: MODULE_ID, rules});
        }
    }
    return result;
}
