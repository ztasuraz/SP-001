// ========================================
// THE EVERLASTING JOURNEY - CONFIGURATION
// ========================================
// All settings in one place for easy adjustment!

const CONFIG = {
    // ==================
    // SKY SETTINGS
    // ==================
    sky: {
        clouds: {
            count: 5,
            speed: { min: 40, max: 60 },  // seconds to cross screen
            topLimit: 20,  // % from top of viewport
            size: 30       // font-size in px
        },
        dragon: {
            enabled: true,
            cycleDuration: 60,  // seconds for one complete flight
            size: 40           // font-size in px
        }
    },

    // ==================
    // AREA DEFINITIONS
    // ==================
    // Each area is a DENSE texture-filled region
    areas: [
        {
            name: 'northern-forest',
            type: 'forest',
            center: { x: 15, y: 200 },
            radius: 150,
            symbolSpacing: 30,             // More spacing!
            icons: ['🌲', '🌳'],
            iconSize: 32,                  // Bigger & sharper!
            animation: 'sway',
            opacity: 0.8
        },
        {
            name: 'western-forest',
            type: 'forest',
            center: { x: 10, y: 450 },
            radius: 120,
            symbolSpacing: 30,
            icons: ['🌲', '🌳'],
            iconSize: 32,
            animation: 'sway',
            opacity: 0.8
        },
        {
            name: 'eastern-mountains',
            type: 'mountain',
            center: { x: 80, y: 650 },
            radius: 200,
            symbolSpacing: 30,
            icons: ['🏔️', '⛰️'],
            iconSize: 32,
            animation: 'none',
            opacity: 0.7
        },
        {
            name: 'southern-mountains',
            type: 'mountain',
            center: { x: 75, y: 900 },
            radius: 140,
            symbolSpacing: 30,
            icons: ['⛰️', '🏔️'],
            iconSize: 32,
            animation: 'none',
            opacity: 0.7
        },
        {
            name: 'fluffy-garden',
            type: 'garden',
            center: { x: 35, y: 480 },
            radius: 110,
            symbolSpacing: 27,
            icons: ['🌸', '🌺'],
            iconSize: 21,
            animation: 'none',
            opacity: 0.85
        },
        {
            name: 'queens-garden',
            type: 'garden',
            center: { x: 50, y: 1080 },
            radius: 140,
            symbolSpacing: 27,
            icons: ['🌺', '🌸'],
            iconSize: 21,
            animation: 'none',
            opacity: 0.85
        }
    ],

    // ==================
    // GRASS BASE TERRAIN
    // ==================
    grassTerrain: {
        enabled: true,
        symbols: ['˅', '⌄', '∨', 'v', '᎐'],
        symbolSpacing: 10,
        opacity: { min: 0.4, max: 0.6 },  // More contrast!
        fontSize: 15,                     // Bigger & sharper!
        color: 'rgba(107, 78, 61, 0.55)', // Darker
        excludeAreas: true,
        excludeRadius: 1.1
    },

    // ==================
    // DUST PARTICLES
    // ==================
    dust: {
        count: 60,
        size: 5,                         // px
        color: 'rgba(218, 165, 32, 0.6)', // Golden amber
        speed: { min: 15, max: 25 }      // seconds to fall
    },

    // ==================
    // BACKGROUND
    // ==================
    background: {
        type: 'css',                     // 'css' or 'image'
        imagePath: 'assets/paper-texture.jpg',
        cssEnabled: true
    },

    // ==================
    // CHARACTER
    // ==================
    character: {
        crown: '👑',
        snowflake: '❄️',
        walkSpeed: 2500,                 // ms per location
        idleSpeed: 2000,                 // ms per bob cycle
        size: { width: 50, height: 60 },
        crownSize: 28,                   // font-size
        snowflakeSize: 28
    },

    // ==================
    // LOCATION DISPLAY
    // ==================
    locationDisplay: {
        iconSize: 60,                    // Font-size of location icons
        nameSize: 20,                    // Font-size of location names
        markerSize: 60                   // Overall marker container
    },

    // ==================
    // ROAD SETTINGS
    // ==================
    road: {
        strokeWidth: 4,
        color: '#8b5a2b',
        opacity: 0.6,
        dashPattern: '12 6 3 6',         // Pattern D: long-short-long
        animationDuration: 1500          // ms
    },

    // ==================
    // MAP SETTINGS
    // ==================
    map: {
        minHeight: 1400,                 // px
        maxWidth: 800                    // px
    },

    // ==================
    // JOURNEY LOCATIONS
    // ==================
    locations: [
        {
            id: 0,
            title: "Home Sweet Home",
            icon: "🏡",
            isStart: true,
            x: 50,      // % from left
            y: 80       // px from top
        },
        {
            id: 1,
            title: "The Grand Court",
            message: [
                "The Traveler arrived at the Queen's court. Here, she was a figure of immense power, issuing commands with playful authority.",
                "It was a grand performance, but even in this game, the Traveler sensed that the Queen's sharp eyes saw him not just as a subordinate, but as someone... different."
            ],
            icon: "🏰",
            memoryPhoto: {
                enabled: true,
                imagePath: "assets/memories/toilet-throne.jpg",
                overlay: {
                    enabled: true,
                    type: "dusty-old"
                }
            },
            x: 65,
            y: 280
        },
        {
            id: 2,
            title: "The Wild Garden",
            message: [
                "Beyond the court lay the Queen's private garden. It was chaotic, wild, and bursting with unruly, vibrant life.",
                "Here, the Queen laughed freely, told unruly stories, and her sky was a whirlwind of unpredictable color. The Traveler realized this garden was more 'her' than the throne ever was."
            ],
            icon: "🌸",
            memoryPhoto: {
                enabled: true,
                imagePath: "assets/memories/fluffy-garden.jpg",
                overlay: {
                    enabled: true,
                    type: "vintage"
                }
            },
            x: 35,
            y: 480
        },
        {
            id: 3,
            title: "The Whispering Woods",
            message: [
                "Every kingdom has its shadows. The Traveler's path led to a dark forest, a place of old wounds and betrayals that still stung.",
                "Here, the Queen confessed her greatest fear: that all travelers eventually leave. Seeing her tremble, the Traveler made a solemn promise: 'Even if my path leads me away, I swear I will always find my way back to you.'"
            ],
            icon: "🚂",
            memoryPhoto: {
                enabled: true,
                imagePath: "assets/memories/land-of-36.jpg",
                overlay: {
                    enabled: true,
                    type: "torn-edges"
                }
            },
            x: 60,
            y: 680
        },
        {
            id: 4,
            title: "The Grotto of Glimmering Gifts",
            message: [
                "Promises are wind, but actions are stone. The Traveler knew he had to prove his words.",
                "He returned with treasures from the outside world: a cake that held the taste of a distant festival, and a shared map of stars that would never fade. They were proof that someone was thinking of the Queen."
            ],
            icon: "💎",
            memoryPhoto: {
                enabled: true,
                imagePath: "assets/memories/ceo-office.jpg",
                overlay: {
                    enabled: true,
                    type: "dusty-old"
                }
            },
            x: 40,
            y: 880
        },
        {
            id: 5,
            title: "The Queen's Sanctum",
            message: [
                "The Traveler finally reached the heart of the kingdom. He had seen her power, her humor, her pain, and her grace. He had kept his promise.",
                "Looking at the Queen, whose sky was now calm, he realized the old map was finished. The journey he set out on was complete. But what comes next is a story yet unwritten..."
            ],
            icon: "🌹",
            memoryPhoto: {
                enabled: true,
                imagePath: "assets/memories/queens-garden.jpg",
                overlay: {
                    enabled: false,
                    type: "none"
                }
            },
            x: 50,
            y: 1080,
            isFinale: false // This now leads to the final choice
        },
        {
            id: 6,
            title: "???",

            // =================================================================
            // FINALE: CHOOSE ONE OF THE TWO MESSAGE OPTIONS BELOW (PLAN A OR B)
            // =================================================================

            // --- OPTION 1: PLAN A (THE HOPEFUL INVITATION) ---
            message: [
                "The journey on this map is over.",
                "But I feel the real journey—the one I truly want to take—has only just begun.",
                "So I have to ask...",
                "Do we draw a new map, together?"
            ],

            // --- OPTION 2: PLAN B (THE RESPECTFUL GOODBYE) ---
            /*
            message: [
                "The journey on this map is over.",
                "Thank you for every step, every laugh, and every shared secret. I will cherish it always.",
                "But I think this is where my path ends.",
                "Goodbye, Tuyết Nhy."
            ],
            */

            icon: "❓",
            memoryPhoto: {
                enabled: false
            },
            x: 50,
            y: 1280,
            isBlankPage: true,
            isFinale: true // This is the new finale
        }
    ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
