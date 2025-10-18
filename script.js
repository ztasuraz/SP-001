// ========================================
// THE EVERLASTING JOURNEY - SCRIPT
// ========================================

// ==================
// STATE MANAGEMENT
// ==================
let currentLocation = 0;
let isMoving = false;

// ==================
// INITIALIZATION
// ==================
window.addEventListener('load', () => {
    applyBackground();
    createDustParticles();
});

// ==================
// BACKGROUND MANAGEMENT
// ==================
function applyBackground() {
    const bg = document.querySelector('.parchment-bg');
    if (CONFIG.background.type === 'image') {
        bg.classList.add('use-image');
    } else {
        bg.classList.remove('use-image');
    }
}

// ==================
// DUST PARTICLES
// ==================
function createDustParticles() {
    const container = document.getElementById('dustContainer');
    const config = CONFIG.dust;
    
    for (let i = 0; i < config.count; i++) {
        setTimeout(() => {
            const dust = document.createElement('div');
            dust.className = 'dust-particle';
            dust.style.left = Math.random() * 100 + '%';
            dust.style.width = config.size + 'px';
            dust.style.height = config.size + 'px';
            dust.style.background = config.color;
            dust.style.animationDuration = (Math.random() * (config.speed.max - config.speed.min) + config.speed.min) + 's';
            dust.style.animationDelay = Math.random() * 5 + 's';
            container.appendChild(dust);
        }, i * 50);
    }
}

// ==================
// QUEST ACCEPTANCE
// ==================
function acceptQuest() {
    const questScroll = document.getElementById('questScroll');
    const mapContainer = document.getElementById('mapContainer');
    
    questScroll.classList.add('hidden');
    
    setTimeout(() => {
        questScroll.style.display = 'none';
        mapContainer.classList.add('visible');
        setTimeout(() => {
            initializeMap();
            const bgMusic = document.getElementById('bgMusic');
            if (bgMusic) {
                bgMusic.volume = 0.5; // Set default volume to 50%
                bgMusic.play().catch(e => console.log("Autoplay prevented:", e)); // Attempt to play music
            }
        }, 800);
    }, 500);
}

// ==================
// MAP INITIALIZATION
// ==================
function initializeMap() {
    addSkyCreatures();
    addGrassTerrain();
    addAreaDecorations();
    showLocation(0);
    // Auto-show first real location after a delay
    setTimeout(() => showLocation(1), 2000);
}

// ==================
// SKY CREATURES
// ==================
function addSkyCreatures() {
    const skyConfig = CONFIG.sky;
    
    // Add clouds
    for (let i = 0; i < skyConfig.clouds.count; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'decoration-cloud';
        cloud.textContent = '☁️';
        cloud.style.fontSize = skyConfig.clouds.size + 'px';
        cloud.style.top = (Math.random() * skyConfig.clouds.topLimit) + '%';
        cloud.style.left = (Math.random() * 100) + '%';
        cloud.style.animationDuration = (Math.random() * (skyConfig.clouds.speed.max - skyConfig.clouds.speed.min) + skyConfig.clouds.speed.min) + 's';
        cloud.style.animationDelay = (Math.random() * 20) + 's';
        document.body.appendChild(cloud);
    }
    
    // Add dragon if enabled
    if (skyConfig.dragon.enabled) {
        const dragon = document.createElement('div');
        dragon.className = 'decoration-dragon';
        dragon.textContent = '🐉';
        dragon.style.fontSize = skyConfig.dragon.size + 'px';
        dragon.style.top = '15%';
        dragon.style.animationDuration = skyConfig.dragon.cycleDuration + 's';
        document.body.appendChild(dragon);
    }
}

