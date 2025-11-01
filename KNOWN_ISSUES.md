# Known Issues & Future Improvements

This document tracks known limitations and planned enhancements for the Solo Leveling System Interface extension.

## Architecture Review Findings

### 1. Extension Lifecycle Management (Enhancement)

**Current Behavior**: When the extension is disabled, event listeners remain registered and DOM elements persist.

**Impact**: Re-enabling the extension may duplicate listeners and UI elements.

**Recommended Fix**:
```javascript
// Add to index.js
async function disableExtension() {
    if (!isEnabled) return;
    
    // Unregister event listeners
    if (eventSource && event_types) {
        eventSource.off(event_types.APP_READY, onAppReady);
        eventSource.off(event_types.MESSAGE_RECEIVED, onMessageReceived);
        eventSource.off(event_types.MESSAGE_SENT, onMessageSent);
        // ... etc
    }
    
    // Remove DOM elements
    if (interfaceManager) {
        interfaceManager.destroy(); // Need to implement destroy method
    }
    
    // Clear state
    isEnabled = false;
    await storageManager.updateSettings({ enabled: false });
}
```

**Priority**: Medium - Mainly affects users who frequently toggle the extension on/off.

**Workaround**: Refresh SillyTavern page after toggling extension.

---

### 2. AI Pattern Detection Refinement (Enhancement)

**Current Behavior**: AI detection uses regex patterns without checking message sender or confidence levels.

**Impact**: May produce false positives from narration text or ambiguous player messages.

**Recommended Improvements**:

1. **Sender Filtering**:
```javascript
async function analyzeMessage(message, source, stateManager) {
    // Only process character messages, not user narration
    if (source === 'user' && !settings.detectFromUserMessages) {
        return;
    }
    
    // Existing detection logic...
}
```

2. **Confidence Thresholds**:
```javascript
detectLevel(message, stateManager) {
    for (const pattern of this.patterns.level) {
        const match = message.match(pattern);
        if (match) {
            const level = parseInt(match[1]);
            const confidence = this.calculateConfidence(message, 'level');
            
            if (confidence >= this.getSensitivityThreshold()) {
                // Apply level change
            }
        }
    }
}
```

**Priority**: Medium - Current detection works well for explicit roleplay text.

**Workaround**: Users can manually correct any false detections via the UI.

---

### 3. Enhanced Error Handling (Enhancement)

**Current Behavior**: Errors are logged to console but not always surfaced to users.

**Impact**: Users may not be aware of storage failures or data corruption.

**Recommended Improvements**:

1. **Storage Error Notifications**:
```javascript
async function saveChatData(data) {
    try {
        // Save logic...
    } catch (error) {
        console.error('[StorageManager] Save chat data error:', error);
        if (typeof toastr !== 'undefined') {
            toastr.error('Failed to save data. Your progress may not be preserved.');
        }
        throw error; // Allow caller to handle
    }
}
```

2. **Data Import Validation**:
```javascript
async function importData(file) {
    try {
        const data = JSON.parse(e.target.result);
        
        // Validate structure
        if (!this.validateImportData(data)) {
            throw new Error('Invalid data format');
        }
        
        // Safe merge with defaults
        const safeState = this.mergeWithDefaults(data.state);
        
        resolve(safeState);
    } catch (error) {
        // Better error messaging
    }
}
```

**Priority**: Low - Current error handling is adequate for most cases.

**Workaround**: Check browser console if data seems incorrect.

---

## Future Feature Ideas

### Quality of Life
- [ ] Bulk item management (delete multiple items at once)
- [ ] Quest templates for common quest types
- [ ] Equipment sets/loadouts
- [ ] Stat presets for quick builds

### AI Enhancements
- [ ] Context-aware detection (remembers recent events)
- [ ] Learning mode (user confirms/denies detections to improve patterns)
- [ ] Multi-language support for pattern detection
- [ ] Custom pattern configuration in Settings

### Visual Improvements
- [ ] Animation when stats/level change
- [ ] Particle effects for legendary items
- [ ] Customizable rarity colors
- [ ] Dark/light theme toggle
- [ ] More font options

### Data Features
- [ ] Multiple character profiles per chat
- [ ] Statistics tracking (total quests, items found, etc.)
- [ ] Achievement system
- [ ] Export to PDF/image for sharing

### Integration
- [ ] Character card integration (pull stats from card)
- [ ] Export character to World Info format
- [ ] API for other extensions to interact with stats
- [ ] Backup to cloud storage

---

## Non-Issues (Working as Intended)

### Per-Chat Isolation
Each chat maintains independent progress. This is intentional to allow different adventures without cross-contamination.

### No Automatic API Calls
The extension uses SillyTavern's existing API keys for the chat itself. AI detection is pattern-based, not LLM-based, to avoid extra API costs.

### Manual Refresh Option
Some users prefer full control. The manual refresh in Settings allows users to force a UI update when needed.

---

## Version History

### v1.0.0 (Current)
- Initial release with all core features
- 8 fully functional tabs
- AI-powered event detection
- Mobile-responsive design
- Per-chat data persistence
- Theme customization

---

## Contributing

If you'd like to contribute fixes or features:
1. Fork the repository
2. Create a feature branch
3. Test thoroughly in SillyTavern
4. Submit a pull request with clear description

---

**Last Updated**: November 1, 2025
