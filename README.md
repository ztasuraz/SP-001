# 🗺️ The Everlasting Journey

An interactive medieval treasure map celebrating Vietnamese Women's Day (20/10) for Princess Tuyết Nhi.

## 📁 Project Structure

```
SP-001/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Core logic and algorithms
├── config.js           # ⚙️ CONFIGURATION FILE (edit this!)
└── README.md           # This file
```

## 🎮 Features

### ✨ Interactive Elements
- **Character Movement**: 👑❄️ walks along the journey path
- **6 Locations**: Home + 5 adventure stops with memories
- **Event Panels**: Story cards that slide in from the right
- **Grand Finale**: Special overlay for the final message

### 🌍 Living Environment
- **Sky Creatures**: Clouds drifting slowly, dragon flying occasionally
- **Grass Terrain**: Base layer covering the entire map
- **Area Decorations**: Forests, mountains, and flower gardens
- **Dust Particles**: Prominent golden particles falling

### 🎨 Visual Design
- **Aged Paper Background**: Brown-yellow parchment with worn edges
- **Medieval Atmosphere**: Gothic fonts, spinning compass
- **No Horizontal Scroll**: Properly contained within viewport
- **Responsive**: Works on desktop and mobile

## ⚙️ Easy Customization via `config.js`

### Change Sky Settings
```javascript
sky: {
    clouds: {
        count: 5,              // Number of clouds
        speed: { min: 40, max: 60 },  // Seconds to cross screen
    },
    dragon: {
        enabled: true,         // Show/hide dragon
        cycleDuration: 60,     // Flight cycle duration
    }
}
```

### Add/Modify Areas
```javascript
areas: [
    {
        name: 'my-forest',
        type: 'forest',
        center: { x: 20, y: 300 },  // x in %, y in px
        radius: 150,                 // Area size
        density: 0.8,                // Icons per 100px²
        icons: ['🌲', '🌳'],         // Icons to use
        iconSize: 35,                // Icon size in px
    }
    // Add more areas...
]
```

### Adjust Grass Coverage
```javascript
grassTerrain: {
    enabled: true,
    symbols: ['˅', '⌄', '∨'],
    density: 1.2,                // Higher = more grass
    opacity: { min: 0.3, max: 0.5 },
    fontSize: 14,
}
```

### Modify Dust Particles
```javascript
dust: {
    count: 60,                   // Number of particles
    size: 5,                     // Size in px
    color: 'rgba(218, 165, 32, 0.6)',  // Golden amber
    speed: { min: 15, max: 25 }  // Fall speed
}
```

### Switch Background Type
```javascript
background: {
    type: 'css',  // or 'image'
    imagePath: 'assets/paper-texture.jpg',  // If using image
}
```

To use an actual paper image:
1. Place your image in `assets/paper-texture.jpg`
2. Change `type: 'css'` to `type: 'image'`

### Update Journey Locations
```javascript
locations: [
    {
        id: 1,
        title: "Location Name",
        message: "Your message here...",
        icon: "🏰",
        x: 65,    // % from left
        y: 280    // px from top
    }
    // Modify existing or add new locations...
]
```

## 🚀 Quick Start

### Local Development
1. **Open the map**: Simply open `index.html` in a web browser
2. **Accept the quest**: Click "Accept Quest" on the initial scroll
3. **Journey begins**: Character appears at Home Sweet Home
4. **Click locations**: Click glowing locations to move character
5. **Read memories**: Event panel opens automatically after arrival
6. **Continue journey**: Next location appears after closing event
7. **Reach finale**: Special overlay at the Queen's Garden

## 🌐 Deploy to GitHub Pages

### Step 1: Initialize Git Repository

```bash
# Navigate to project directory
cd /path/to/SP-001

# Initialize git (if not already done)
git init

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit: The Everlasting Journey"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com) and log in
2. Click the **+** icon → **New repository**
3. Repository settings:
   - **Repository name**: `SP-001`
   - **Visibility**: Private ✅
   - **Do NOT** initialize with README (you already have one)
4. Click **Create repository**

### Step 3: Push to GitHub

```bash
# Add remote repository (replace 'Poilie' with your username)
git remote add origin https://github.com/Poilie/SP-001.git

