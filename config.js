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
            title: "36+1",
            icon: "🏡",
            isStart: true,
            x: 50,      // % from left
            y: 80       // px from top
        },
        {
            id: 1,
            title: "Trời mây ẩn mình",
            message: [
                "Người ta kể rằng, trong một xưởng vẽ ẩn mình giữa những tầng mây, có một Nữ Họa Sĩ nọ, người có thể vẽ những bức tranh không tưởng.",
                "Cô, với chỉ những ánh sao và niềm đam mê của mình, đã thổi hồn cho những nhân vật huyền thoại, mang họ đến với thế gian để mọi người cùng chiêm ngưỡng...", 
            ],
            icon: "🌌",
            memoryPhoto: {
                enabled: true,
                imagePaths: ["assets/LOC-1.jpg", "assets/IMG1.jpg"],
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
            title: "Dưới bầu trời sao",
            message: [
                "Mỗi khi cô vẽ, nghệ thuật của cô mang lại niềm vui cho vô số người xem từ bên dưới.",
                "Với từng ánh sao, cô dùng hết tâm huyết của mình để vẽ lên bầu trời, biến cả những ngày buồn nhất của mọi người trở thành ngày vui - như một Sứ giả của Nụ cười."
            ],
            icon: "✨",
            memoryPhoto: {
                enabled: true,
                imagePaths: ["assets/LOC-2.jpg", "assets/IMG2.jpg"],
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
            title: "Trời vắng sao",
            message: [
                "Nhưng vẽ cho cả thế gian, cũng có nghĩa là cho đi một phần của chính mình. Càng mang lại nhiều niềm vui, trời sao kia cũng dần vắng bóng những ánh sao...",
                "Có những ngày, cô thức dậy và thấy bảng màu đã cạn kiệt. Vào những ngày đó, trời sao kia cũng tĩnh lặng, nghỉ ngơi để cô tìm lại sắc màu từ trong giấc mơ...",
            ],
            icon: "🌙",
            memoryPhoto: {
                enabled: true,
                imagePaths: ["assets/LOC-3.jpg", "assets/IMG3.jpg"],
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
            title: "Trời mưa lặng",
            message: [
                // "Promises are wind, but actions are stone. The Traveler knew he had to prove his words.",
                "Những người đã từng chiêm ngưỡng bầu trời sao ấy, cũng đã nhận ra sự thay đổi của bầu trời sao. Họ nhận ra, ngay cả ngôi sao sáng nhất cũng cần biết rằng ánh sao của nó đang được trân trọng.",
                "Vậy nên, họ viết và viết và viết; viết để ánh sao biết vẫn còn người cần đến nó, viết để Nữ hoạ sĩ biết cô không hề cô đơn...",
            ],
            icon: "🌧️",
            memoryPhoto: {
                enabled: true,
                imagePaths: ["assets/LOC-4.jpg", "assets/IMG4.png"],
                overlay: {
                    enabled: true,
                    type: "dusty-old"
                }
            },
            x: 50,
            y: 880
        },
        {
            id: 5,
            title: "Trời rực sao",
            message: [
                "Mây tan, cũng là lúc Nữ hoạ sĩ trở lại. Cô lại bắt đầu vẽ, song lần này là với những sắc màu rực rỡ và sâu lắng hơn bao giờ hết.",
                "Trời sao mới của cô rực rỡ hơn bao giờ hết, song cũng thật tĩnh lặng. Nhưng, đó là một tuyệt tác của niềm vui bình yên, đẹp hơn bất kỳ cơn bão tiếng cười nào..",
            ],
            icon: "🌠",
            memoryPhoto: {
                enabled: true,
                imagePaths: ["assets/LOC-5.jpg", "assets/IMG5.jpg"],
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
                "Hehe, lan man thế đủ rồi nhỉ :P",
                "Nhân ngày lễ 20-10 sắp tới, tôi muốn gửi đến Nhy một chút gì đó thật đặc biệt, dù nhỏ bé thôi nhưng từ tận đáy lòng.",
                "Con vợ đã vất vả rất nhiều để mang lại hạnh phúc cho người khác rồi, nên hôm nay là ngày mà con vợ xứng đáng được nhận lại gấp đôi, gấp ba, gấp bội lần sự hạnh phúc nhee.",
                "Chúc con vợ một ngày 20-10 thật nhiều niềm vui, chúc cho Sứ giả của Nụ cười của tôi luôn rạng rỡ, tươi vui như những đóa hoa này ^^",
            ],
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
