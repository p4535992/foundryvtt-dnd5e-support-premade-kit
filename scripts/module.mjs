import {MODULE_ID, CAT_ID, REQUIRED_MODULE_IDS} from './constants.mjs';
import {getDependencyStatus, registerAnimationHooks} from './core/runtime.mjs';
import {effects} from './core/effects.mjs';
import {getCATApi, registerMacros, registerSource} from './integrations/cat.mjs';
import {getCPRStatus} from './integrations/cpr.mjs';
import {getOptionalModuleStatus} from './integrations/optional.mjs';
import {createAnimationLibrary} from './animations/library.mjs';
import {collectMacros} from './macros/index.mjs';
import {registerSettings, debug, reportError} from './settings.mjs';

const animationLibrary = createAnimationLibrary();
const state = {
    macros: 'pending',
    macroCount: 0,
    source: 'pending',
    compendiumsScanned: false
};

function getStatus() {
    const catModule = game.modules.get(CAT_ID);
    return {
        ...state,
        cat: {
            installed: Boolean(catModule),
            active: Boolean(catModule?.active),
            version: catModule?.version ?? null,
            apiAvailable: Boolean(globalThis.cat?.api)
        },
        requiredModules: getDependencyStatus(REQUIRED_MODULE_IDS),
        cpr: getCPRStatus(),
        optionalModules: getOptionalModuleStatus(),
        animations: animationLibrary.getStatus()
    };
}

Hooks.once('init', () => {
    registerSettings();
    game.modules.get(MODULE_ID).api = Object.freeze({
        getStatus,
        getAnimationAssets: animationLibrary.getAssets,
        getAnimationAssetPath: animationLibrary.getAssetPath,
        effects
    });
});

// Load local media independently of CAT; register only our own database namespace.
registerAnimationHooks(animationLibrary);

// CAT initializes its API during init and CPR also registers macros at setup.
Hooks.once('setup', () => {
    try {
        state.macroCount = registerMacros(getCATApi(), collectMacros());
        state.macros = 'ready';
        debug('Macro registry initialized.', state.macroCount);
    } catch (error) {
        state.macros = 'error';
        reportError('Macro registration failed.', error);
    }
});

// CAT's own ready hook is asynchronous. Listen to catReady, not Foundry ready.
Hooks.once('catReady', async () => {
    if (state.macros !== 'ready') {
        state.source = 'error';
        return;
    }
    try {
        state.compendiumsScanned = await registerSource(getCATApi(), game.modules.get(MODULE_ID));
        state.source = 'ready';
        debug('CAT source initialized.', getStatus());
    } catch (error) {
        state.source = 'error';
        reportError('Source registration failed.', error);
    }
});