// ==================
// GRASS TERRAIN FILLING
// ==================
function addGrassTerrain() {
    const grassConfig = CONFIG.grassTerrain;
    if (!grassConfig.enabled) return;
    
    const path = document.getElementById('journeyPath');
    const mapHeight = CONFIG.map.minHeight;
    const mapWidth = 800;
    const spacing = grassConfig.symbolSpacing;
    
    // Create excluded areas list
    const excludedAreas = CONFIG.areas.map(area => ({
        x: area.center.x,
        y: area.center.y,
        radius: area.radius * grassConfig.excludeRadius
    }));
    
    // Fill map with DENSE grass grid
    for (let y = 50; y < mapHeight; y += spacing) {
        for (let x = 0; x < mapWidth; x += spacing) {
            
            const xPercent = (x / mapWidth) * 100;
            
            // Check if inside excluded area
            if (grassConfig.excludeAreas && isInsideExcludedArea(xPercent, y, excludedAreas)) {
                continue;
            }
            
            // Add tiny random offset for natural texture
            const offsetX = (Math.random() - 0.5) * spacing * 0.2;
            const offsetY = (Math.random() - 0.5) * spacing * 0.2;
            
            const grass = document.createElement('div');
            grass.className = 'grass-symbol';
            grass.textContent = grassConfig.symbols[Math.floor(Math.random() * grassConfig.symbols.length)];
            grass.style.left = (xPercent + (offsetX / mapWidth * 100)) + '%';
            grass.style.top = (y + offsetY) + 'px';
            grass.style.fontSize = grassConfig.fontSize + 'px';
            grass.style.color = grassConfig.color;
            grass.style.opacity = grassConfig.opacity.min + Math.random() * (grassConfig.opacity.max - grassConfig.opacity.min);
            
            path.appendChild(grass);
        }
    }
}

function isInsideExcludedArea(x, y, excludedAreas) {
    // x is in %, y is in px
    const mapWidth = 800; // CONFIG.map.maxWidth
    const xPx = (x / 100) * mapWidth;
    
    for (const area of excludedAreas) {
        const areaCenterX = (area.x / 100) * mapWidth;
        const dx = xPx - areaCenterX;
        const dy = y - area.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < area.radius) {
            return true;
        }
    }
    return false;
}

// ==================
// AREA DECORATIONS (Dynamic Filling)
// ==================
function addAreaDecorations() {
    const path = document.getElementById('journeyPath');
    
    CONFIG.areas.forEach(areaConfig => {
        const placements = fillArea(areaConfig);
        
        placements.forEach(placement => {
            const el = document.createElement('div');
            el.className = 'map-decoration decoration-' + areaConfig.type;
            el.textContent = placement.icon;
            el.style.fontSize = areaConfig.iconSize + 'px';
            el.style.left = placement.x + '%';
            el.style.top = placement.y + 'px';
            path.appendChild(el);
        });
    });
}

// ==================
// DENSE AREA FILLING ALGORITHM
// ==================
function fillArea(areaConfig) {
    const { center, radius, symbolSpacing, icons, iconSize } = areaConfig;
    const placements = [];
    const mapWidth = 800;
    
    // Convert center to pixels
    const centerXPx = (center.x / 100) * mapWidth;
    const centerYPx = center.y;
    
    // Create DENSE grid within IRREGULAR organic area
    const spacing = symbolSpacing;
    
    // Fill area with tight grid
    for (let y = centerYPx - radius; y <= centerYPx + radius; y += spacing) {
        for (let x = centerXPx - radius; x <= centerXPx + radius; x += spacing) {
            
            // Calculate distance and angle from center
            const dx = x - centerXPx;
            const dy = y - centerYPx;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const angle = Math.atan2(dy, dx);
            
            // ORGANIC BOUNDARY: Vary radius based on angle with pseudo-Perlin noise
            const noiseScale = 8; // Number of lobes/bumps
            const variation = 0.3; // 30% variation in radius
            
            // Create organic variation using multiple sine waves
            const noise1 = Math.sin(angle * noiseScale) * 0.5;
            const noise2 = Math.sin(angle * noiseScale * 0.7 + 2.5) * 0.3;
            const noise3 = Math.sin(angle * noiseScale * 1.3 + 1.2) * 0.2;
            const totalNoise = (noise1 + noise2 + noise3);
            
            // Calculate irregular boundary
            const radiusVariation = 1 + (totalNoise * variation);
            const irregularRadius = radius * radiusVariation;
            
            if (distance <= irregularRadius) {
                // Add slight random offset for organic look
                const offsetX = (Math.random() - 0.5) * spacing * 0.3;
                const offsetY = (Math.random() - 0.5) * spacing * 0.3;
                
                const finalX = x + offsetX;
                const finalY = y + offsetY;
                const xPercent = (finalX / mapWidth) * 100;
                
                if (xPercent >= 0 && xPercent <= 100 && finalY >= 0) {
                    placements.push({
                        x: xPercent,
                        y: finalY,
                        icon: icons[Math.floor(Math.random() * icons.length)]
                    });
                }
            }
        }
    }
    
    return placements;
}

