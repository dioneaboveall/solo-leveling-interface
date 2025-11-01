# Solo Leveling System Interface

An immersive Solo Leveling-inspired RPG system extension for SillyTavern with AI-powered automatic stat tracking, quest management, and inventory system.

## Features

### 🎮 Core Features
- **AI-Powered Event Detection**: Automatically detects level-ups, skill gains, item acquisitions, and quest updates from your roleplay
- **8 Comprehensive Tabs**: Status, Skills, Items, Quests, Equipment, Shop, Character Tracker, and Settings
- **Fully Customizable**: Complete control over character data, stats, and visual themes
- **Mobile-Friendly**: Responsive design that works on desktop, tablet, and mobile devices
- **Persistent Data**: All progress automatically saved per chat using SillyTavern's extension API

### 📊 Status Tab
- Character level and experience tracking
- 5 core stats: Strength, Vitality, Agility, Intelligence, Sense
- Health and Mana bars with dynamic values
- Stat point allocation system with remaining points display
- Gold/currency tracking
- Character titles with rarity-based color coding

### ⚔️ Skills Tab
- Skill cards with name, description, level, and rarity
- Mana cost and cooldown tracking
- Search and sort by name, level, or rarity
- Filter by rarity (Common to Legendary)
- Color-coded rarity system
- Skill effects and tooltips

### 🎒 Items/Inventory Tab
- Grid-based item display with detailed cards
- Item actions: Equip, Use/Consume, Discard
- Search and sort by name, type, rarity, or quantity
- Filter by type and rarity
- Stat bonuses and effects display
- Item tooltips with full details

### 📜 Quest Tab
- Active and completed quest tracking
- Quest progress bars
- Manual quest creation option
- AI-detected quests from roleplay
- Quest difficulty levels
- Reward system (Gold, Items, Experience)

### 🛡️ Equipment Tab
- 10 equipment slots: Head, Torso, Body, Lower Body, Legs, Feet, 2 Accessories, Left Hand, Right Hand
- Drag-and-drop equipping
- Equipment stat bonuses display
- Real-time stat calculations
- Unequip functionality

### 🏪 Shop Tab
- AI-generated items (refreshable inventory)
- Search functionality
- Purchase system with gold tracking
- Rarity-based pricing
- Stat preview before purchase

### 🗺️ Character Tracker Tab
- Location tracking
- In-game time and day counter
- Character needs tracking (Hunger, Satisfaction, Energy, etc.)
- Custom needs creation
- Manual value adjustment

### ⚙️ Settings Tab
- Auto stat assignment toggle
- AI detection sensitivity control (Low/Medium/High)
- Theme customization (Primary, Secondary, Accent colors)
- Manual refresh functionality
- Data export/import (JSON format)
- Complete data reset option

## Installation

### Prerequisites
- SillyTavern 1.12.0 or higher

### Installation Steps

1. **Download the Extension**
   - Download `solo-leveling-interface.zip`
   - Extract the contents

2. **Install in SillyTavern**
   - Locate your SillyTavern installation directory
   - Navigate to `data/default-user/extensions/` (or your user-specific folder)
   - Copy the entire `solo-leveling-interface` folder into the extensions directory

3. **Enable the Extension**
   - Open SillyTavern
   - Click the Extensions icon (stacked blocks) in the top menu
   - Find "Solo Leveling System Interface" in the extensions list
   - Enable the extension using the toggle

4. **Start Using**
   - Look for the floating star button (⭐) on your screen
   - Click it to open/close the interface
   - On mobile: The button appears at bottom right and can be dragged
   - On desktop: Click to toggle the sidebar interface

## Usage

### Getting Started

1. **Enable the Extension**
   - Go to Extensions panel in SillyTavern
   - Toggle "Solo Leveling System Interface" to ON

2. **Open the Interface**
   - Click the floating star button
   - Interface slides in from the right side

3. **Start Roleplaying**
   - The extension automatically detects events from your chat
   - Example: "I leveled up to level 5" → System updates your level
   - You can also manually manage everything

### AI Event Detection

