# Installation Instructions

## Prerequisites

- SillyTavern 1.12.0 or higher installed and running
- A web browser (Chrome, Firefox, Safari, or Edge)

## Installation Steps

### Step 1: Download the Extension

Download the `solo-leveling-interface.zip` file and extract its contents.

### Step 2: Locate Your SillyTavern Extensions Folder

1. Find your SillyTavern installation directory
2. Navigate to one of these paths:
   - `data/default-user/extensions/` (for default user)
   - `data/[your-username]/extensions/` (for specific user)

Example paths:
- Windows: `C:\Users\YourName\Documents\SillyTavern\data\default-user\extensions\`
- Mac: `/Users/YourName/Documents/SillyTavern/data/default-user/extensions/`
- Linux: `/home/yourname/SillyTavern/data/default-user/extensions/`

### Step 3: Install the Extension

1. Copy the entire `solo-leveling-interface` folder into the extensions directory
2. The final path should look like:
   ```
   SillyTavern/data/default-user/extensions/solo-leveling-interface/
   ```

### Step 4: Verify File Structure

Make sure your installation has this structure:
```
solo-leveling-interface/
├── manifest.json
├── index.js
├── README.md
├── INSTALLATION.md
├── LICENSE
├── .gitignore
├── src/
│   ├── components/
│   │   ├── interface.js
│   │   ├── status.js
│   │   ├── skills.js
│   │   ├── inventory.js
│   │   ├── quests.js
│   │   ├── equipment.js
│   │   ├── shop.js
│   │   ├── tracker.js
│   │   └── settings.js
│   ├── utils/
│   │   ├── ai-integration.js
│   │   ├── storage.js
│   │   └── state.js
│   └── styles/
│       └── combined.css
```

### Step 5: Enable in SillyTavern

1. Start or restart SillyTavern
2. Click the **Extensions** icon (stacked blocks) in the top navigation bar
3. Find "Solo Leveling System Interface" in the extensions list
4. Toggle the switch to **ON**
5. Refresh the page if needed (Ctrl+F5 or Cmd+R on Mac)

### Step 6: Start Using

1. Look for the floating star button (⭐) on the right side of your screen
2. Click it to open the interface
3. The interface will slide in from the right
4. Start roleplaying and watch as the system automatically tracks your progress!

## Troubleshooting

### Extension doesn't appear in the list
- **Check folder structure**: Ensure `manifest.json` is in the root of the `solo-leveling-interface` folder
- **Verify path**: Make sure the folder is directly in the extensions directory
- **Restart SillyTavern**: Completely close and reopen the application
- **Check console**: Press F12 and look for error messages in the console

### Toggle button doesn't appear
- **Verify extension is enabled**: Check the Extensions panel and make sure the toggle is ON
- **Clear browser cache**: Press Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
- **Check console for errors**: Press F12 and look in the Console tab
- **Refresh page**: Try hard refreshing with Ctrl+F5 (Cmd+Shift+R on Mac)

### Data not saving
- **Check write permissions**: Verify SillyTavern has permission to write to its data directory
- **Browser console errors**: Press F12 and check Console tab for storage-related errors
- **Try Export feature**: Use the Export button in Settings to manually backup data
- **Different browser**: Try using a different browser to rule out browser-specific issues

### Interface not responsive
- **Reload extension**: Disable and re-enable the extension in the Extensions panel
- **Clear extension data**: Use the "Reset All Data" button in Settings (warning: this deletes all progress)
- **Update SillyTavern**: Make sure you're running at least version 1.12.0

### AI detection not working
- **Verify extension is enabled**: Check Extensions panel
- **Increase sensitivity**: Go to Settings tab and change AI Detection Sensitivity to "High"
- **Use clear language**: Be explicit in roleplay (e.g., "I leveled up to level 5" instead of "I got stronger")
- **Check console**: Look for errors in browser console (F12)

## Verification

To verify the installation worked:

1. Enable the extension in SillyTavern Extensions panel
2. Look for the floating star button on your screen
3. Click it - the interface should slide in from the right
4. Navigate through all tabs to ensure they work:
   - Status (character stats)
   - Skills (skill list)
   - Inventory (items)
   - Quests (quest tracking)
   - Equipment (equipment slots)
   - Shop (item shop)
   - Tracker (location/time)
   - Settings (customization)

## Uninstallation

To remove the extension:

1. Disable it in the Extensions panel (toggle to OFF)
2. Delete the `solo-leveling-interface` folder from your extensions directory
3. Refresh SillyTavern (Ctrl+F5 or Cmd+R)

## Advanced Configuration

### Custom Themes
1. Open the extension interface
2. Go to Settings tab
3. Use the color pickers to customize:
   - Primary Color (deep purple by default)
   - Secondary Color (steel blue by default)
   - Accent Color (amber gold by default)
4. Click "Reset to Default" to restore original colors

### Mobile Button Position
- **On mobile devices**: The toggle button can be dragged to any position
- **Position is saved**: The button remembers its position between sessions
- **Reset position**: Disable and re-enable the extension to reset to default

### Data Management
- **Export Data**: Settings tab → Export Data (downloads JSON file)
- **Import Data**: Settings tab → Import Data (select JSON file)
- **Reset Data**: Settings tab → Reset All Data (requires double confirmation)

## Need Help?

- Check the main README.md for usage instructions and features
- Visit the SillyTavern Discord community
- Open an issue on GitHub
- Check SillyTavern documentation at https://docs.sillytavern.app/

---

**Happy adventuring! 🎮⚔️**