// ==================
// LOCATION MANAGEMENT
// ==================
function showLocation(index) {
    if (index >= CONFIG.locations.length) return;
    
    const location = CONFIG.locations[index];
    const path = document.getElementById('journeyPath');
    const character = document.getElementById('character');
    
    // Position character at start location
    if (index === 0) {
        character.style.left = location.x + '%';
        character.style.top = location.y + 'px';
        character.style.width = CONFIG.character.size.width + 'px';
        character.style.height = CONFIG.character.size.height + 'px';
    }
    
    // NEW ANIMATION ORDER: Road first, then location
    if (index > 0) {
        // Draw road from previous location FIRST
        drawRoadSegment(index - 1, index);
        
        // THEN show location after road animation completes
        setTimeout(() => {
            createAndShowLocation(index, location, path);
        }, CONFIG.road.animationDuration + 300); // Wait for road + small buffer
    } else {
        // First location: show immediately (no road to draw)
        createAndShowLocation(index, location, path);
    }
}

// Helper function to create and display location marker
function createAndShowLocation(index, location, path) {
    const locationDiv = document.createElement('div');
    locationDiv.className = 'location-container';
    locationDiv.id = 'location-' + index;
    locationDiv.style.left = location.x + '%';
    locationDiv.style.top = location.y + 'px';
    locationDiv.innerHTML = `
        <div class="location-marker ${!location.isStart ? 'clickable' : ''}" onclick="onLocationClick(${index})">
            <div class="location-icon">${location.icon}</div>
        </div>
        <div class="location-name">${location.title}</div>
    `;
    
    path.appendChild(locationDiv);
    
    setTimeout(() => {
        locationDiv.classList.add('visible');
        
        if (!location.isStart && index === currentLocation + 1) {
            setTimeout(() => {
                locationDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 500);
        }
    }, 300);
}

// ==================
// ROAD DRAWING
// ==================
function drawRoadSegment(fromIndex, toIndex) {
    const fromLoc = CONFIG.locations[fromIndex];
    const toLoc = CONFIG.locations[toIndex];
    const svg = document.getElementById('roadSvg');
    
    // MATHEMATICAL APPROACH: Calculate icon centers from CONFIG coordinates
    // Location structure:
    // .location-container (at CONFIG x%, y px)
    //   └─ .location-marker (markerSize x markerSize, centered by flexbox)
    //       └─ .location-icon (iconSize font-size, centered in marker)
    
    const mapWidth = 800; // SVG width
    const markerSize = CONFIG.locationDisplay.markerSize; // 60px
    
    // Convert percentage to pixels and find center of marker
    const x1 = (fromLoc.x / 100) * mapWidth + (markerSize);
    const y1 = fromLoc.y + (markerSize / 2);
    const x2 = (toLoc.x / 100) * mapWidth + (markerSize);
    const y2 = toLoc.y + (markerSize / 2);
    
    // Create curved path using quadratic bezier
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    
    // Add curve based on direction
    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Control point offset (creates the curve)
    const curveOffset = distance * 0.2;
    const controlX = midX + (dy / distance) * curveOffset;
    const controlY = midY - (dx / distance) * curveOffset;
    
    // Create path element
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const pathData = `M ${x1} ${y1} Q ${controlX} ${controlY} ${x2} ${y2}`;
    path.setAttribute('d', pathData);
    path.classList.add('road-segment');
    
    // Apply road config
    path.style.stroke = CONFIG.road.color;
    path.style.strokeWidth = CONFIG.road.strokeWidth;
    path.style.opacity = CONFIG.road.opacity;
    
    svg.appendChild(path);
    
    // Calculate actual path length for animation
    const pathLength = path.getTotalLength();
    path.style.strokeDasharray = pathLength;
    path.style.strokeDashoffset = pathLength;
    
    // Trigger animation
    setTimeout(() => {
        path.classList.add('draw');
        
        // After animation completes, switch to dashed pattern
        setTimeout(() => {
            path.style.strokeDasharray = CONFIG.road.dashPattern;
            path.style.strokeDashoffset = '0';
        }, CONFIG.road.animationDuration);
    }, 50);
}

function onLocationClick(index) {
    if (isMoving || index !== currentLocation + 1) return;
    
    const marker = event.currentTarget;
    marker.classList.remove('clickable');
    
    moveCharacterTo(index);
}

// ==================
// CHARACTER MOVEMENT
// ==================
function moveCharacterTo(index) {
    isMoving = true;
    const location = CONFIG.locations[index];
    const character = document.getElementById('character');
    
    character.classList.remove('idle');
    character.classList.add('walking');
    
    const startX = parseFloat(character.style.left);
    const startY = parseFloat(character.style.top);
    const endX = location.x;
    const endY = location.y;
    
    const duration = CONFIG.character.walkSpeed;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease in-out
        const eased = progress < 0.5 
            ? 2 * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        
        const currentX = startX + (endX - startX) * eased;
        const currentY = startY + (endY - startY) * eased;
        
        character.style.left = currentX + '%';
        character.style.top = currentY + 'px';
        
        // Smooth camera follow
        const charElement = character.getBoundingClientRect();
        const targetScroll = window.scrollY + charElement.top - window.innerHeight / 2;
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            character.classList.remove('walking');
            character.classList.add('idle');
            isMoving = false;
            currentLocation = index;
            
            if (location.isFinale) {
                triggerFinale(location);
            } else {
                setTimeout(() => openEvent(index), 500);
            }
            
            // Show next location
            if (index < CONFIG.locations.length - 1) {
                setTimeout(() => showLocation(index + 1), 1500);
            }
        }
    }
    
    animate();
}