The extension automatically detects:
- **Level ups**: "reached level 10", "leveled up to 15"
- **Stat gains**: "strength increased by 5", "agility rose by 3"
- **Skills**: "learned new skill: Fireball", "acquired Shadow Clone"
- **Items**: "received Iron Sword", "obtained Health Potion (rare)"
- **Quests**: "accepted quest: Defeat the Goblin King"
- **Gold**: "gained 100 gold", "received 50 coins"
- **Location**: "arrived at Shadow Valley", "entered the Crimson Tower"

### Manual Management

You can manually:
- Add quests via "Add Quest Manually" button
- Allocate stat points using +/− buttons
- Equip items from inventory
- Purchase items from shop
- Track custom character needs
- Change location and time
- Adjust AI detection sensitivity

### Customization

#### Theme Colors
1. Go to Settings tab
2. Change Primary, Secondary, and Accent colors using color pickers
3. Colors apply immediately across the interface
4. Reset to defaults anytime with "Reset to Default" button

#### AI Sensitivity
- **Low**: Only detects very obvious events (conservative)
- **Medium**: Balanced detection (recommended)
- **High**: Detects more events, may have false positives

### Data Management

#### Export Data
1. Go to Settings tab
2. Click "Export Data"
3. Downloads a JSON file with all character data
4. Save this file as a backup

#### Import Data
1. Go to Settings tab
2. Click "Import Data"
3. Select your exported JSON file
4. All data will be restored

#### Reset Data
1. Go to Settings tab
2. Click "Reset All Data"
3. Confirm twice (this is permanent!)
4. All character data resets to level 1

## Mobile Support

The extension is fully optimized for mobile devices:
- Touch-friendly interface
- Draggable toggle button with position memory
- Responsive layouts
- Fullscreen mode on small screens
- Optimized font sizes and spacing
- Horizontal scrollable tabs (no vertical scroll)

## Compatibility

- **Minimum SillyTavern**: 1.12.0
- **Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile**: iOS Safari, Android Chrome
- **AI Models**: Works with any LLM connected to SillyTavern

## Troubleshooting

### Extension Not Appearing
- Verify folder is in correct location
- Check that manifest.json is in root of folder
- Restart SillyTavern completely
- Check browser console (F12) for errors

### Events Not Being Detected
- Increase AI Detection Sensitivity in Settings
- Verify extension is enabled
- Use clear language in roleplay
- Check console for error messages

### Data Not Saving
- Verify SillyTavern has write permissions
- Check browser console for storage errors
- Try Export/Import to manually backup
- Ensure you're using a valid chat (not temporary)

### Interface Not Showing
- Click the floating star button
- Check if button is hidden behind other elements
- Try dragging button if off-screen (mobile)
- Verify extension is enabled in Extensions panel

## Tips & Best Practices

1. **Use Clear Language**: AI detects events better with explicit language
   - ✓ Good: "I leveled up to level 10"
   - ✗ Less Good: "I got stronger"

2. **Manual Entry**: Don't rely solely on AI - manually add important items/skills

3. **Regular Backups**: Export data periodically after major progress

4. **Stat Planning**: Think about your build before allocating points

5. **Equipment Strategy**: Check stat bonuses before equipping

6. **Quest Tracking**: Use the quest system for long-term goals

7. **Per-Chat Progress**: Each chat maintains independent progress

## Color-Coded Rarity System

- **Common**: Gray (#9E9E9E) - Basic items
- **Uncommon**: Green (#4CAF50) - Slightly better items
- **Rare**: Blue (#2196F3) - Good items
- **Epic**: Purple (#9C27B0) - Powerful items
- **Legendary**: Orange (#FF9800) - Ultimate items with glow effect

## Credits

- Inspired by the Solo Leveling manhwa/novel by Chugong
- Built for the SillyTavern community
- Uses SillyTavern's Extension API

## License

AGPL-3.0 License - See LICENSE file for details

## Support

For issues, feature requests, or questions:
- Open an issue on GitHub
- Join the SillyTavern Discord
- Check the SillyTavern documentation

## Version History

### v1.0.0 (Current)
- Initial release
- All core features implemented
- Full mobile support
- AI-powered event detection
- 8 complete tabs
- Theme customization
- Data export/import
- Per-chat persistence

---

**Enjoy your Solo Leveling adventure! 🎮⚔️**