# Rename branch to main (if needed)
git branch -M main

# Push code to GitHub
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section (left sidebar)
4. Under **Source**:
   - Branch: Select `main`
   - Folder: Select `/ (root)`
5. Click **Save**
6. Wait 1-2 minutes for deployment

### Step 5: Access Your Site

Your site will be live at:
```
https://poilie.github.io/SP-001/
```

**Note**: Private repositories can still use GitHub Pages, but only you (and collaborators) can view the code. The website itself is publicly accessible.

### Adding Memory Photos

To add photos to your memories:

1. **Create memories folder**:
```bash
mkdir -p assets/memories
```

2. **Add your photos**:
```
assets/memories/
├── toilet-throne.jpg
├── fluffy-garden.jpg
├── land-of-36.jpg
├── ceo-office.jpg
└── queens-garden.jpg
```

3. **Enable photos in `config.js`**:
```javascript
{
    id: 1,
    title: "The Toilet Throne",
    message: [
        "First line of memory...",
        "Second line of memory..."
    ],
    icon: "🏰",
    memoryPhoto: {
        enabled: true,  // ← Change to true
        imagePath: "assets/memories/toilet-throne.jpg",
        overlay: {
            enabled: true,
            type: "dusty-old"  // Options: "dusty-old", "vintage", "torn-edges", "none"
        }
    },
    x: 65,
    y: 280
}
```

4. **Commit and push changes**:
```bash
git add .
git commit -m "Add memory photos"
git push
```

Site updates automatically in 1-2 minutes!

### Updating Your Site

After making changes:

```bash
# Stage your changes
git add .

# Commit with a message
git commit -m "Updated messages and photos"

# Push to GitHub
git push

# Your site will auto-update in 1-2 minutes
```

### Troubleshooting

**Issue**: Site shows 404 error
- **Solution**: Wait 2-3 minutes after enabling Pages, then hard refresh (Ctrl+Shift+R)

**Issue**: Images not loading
- **Solution**: Check file paths are relative (e.g., `assets/memories/photo.jpg`, not `/assets/...`)

**Issue**: Changes not appearing
- **Solution**: Clear browser cache or open in incognito mode

**Issue**: Git authentication error
- **Solution**: Use Personal Access Token instead of password
  - Go to GitHub Settings → Developer Settings → Personal Access Tokens
  - Generate new token with `repo` scope
  - Use token as password when prompted

### Testing Locally Before Pushing

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js (if installed)
npx http-server

# Then open: http://localhost:8000
```

## 🎯 Dynamic Systems

### Area Filling Algorithm
- Uses **Poisson disk sampling** for natural distribution
- Icons are evenly spaced but randomly placed
- Density parameter controls icon count automatically
- No fixed numbers - scales with area size!

### Grass Terrain Algorithm
- Fills entire map with semi-regular grid
- Excludes dense areas (forests, mountains)
- Random offsets create natural appearance
- Density adjusts coverage automatically

## 🎨 Customization Examples

### Add a Desert Area
```javascript
{
    name: 'southern-desert',
    type: 'desert',
    center: { x: 70, y: 800 },
    radius: 180,
    density: 0.4,
    icons: ['🏜️', '🌵', '🦂'],
    iconSize: 30,
}
```

### Make Sky More Calm
```javascript
sky: {
    clouds: {
        count: 3,              // Fewer clouds
        speed: { min: 60, max: 90 },  // Slower
    }
}
```

### Increase Grass Coverage
```javascript
grassTerrain: {
    density: 2.0,              // Double the grass!
    fontSize: 16,              // Larger symbols
    opacity: { min: 0.4, max: 0.6 },  // More visible
}
```

## 📱 Browser Support

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## 🎭 Technical Details

- **Pure HTML/CSS/JavaScript** - No frameworks needed
- **Single page application** - Everything in one view
- **Responsive design** - Works on all screen sizes
- **No external dependencies** - Self-contained (except fonts)
- **Modular structure** - Easy to maintain and extend

## 💝 Perfect For

- Vietnamese Women's Day (20/10) greetings
- Birthday celebrations
- Anniversary messages
- Friendship tributes
- Any special occasion!

---

**Created with ⚔️ by a Medieval Sage for Princess Tuyết Nhi 👑❄️**