// ==================
// EVENT PANEL
// ==================
function openEvent(index) {
    const location = CONFIG.locations[index];
    const panel = document.getElementById('eventPanel');
    const photoContainer = document.getElementById('memoryPhotoContainer');
    const photoImg1 = document.getElementById('memoryPhoto1');
    const photoImg2 = document.getElementById('memoryPhoto2');
    const photoOverlay = document.getElementById('photoOverlay');
    const eventFrame = document.getElementById('eventImage');
    const pinTopLeft = document.querySelector('#memoryPhotoContainer .pin-top-left');
    const pinTopRight = document.querySelector('#memoryPhotoContainer .pin-top-right');
    
    // Check if this is the blank page location
    if (location.isBlankPage) {
        panel.classList.add('blank-page');
    } else {
        panel.classList.remove('blank-page');
    }
    
    // Set title
    document.getElementById('eventTitle').textContent = location.title;
    
    // Clear text
    const textEl = document.getElementById('eventText');
    const waxSeal = document.querySelector('.wax-seal'); // Get wax seal reference
    textEl.innerHTML = '';
    
    // Handle memory photo(s) or fallback to icon
    if (location.memoryPhoto && location.memoryPhoto.enabled && location.memoryPhoto.imagePaths && location.memoryPhoto.imagePaths.length > 0) {
        eventFrame.style.display = 'none';
        photoContainer.style.display = 'block';

        // Reset images, animations, and pins
        if (photoImg1) {
            photoImg1.style.display = 'none';
            photoImg1.style.animation = 'none';
            photoImg1.src = '';
        }
        if (photoImg2) {
            photoImg2.style.display = 'none';
            photoImg2.style.animation = 'none';
            photoImg2.src = '';
        }
        if (pinTopLeft) pinTopLeft.style.display = 'none';
        if (pinTopRight) pinTopRight.style.display = 'none';


        if (location.memoryPhoto.imagePaths.length === 1) {
            if (photoImg1) {
                photoImg1.src = location.memoryPhoto.imagePaths[0];
                photoImg1.style.display = 'block';
                photoImg1.style.animation = 'photoFloat1 2s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards';
            }
            if (pinTopLeft) pinTopLeft.style.display = 'block'; // Show only one pin for single image
        } else if (location.memoryPhoto.imagePaths.length >= 2) {
            if (photoImg1) {
                photoImg1.src = location.memoryPhoto.imagePaths[0];
                photoImg1.style.display = 'block';
                photoImg1.style.animation = 'photoFloat1 2s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards';
            }
            if (photoImg2) {
                photoImg2.src = location.memoryPhoto.imagePaths[1];
                photoImg2.style.display = 'block';
                photoImg2.style.animation = 'photoFloat2 2s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.2s forwards'; // Staggered animation
            }
            if (pinTopLeft) pinTopLeft.style.display = 'block'; // Show both pins for two images
            if (pinTopRight) pinTopRight.style.display = 'block';
        }
        
        // Apply overlay
        if (location.memoryPhoto.overlay && location.memoryPhoto.overlay.enabled) {
            photoOverlay.className = 'photo-overlay overlay-' + location.memoryPhoto.overlay.type;
            photoOverlay.style.display = 'block';
        } else {
            photoOverlay.style.display = 'none';
        }
    } else {
        // Show icon frame, hide photo container (unless blank page)
        photoContainer.style.display = 'none';
        if (!location.isBlankPage) {
            eventFrame.style.display = 'flex';
            eventFrame.textContent = location.icon;
        } else {
            eventFrame.style.display = 'none';
        }
    }
    
    // Open panel
    panel.classList.add('active');
    
    // Type out message
    setTimeout(() => {
        typeWriterMultiLine(location.message, textEl, waxSeal); // Pass waxSeal to typeWriterMultiLine
        
        // If blank page, trigger white light after message completes
        if (location.isBlankPage) {
            const messageLength = location.message.join('').length;
            const typeDelay = messageLength * 30 + 2000; // typing time + 2s pause
            setTimeout(() => {
                triggerWhiteLightTransition(location.videoRedirect);
            }, typeDelay);
        }
    }, 300);
}

