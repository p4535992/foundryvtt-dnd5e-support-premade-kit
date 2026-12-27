import {CAT_ID, MODULE_ID, MODULE_TITLE} from '../constants.mjs';

// Resolve the CAT API lazily: CAT creates globalThis.cat during Foundry init.
export function getCATApi() {
    if (!game.modules.get(CAT_ID)?.active) throw new Error('CAT is not active.');
    const api = globalThis.cat?.api;
    if (!api) throw new Error('CAT API is not initialized.');
    return api;
}

export function registerMacros(api, descriptors) {
    if (typeof api.registerFnMacro !== 'function') {
        throw new Error('CAT API does not expose registerFnMacro.');
    }
    // CAT receives no overwrite argument: never replace another source's macros.
    for (const descriptor of descriptors) {
        const result = api.registerFnMacro(descriptor);
        if (result === false) throw new Error(`CAT rejected macro ${descriptor.identifier}.`);
    }
    return descriptors.length;
}

export async function registerSource(api, ownModule) {
    if (typeof api.registerSourceName !== 'function') {
        throw new Error('CAT API does not expose registerSourceName.');
    }
    api.registerSourceName(MODULE_ID, MODULE_TITLE);

    // CAT scans the Item compendiums declared in the manifest. Do not invoke
    // the compendium scanner until this module actually ships an Item pack.
    const packs = Array.from(ownModule?.packs?.values() ?? []);
    if (!packs.some(pack => pack.type === 'Item')) return false;

    if (typeof api.registerAutomationModule !== 'function') {
        throw new Error('CAT API does not expose registerAutomationModule.');
    }
    const result = await api.registerAutomationModule(MODULE_ID, {});
    // CAT returns false when the source has been disabled in its settings.
    return Array.isArray(result);
}
