import { InterfaceManager } from './src/components/interface.js';
import { AIIntegration } from './src/utils/ai-integration.js';
import { StateManager } from './src/utils/state.js';
import { StorageManager } from './src/utils/storage.js';

(async function() {
    'use strict';

    const MODULE_NAME = 'solo_leveling_system';
    const EXTENSION_NAME = 'Solo Leveling System';
    
    let interfaceManager = null;
    let aiIntegration = null;
    let stateManager = null;
    let storageManager = null;
    let isEnabled = false;

    async function init() {
        console.log(`[${EXTENSION_NAME}] Initializing extension...`);

        try {
            const context = SillyTavern.getContext();
            
            storageManager = new StorageManager(MODULE_NAME);
            stateManager = new StateManager(storageManager);
            aiIntegration = new AIIntegration();
            interfaceManager = new InterfaceManager(stateManager, aiIntegration, storageManager);

            await storageManager.init();
            await stateManager.init();

            setupEventListeners(context.eventSource, context.event_types);
            await interfaceManager.init();

            console.log(`[${EXTENSION_NAME}] Extension initialized successfully`);
        } catch (error) {
            console.error(`[${EXTENSION_NAME}] Initialization error:`, error);
            if (typeof toastr !== 'undefined') {
                toastr.error(`Failed to initialize ${EXTENSION_NAME}: ${error.message}`);
            }
        }
    }

    function setupEventListeners(eventSource, event_types) {
        if (!eventSource || !event_types) {
            console.warn(`[${EXTENSION_NAME}] Event source or event types not available`);
            return;
        }

        eventSource.on(event_types.APP_READY, onAppReady);
        eventSource.on(event_types.MESSAGE_RECEIVED, onMessageReceived);
        eventSource.on(event_types.MESSAGE_SENT, onMessageSent);
        eventSource.on(event_types.CHARACTER_MESSAGE_RENDERED, onCharacterMessageRendered);
        eventSource.on(event_types.USER_MESSAGE_RENDERED, onUserMessageRendered);
        eventSource.on(event_types.CHAT_CHANGED, onChatChanged);
    }

    async function onAppReady() {
        console.log(`[${EXTENSION_NAME}] App is ready`);
        
        const settings = await storageManager.getSettings();
        if (settings.enabled) {
            await enableExtension();
        }
    }

    async function onMessageReceived(data) {
        if (!isEnabled || !data) return;

        try {
            const message = data.message || data.mes;
            if (message) {
                await aiIntegration.analyzeMessage(message, 'character', stateManager);
            }
        } catch (error) {
            console.error(`[${EXTENSION_NAME}] Error processing received message:`, error);
        }
    }

    async function onMessageSent(data) {
        if (!isEnabled || !data) return;

        try {
            const message = data.message || data.mes;
            if (message) {
                await aiIntegration.analyzeMessage(message, 'user', stateManager);
            }
        } catch (error) {
            console.error(`[${EXTENSION_NAME}] Error processing sent message:`, error);
        }
    }

    async function onCharacterMessageRendered(data) {
        if (!isEnabled || !data) return;
        
        try {
            const message = data.message || data.mes;
            if (message) {
                await aiIntegration.analyzeMessageDetailed(message, 'character', stateManager);
            }
        } catch (error) {
            console.error(`[${EXTENSION_NAME}] Error in character message handler:`, error);
        }
    }

    async function onUserMessageRendered(data) {
        if (!isEnabled || !data) return;

        try {
            const message = data.message || data.mes;
            if (message) {
                await aiIntegration.analyzeMessageDetailed(message, 'user', stateManager);
            }
        } catch (error) {
            console.error(`[${EXTENSION_NAME}] Error in user message handler:`, error);
        }
    }

    async function onChatChanged() {
        if (!isEnabled) return;

        console.log(`[${EXTENSION_NAME}] Chat changed, loading chat data...`);
        
        try {
            await stateManager.init();
            if (interfaceManager) {
                interfaceManager.refreshCurrentTab();
            }
        } catch (error) {
            console.error(`[${EXTENSION_NAME}] Error on chat changed:`, error);
        }
    }

    async function enableExtension() {
        if (isEnabled) return;

        console.log(`[${EXTENSION_NAME}] Enabling extension...`);
        isEnabled = true;

        await storageManager.updateSettings({ enabled: true });
        
        if (interfaceManager) {
            interfaceManager.show();
        }

        if (typeof toastr !== 'undefined') {
            toastr.success(`${EXTENSION_NAME} enabled`);
        }
    }

    async function disableExtension() {
        if (!isEnabled) return;

        console.log(`[${EXTENSION_NAME}] Disabling extension...`);
        isEnabled = false;

        await storageManager.updateSettings({ enabled: false });
        
        if (interfaceManager) {
            interfaceManager.hide();
        }

        if (typeof toastr !== 'undefined') {
            toastr.info(`${EXTENSION_NAME} disabled`);
        }
    }

    async function toggleExtension() {
        if (isEnabled) {
            await disableExtension();
        } else {
            await enableExtension();
        }
    }

    function setupExtensionUI() {
        const extensionSettings = document.getElementById('extensions_settings');
        if (!extensionSettings) return;

        const settingsHtml = `
            <div class="solo-leveling-extension-settings">
                <h3>Solo Leveling System Interface</h3>
                <div class="inline-drawer">
                    <div class="inline-drawer-toggle inline-drawer-header">
                        <b>Solo Leveling System</b>
                        <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
                    </div>
                    <div class="inline-drawer-content">
                        <label class="checkbox_label" for="solo_leveling_enabled">
                            <input type="checkbox" id="solo_leveling_enabled" name="solo_leveling_enabled" ${isEnabled ? 'checked' : ''}>
                            <span>Enable Solo Leveling System Interface</span>
                        </label>
                        <small>Toggle the immersive RPG interface on/off</small>
                    </div>
                </div>
            </div>
        `;

        const settingsDiv = document.createElement('div');
        settingsDiv.innerHTML = settingsHtml;
        extensionSettings.appendChild(settingsDiv);

        const checkbox = document.getElementById('solo_leveling_enabled');
        if (checkbox) {
            checkbox.addEventListener('change', async (e) => {
                if (e.target.checked) {
                    await enableExtension();
                } else {
                    await disableExtension();
                }
            });
        }
    }

    await init();
    setupExtensionUI();

    window.SoloLevelingSystem = {
        enable: enableExtension,
        disable: disableExtension,
        toggle: toggleExtension,
        getState: () => stateManager ? stateManager.getState() : null,
        reset: () => stateManager ? stateManager.resetState() : null
    };
})();