function typeWriterMultiLine(messageLines, element, waxSealElement, callback) { // Added callback parameter
    // Handle both array (multi-line) and string (single-line) messages
    const lines = Array.isArray(messageLines) ? messageLines : [messageLines];
    let currentLine = 0;
    let currentChar = 0;
    
    function typeNextChar() {
        if (currentLine >= lines.length) {
            // All text finished
            if (waxSealElement) {
                setTimeout(() => {
                    waxSealElement.style.opacity = '1';
                    waxSealElement.style.pointerEvents = 'auto';
                }, 500); // Small delay after text finishes for wax seal
            }
            if (callback) {
                callback(); // Execute callback immediately for finale submessage/button
            }
            return;
        }
        
        const line = lines[currentLine];
        
        if (currentChar < line.length) {
            // Add character
            if (currentChar === 0 && currentLine > 0) {
                // Add paragraph break before new line (except first)
                element.innerHTML += '<br><br>';
            }
            
            // Create span for current line if first character
            if (currentChar === 0) {
                const span = document.createElement('span');
                span.className = 'message-line';
                element.appendChild(span);
            }
            
            // Add character to last span
            const lastSpan = element.querySelector('.message-line:last-child');
            lastSpan.textContent += line.charAt(currentChar);
            
            currentChar++;
            setTimeout(typeNextChar, 30);
        } else {
            // Move to next line
            currentLine++;
            currentChar = 0;
            setTimeout(typeNextChar, 30);
        }
    }
    
    typeNextChar();
}

function closeEvent() {
    const panel = document.getElementById('eventPanel');
    const photoContainer = document.getElementById('memoryPhotoContainer');
    
    panel.classList.remove('active');
    
    // Reset photo container for next time
    setTimeout(() => {
        photoContainer.style.display = 'none';
    }, 600);
}

// ==================
// WHITE LIGHT TRANSITION
// ==================
function triggerWhiteLightTransition(videoUrl) {
    // Create white light overlay
    const lightOverlay = document.createElement('div');
    lightOverlay.id = 'whiteLightOverlay';
    lightOverlay.className = 'white-light-overlay';
    document.body.appendChild(lightOverlay);
    
    // Trigger expansion animation
    setTimeout(() => {
        lightOverlay.classList.add('expanding');
    }, 100);
    
    // Redirect to video after animation completes
    setTimeout(() => {
        window.location.href = videoUrl;
    }, 4500);
}

// ==================
// FINALE
// ==================
function triggerFinale(finalLocation) {
    const finaleOverlay = document.getElementById('finaleOverlay');
    const finaleMessage = document.getElementById('finaleMessage');
    const finaleSubmessage = document.querySelector('#finaleOverlay .finale-submessage');

    // Initially hide submessage
    if (finaleSubmessage) finaleSubmessage.style.opacity = '0';
    
    // Handle multi-line or single-line message
    const messageLines = Array.isArray(finalLocation.message) ? finalLocation.message : [finalLocation.message];
    finaleMessage.innerHTML = ''; // Clear content for typing animation
    
    finaleOverlay.classList.add('active');
    
    // Type out the finale message
    setTimeout(() => {
        typeWriterMultiLine(messageLines, finaleMessage, null, () => { // Pass null for waxSealElement, use callback for submessage
            // After finale message finishes typing, show submessage
            if (finaleSubmessage) {
                finaleSubmessage.style.transition = 'opacity 1s ease-in';
                finaleSubmessage.style.opacity = '1';
            }
        });
    }, 500); // Small delay before typing starts

    // Removed window.closeFinale override as there is no replay button.
    // The finale overlay will remain active until the user closes the tab.
}

// ==================
// MUSIC CONTROL
// ==================
function toggleMusic() {
    const music = document.getElementById('bgMusic');
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}
