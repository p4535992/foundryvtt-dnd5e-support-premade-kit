import {CPR_ID} from '../constants.mjs';

// CPR is a sibling automation provider, not an engine or a required module.
// Do not access its private registries or modify its documents or settings.
export function getCPRStatus(modules = game.modules) {
    const module = modules.get(CPR_ID);
    return {
        installed: Boolean(module),
        active: Boolean(module?.active),
        version: module?.version ?? null
    };
}
