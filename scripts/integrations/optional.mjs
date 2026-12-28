import {CPR_ID} from '../constants.mjs';

// Optional ecosystem inventory, based on the CPR README. No module is loaded,
// patched or called by this adapter. Asset-provider variants are alternatives.
export const OPTIONAL_MODULES = Object.freeze({
    cpr: {ids: [CPR_ID]},
    sequencer: {ids: ['sequencer']},
    jb2a: {
        ids: ['JB2A_DnD5e', 'jb2a_patreon'],
        title: /\bJB2A\b|Jules\s*(?:&|and)\s*Ben/i
    },
    // Diagnostic only: upstream modules are not needed for the vendored media.
    animatedSpellEffectsCartoon: {ids: ['animated-spell-effects-cartoon']},
    animatedSpellEffectsClassic: {ids: ['animated-spell-effects']},
    gambitsPremades: {ids: ['gambits-premades']},
    midiItemShowcaseCommunity: {ids: ['midi-item-showcase-community']},
    universalAnimations: {ids: ['universal-animations']},
    dfredsConvenientEffects: {ids: ['dfreds-convenient-effects']},
    ddbImporter: {ids: ['ddb-importer']},
    tidy5e: {ids: ['tidy5e-sheet']},
    tokenMagicFX: {ids: ['tokenmagic']},
    bossLoot: {ids: ['boss-loot-assets-free', 'boss-loot-assets-premium'], title: /\bBoss\s*Loot\b|\bBLFX\b/i}
});

// The display-name fallback is diagnostic only. Never use a title match to
// invoke another module's API; verify its ID and API before implementing it.
export function getOptionalModuleStatus(modules = game.modules) {
    const installed = [...modules.entries()];
    return Object.fromEntries(Object.entries(OPTIONAL_MODULES).map(([key, spec]) => {
        const matches = installed.filter(([id, mod]) =>
            spec.ids.includes(id) || Boolean(spec.title?.test(mod.title ?? ''))
        ).map(([id, mod]) => ({
            id,
            active: Boolean(mod.active),
            version: mod.version ?? null
        }));
        return [key, {
            installed: matches.length > 0,
            active: matches.some(mod => mod.active),
            modules: matches
        }];
    }));
}
