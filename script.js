/**
 * Demonté Walker Portfolio
 * Interactive functionality
 */

// Project data for modals
const projectData = {
    visualizer: {
        title: "Visualizer",
        subtitle: "Web App",
        role: "Creator / Mobile Developer / Web Developer / UI/UX Designer",
        timeline: "January 2025 → December 2026",
        tools: "API, CSS, Figma, Github, HTML, JS, Swift, Xcode",
        link: "https://visualizerwebsite.com",
        page: "projects/visualizer.html",
        summary: "The development of the Visualizer Website aimed to transform complex audio data into an engaging, interactive experience using visual effects. The project focused on designing an immersive platform that presents visual data intuitively, blending modern aesthetics with robust functionality. This project was made specifically for music enthusiast of all kinds to be able to enjoy their personal favorite music in a refreshing new way.",
        problem: "Users often struggle with finding the optimal way for them to enjoy music while having a visualizer tied to it, many options were either outdated or too complicated for the average user.",
        solution: "The solution was to develop a dynamic website that utilizes modern UI elements and interactive design features to transform data into visually digestible and engaging formats. The website offers interactive effects, animations, and intuitive navigation to help users explore and understand data effortlessly.",
        learned: "This project provided valuable insights into creating a user-centered design working with audio visualization. The experience helped the gain the value of iterative development and real user feedback in creating a product that is both functional and aesthetically engaging."
    },
    coralgala: {
        title: "Coral Gala",
        subtitle: "Web App",
        role: "Web Developer / UI/UX Designer",
        timeline: "June 23, 2025 → November 2026",
        tools: "API, CSS, Figma, Github, HTML, JS, Xcode",
        link: "https://coralgala.live",
        page: "projects/coralgala.html",
        summary: "Coral Gala is a virtual fish tank experience built as a live, browser-based aquarium that users can interact with in real time. Designed with playful animation, atmospheric sounds, and multiplayer persistence, the site blends nostalgia with modern web interactivity, serving as both a digital toy and a social experiment.",
        problem: "Despite the popularity of ambient apps and screensavers, most virtual fish tanks are static, single-user, or tied to outdated software. There's a gap in fun, lightweight web-based experiences that users can visit casually and still return to often.",
        solution: "The solution was to develop Coral Gala as a real-time fish tank website where users can add fish, customize them, and watch them swim in a shared environment. Fish movement is animated using JavaScript, and persistent data is stored via Firebase.",
        learned: "Coral Gala taught me how to blend ambient design with multiplayer systems. I learned the power of shared digital spaces and how to give users just enough control to make them feel connected."
    },
    oldyorktimes: {
        title: "The Pulp",
        subtitle: "Publication Website",
        role: "Founder / UI/UX Designer / Web Developer",
        timeline: "June 10, 2024 → September 28, 2025",
        tools: "CSS, HTML, JS, Webflow",
        link: "https://oldyorktimes.com",
        page: "projects/oldyorktimes.html",
        summary: "The development of The Pulp was built to evoke the timeless charm of pulp fiction and classic journalism, redefining news delivery for modern audiences. Designed to engage users with both current news and fictional stories, the site blends a nostalgic aesthetic with modern interactive features.",
        problem: "Looking at current news and article sites, they seem to have become less expressive and creative for users, with some even added unwanted complexity to its site design.",
        solution: "The solution involved developing the site as a unique platform that merges the timeless look of vintage newspapers with contemporary digital design. By integrating retro typography, layout elements reminiscent of retro designs, and modern interactive features.",
        learned: "This project deepened my understanding of how to integrate historical design elements with contemporary technology. I learned the importance of iterative design and user feedback in creating a product that is both authentic and functional."
    },
    vosyn: {
        title: "Vosyn",
        subtitle: "AI Startup Website",
        role: "UI/UX Designer / Web Developer Intern",
        timeline: "February 12, 2024 → May 20, 2024",
        tools: "CSS, Figma, Github, HTML, JS, Wordpress",
        page: "projects/vosyn.html",
        summary: "The redesign of the Vosyn website aimed to elevate the tech startup's website with industry-leading design and enhanced user engagement. The project focused on creating visually appealing and user-friendly interfaces, driving user sign-ups, and increasing interest in the company's products and career opportunities.",
        problem: "Vosyn's previous website lacked the modern design elements and user-friendly features necessary to attract and retain users. The main issues included ineffective call-to-actions, outdated design aesthetics, and insufficient information on key pages.",
        solution: "The solution involved collaborating with team members in the website team to implement a comprehensive redesign using Figma and WordPress. The redesign focused on improving call-to-action effectiveness, enhancing the careers and accessibility pages, and ensuring a cohesive, modern aesthetic throughout the site.",
        learned: "Throughout this project and internship, I learned how to effectively collaborate with a tech startup to deliver on their goals and mission to redesign their website and enhance their brand identity."
    },
    artist: {
        title: "Artist Website",
        subtitle: "Portfolio Website",
        role: "Web Developer / UI/UX Designer",
        timeline: "May 1, 2024 → January 30, 2025",
        tools: "CSS, Figma, Github, HTML, JS, Three.js",
        link: "https://deshaunwalker.art",
        page: "projects/artist.html",
        summary: "The development of the artist's website aimed to create an engaging online portfolio that effectively showcased the artist's work. The project focused on integrating unique design elements and interactive features to immerse users in the artist's aesthetic.",
        problem: "The challenge was to design a website that not only displayed the artist's work but also captured their unique style and vision. The primary issues included creating an interactive and immersive experience.",
        solution: "The solution involved developing a highly interactive website with unique design elements that reflected the artist's vision. The website featured an intuitive layout, interactive galleries, and aesthetic consistency throughout.",
        learned: "Throughout this project, I learned how to effectively translate a client's vision into a tangible online presence. The experience taught me the importance of close collaboration and iterative design."
    },
    ours: {
        title: "OURS Studio",
        subtitle: "Production Website",
        role: "UI/UX Designer / Web Developer / Product Design",
        timeline: "November 6, 2023 → January 5, 2024",
        tools: "CSS, Figma, HTML, JS, Wordpress",
        page: "projects/ours.html",
        summary: "The development of the OURS Studio website aimed to revamp and modernize the studio's online presence. The project focused on enhancing aesthetics, implementing modern design elements, and ensuring a cohesive look across all related websites.",
        problem: "OURS Studio had an outdated online presence that lacked modern design elements and a cohesive aesthetic. The primary issues included low-quality images, lack of modern features, and inconsistent design.",
        solution: "The solution involved redesigning the OURS Studio website using Figma and WordPress, leveraging its extensive theme library, plugin ecosystem, and user-friendly interface.",
        learned: "Throughout this project, I learned how to effectively collaborate with a company that is less tech-oriented, successfully delivering on their goals and mission to redesign their website and enhance their brand identity."
    },
    quicker: {
        title: "QuickER",
        subtitle: "UI/UX Mockup",
        role: "UI/UX Designer / Mobile App Developer",
        timeline: "February 12, 2023 → July 31, 2023",
        tools: "Figma, Flutter",
        link: "https://www.figma.com/proto/8mJG0q1QBuP3NEiucSJlK2/D%5E2K?node-id=77-8&starting-point-node-id=77%3A8",
        page: "projects/quicker.html",
        summary: "QuickER was a small-team UI/UX exploration into what a remote ER check-in experience could look like, developed with the same rigor as a real product: two teammates led patient and provider interviews, real usability testing shaped each iteration, and I carried the design into a working cross-platform Flutter prototype.",
        problem: "Patients with non-life-threatening conditions often face long wait times and a cumbersome intake process in emergency rooms. We wanted to see whether a remote check-in flow could realistically ease that, and what building and validating one would actually take.",
        solution: "Designed a remote check-in flow (intake form, queue position, ETA, depart prompt) informed by the team's interviews and validated through real usability testing, then built it out as a working Flutter prototype for iOS and Android. The process ran like a real product development cycle: research, iterate, test, refine.",
        learned: "QuickER taught me how to fold real user and provider research and usability testing into design decisions, and how to run a design process with the same discipline as a real production team even when the end goal is exploration rather than a commercial launch."
    },
    peerpair: {
        title: "PeerPair",
        subtitle: "UI/UX Mockup",
        role: "UI/UX Designer / Mobile App Developer",
        timeline: "July 10, 2023 → July 31, 2023",
        tools: "API, Flutter, Github, Swift",
        page: "projects/peerpair.html",
        summary: "PeerPair was a self-directed UI/UX exploration, run with the same rigor as a real product cycle (design, build, and real usability testing) to see what it'd take to create a TikTok-based matchmaking app end to end. Over three weeks I designed the flow, then built and tested it twice: once in Flutter, once natively in Swift, to compare the two toolchains on a real, testable product instead of a tutorial.",
        problem: "The question wasn't whether the app could find users; it was whether content-based matching (pairing people by what they actually watch, not a written bio) could be designed, built, and validated with real usability testing in a short, self-directed timeframe.",
        solution: "Designed the full flow (TikTok connection, content-based matching, swipe-stack cards, basic chat), then built it twice to compare approaches: a cross-platform Flutter build, followed by a native Swift/Xcode build. Each reached a working, user-tested state before development wrapped; the goal was the full development experience, not a commercial launch.",
        learned: "Building the same product twice, in two different stacks, and testing both with real users, surfaced tradeoffs that reading documentation alone never would, and it sharpened both my UI/UX design and mobile development instincts at once."
    },
    amazeweb: {
        title: "Amaze Web",
        subtitle: "Web Design Service",
        role: "Founder / UI/UX Designer / Web Developer",
        timeline: "March 12, 2020 → Present",
        tools: "CSS, Figma, Framer, Github, HTML, JS, Shopify, Webflow, Wordpress",
        link: "http://amazeweb.shop",
        page: "projects/amazeweb.html",
        summary: "The Amaze Web design service is a offering of digital products ranging from website theme templates using Framer and Shopify, to AI Automation Kits and Email Design Services delivered to business owners and creators. It's designed to empower creators and small businesses with great design and automation tools at fixed prices.",
        problem: "Many early entrepreneurs, indie brands, and small businesses lack access to high quality design assets, email templates, and automation workflows that they can deploy immediately without the overhead of lengthy contracts or subscriptions.",
        solution: "The solution was to create four core product lines which are Framer Themes, Shopify Themes, AI Automation Kits, and Email Design Services. Each service is sold as a fixed-price download with clear documentation.",
        learned: "Building Amaze Web taught me how to turn early client feedback and market research into a clear and scalable product strategy."
    },
    familyduel: {
        title: "Family Duel",
        subtitle: "Apple TV Game",
        role: "Game Designer / tvOS Developer",
        timeline: "April 2026 → December 2026",
        tools: "Swift, SwiftUI, RealityKit, GameKit, tvOS, Blender, Python, USD, Xcode",
        page: "projects/familyduel.html",
        summary: "Family Duel is a survey showdown for Apple TV. Two teams face off on the big screen, buzzing in from either side of the Siri Remote and saying their answers into it, across five rounds and a speed round on a 3D studio set with an animated host, a live crowd and online play through Game Center.",
        problem: "Apple TV has almost no local multiplayer party games built for a room full of people, and the single Siri Remote makes head-to-head competition awkward: there's no obvious way to give two teams their own buzzer.",
        solution: "The remote lies flat between the teams and each side of the clickpad is a buzzer, so nobody installs anything to play. Spoken answers are matched to the survey across 35,000 ways of saying them. The TV runs the show on a 3D set built and textured entirely from Python scripts in Blender and rendered with RealityKit at 60 fps, hosted by a rigged cartoon character who blinks, gestures and reacts.",
        learned: "Family Duel taught me to design for the couch: on a TV, less on-screen graphics reads as more polished, and a TV box has a tight budget. Building the whole studio, cast and crowd from code made it possible to keep rebuilding them, lighter and sharper, until the game held 60 frames per second."
    },
    rasherrace: {
        title: "Rasher Race",
        subtitle: "iOS Game",
        role: "Game Designer / iOS Developer",
        timeline: "September 2026 → December 2026",
        tools: "Swift, SpriteKit, SwiftUI, GameKit, StoreKit, AVAudioEngine, Core Motion, Xcode",
        page: "projects/rasherrace.html",
        summary: "Rasher Race is an endless retro highway racer for iPhone. You ride a car or a bike through pixel-art traffic, chaining close passes into combos, and when someone else is riding online, an exit to their highway appears ahead. There's no lobby: one RIDE button puts you on the road straight away. It's completed and submitted to the App Store.",
        problem: "Mobile driving games sit at two extremes. Endless runners are easy to pick up but lonely, while racing sims are social but ask for a real time commitment before anything happens.",
        solution: "A portrait, one-thumb racer where the road and traffic are generated from a shared seed and clock, so riders who find each other through Game Center can share a highway by sending only their own position. The ride that started first wins, and everyone else can join it through an exit that swaps highways without stopping.",
        learned: "Rasher Race taught me to cut features that contradict the brief, like a lobby in a game meant to have none, and to judge art on device: the first vehicles were pixelated vectors, and only redrawing them as true pixel art made them look right."
    },
    orbsphere: {
        title: "Orbsphere",
        subtitle: "iOS Game",
        role: "Game Designer / iOS Developer",
        timeline: "July 2026 → December 2026",
        tools: "Swift, UIKit, SceneKit, SpriteKit, Metal, AVAudioEngine, StoreKit 2, GameKit, Google AdMob, Xcode",
        page: "projects/orbsphere.html",
        summary: "Orbsphere is a grid arcade collector played from inside the maze: a chrome sphere rolls over a curving horizon, you clear every blue orb on the board, avoid the red ones, and turn ninety degrees by tapping either side of the screen. Twenty hand-built levels plus an endless Arcade mode, shipping free with a single Remove Ads purchase.",
        problem: "A grid maze is a solved problem in 2D, but only because you can see the whole board. Played from inside it at six cells a second, you can neither plan a route you cannot see nor react on the exact frame you want to, since movement is locked to the grid.",
        solution: "Twenty-two hand-built board templates stamped at eight random orientations instead of a procedural generator, a turn system that honours a tap up to a quarter-cell late, and a renderer that curves the floor over a horizon so nothing ever pops into view. Arcade scores go to a Game Center leaderboard, and coins buy ball skins or a continue.",
        learned: "That randomness is not the same thing as variety. Picking boards at random kept serving the same few at the start of every run, which is exactly where repetition shows most; tracking how recently each board was played and drawing from the stalest third felt far more varied than true random did, with no new boards added."
    },
    creator: {
        title: "Creator Website",
        subtitle: "Portfolio Website",
        role: "Web Developer / UI/UX Designer",
        timeline: "April 1, 2024 → May 3, 2024",
        tools: "CSS, Figma, HTML, JS, Webflow",
        page: "projects/creator.html",
        summary: "The development of the creator's portfolio website aimed to blend modern design elements with classic blog aesthetics, providing a familiar yet fresh and unique online presence.",
        problem: "The creator needed a portfolio website that effectively displayed their diverse content, combining modern design elements with a classic blog style.",
        solution: "The solution involved developing a website that integrated modern design features with the nostalgic feel of classic blogs.",
        learned: "Through this project, I learned the importance of balancing creativity with client requirements."
    },
    clothing: {
        title: "Clothing Brand Website",
        subtitle: "E-commerce Website",
        role: "Web Developer / UI/UX Designer",
        timeline: "March 11, 2024 → March 29, 2024",
        tools: "CSS, HTML, JS, Shopify",
        page: "projects/clothing.html",
        summary: "The development of the clothing brand website aimed to establish a strong and appealing online presence for the brand. The project focused on creating a cohesive branding strategy, modern design elements, and a compelling visual identity.",
        problem: "The clothing brand website struggled with an outdated website that lacked a distinct brand identity and modern design features.",
        solution: "The solution involved a comprehensive redesign of the clothing brand website, focusing on developing a cohesive branding strategy using tools like Figma and Shopify.",
        learned: "This project provided valuable insights into creating a strong brand identity and designing a visually appealing and user-friendly website."
    },
    safebrowsing: {
        title: "Safe Browsing+",
        subtitle: "Chrome Extension",
        role: "UI/UX Designer / Web Developer",
        timeline: "May 2, 2023 → May 20, 2023",
        tools: "API, CSS, Chrome, Figma, Github, HTML, JS",
        page: "projects/safebrowsing.html",
        summary: "Safe Browsing+ is a Chrome extension designed to enhance online safety by selectively blurring harmful or offensive words on web pages. Combining an intuitive UI with powerful background scripting, it preserves full website functionality while giving users control over their browsing experience.",
        problem: "Users frequently encounter distressing or inappropriate language online, but blanket content blockers can break site layouts or hide too much information.",
        solution: "Safe Browsing+ injects a lightweight content script that scans page text, matches against a customizable word list, and applies CSS blur effects to just the offending terms.",
        learned: "This project taught me how to build browser extensions and handle DOM manipulation efficiently."
    },
    reflexo: {
        title: "Reflex-o",
        subtitle: "Apple Watch App",
        role: "UI/UX Designer / App Developer",
        timeline: "May 26, 2025 → June 20, 2025",
        tools: "Figma, Github, JS, Swift, WatchOS, Xcode",
        link: "https://apps.apple.com/us/app/reflex-o/id6827303062",
        page: "projects/reflexo.html",
        summary: "Reflexo is a fast-paced Apple Watch game designed to test user reflexes using voice commands, real-time animations, and haptic feedback. Built entirely in SwiftUI and AVFoundation, it delivers an intuitive, playful experience that fits perfectly on the wrist.",
        problem: "Smartwatch games often struggle with limited screen real estate, unreliable audio integration, and lackluster feedback loops.",
        solution: "Reflexo uses SwiftUI for fluid UI components, AVFoundation for crisp voice prompts, and WatchKit haptics for tactile feedback. Randomized 'Bop It,' 'Twist It,' and 'Shake It' commands keep players on their toes.",
        learned: "Reflex-o taught me how to make something fun quick to pick up, satisfying to play, and perfectly sized for the wrist."
    },
    fibber: {
        title: "Fibber: Truth Detector",
        subtitle: "Apple Watch App",
        role: "UI/UX Designer / App Developer",
        timeline: "May 26, 2025 → June 20, 2025",
        tools: "Figma, Github, JS, Swift, WatchOS, Xcode",
        link: "https://apps.apple.com/us/app/fibber-truth-detector/id6827303184",
        page: "projects/fibber.html",
        summary: "Fibber is an Apple Watch app that simulates a lie-detector by leveraging heart-rate data to infer truthfulness. Using HealthKit and SwiftUI, it guides users through a baseline capture, live monitoring during questioning, and then visualizes results.",
        problem: "Users are intrigued by polygraphs but lack accessible, personal tools to explore biometric feedback.",
        solution: "Truth Detector uses a custom DetectorSession to record a stable baseline heart rate, then streams live HealthKit data during a questioning phase. The app computes BPM changes against baseline and maps the delta to 'Truth,' 'Uncertain,' or 'Lie.'",
        learned: "Building Fibber taught me how to walk the line between serious tech and playful UX. I learned how to make biometric data feel emotional."
    },
    moodring: {
        title: "Moodbeat",
        subtitle: "Apple Watch App",
        role: "UI/UX Designer / App Developer",
        timeline: "May 26, 2025 → June 20, 2025",
        tools: "Figma, Github, JS, Swift, WatchOS, Xcode",
        link: "https://apps.apple.com/us/app/moodbeat-heart-color-ring/id6827257841",
        page: "projects/moodring.html",
        summary: "The Moodbeat Apple Watch app transforms real-time biometric data into a dynamic, color-shifting ring that reflects the wearer's emotional state. Leveraging HealthKit and SwiftUI, it offers an intuitive glanceable experience.",
        problem: "Traditional mood-ring jewelry uses skin temperature to infer emotion but offers no context or personalization. On Apple Watch, raw sensor data is underutilized.",
        solution: "Moodbeat uses HealthKit to fetch heart rate and heart rate variability, applies a custom algorithm to map physiological signals to an emotional spectrum, and renders a smooth, animated ring.",
        learned: "Moodbeat deepened my understanding of emotional design: how visual feedback can shape user experience on a subconscious level."
    },
    packtrack: {
        title: "Pack Track",
        subtitle: "Flipper Zero App",
        role: "UI/UX Designer / App Developer",
        timeline: "June 2, 2025 → June 27, 2025",
        tools: "C, Flipper Zero SDK, FlipperHTTP, ufbt, Github",
        link: "https://lab.flipper.net/apps/package_tracker",
        page: "projects/packtrack.html",
        summary: "Pack Track is a native shipment tracker for the Flipper Zero: a clean, glanceable list of your packages on the 128×64 monochrome display. It's manual-first, driven by a plain text file on the SD card with no internet or accounts needed, and optionally goes live with a Wi-Fi devboard to fetch real tracking status.",
        problem: "Traditional package tracking requires a smartphone or computer to constantly go online to check their provider site for delivery information, creating friction when users just want a quick status glance.",
        solution: "Pack Track works two ways. Manual mode keeps the list in packages.txt on the SD card, with no backend at all. Live mode uses a Wi-Fi devboard running FlipperHTTP plus your own tracking-service API key: no provider is hardcoded, so a config file points it at any service, and pressing RIGHT refreshes every package.",
        learned: "Pack Track is teaching me how to balance embedded constraints with real-world utility: parsing config and JSON in pure, host-tested C, talking HTTP over a UART, and designing glanceable UI for a 128×64 monochrome screen."
    },
    roulette: {
        title: "Roulette",
        subtitle: "Flipper Zero App",
        role: "UI/UX Designer / App Developer",
        timeline: "June 2, 2025 → June 9, 2025",
        tools: "C, Flipper Zero SDK, ufbt, Github",
        link: "https://lab.flipper.net/apps/roulette",
        page: "projects/roulette.html",
        summary: "Roulette is a polished, single-screen revolver roulette game for the Flipper Zero, built natively as a FAP in under three hundred lines of C. A hand-drawn six-chamber cylinder, hardware-randomized bullet placement, multi-tone audio, vibration, and synchronized LED feedback deliver a tense, arcade-style game loop.",
        problem: "The Flipper Zero is widely known for its tools and hacking modules, but it lacks playful, high-stakes games that utilize the device's buzzer, screen, and input in a theatrical way.",
        solution: "Each round hides the bullet in one of six chambers using the Flipper's on-die hardware random number generator, then advances the cylinder one position per trigger pull. A click gives a short haptic tap and ticks the survival counter; a bang ends the round with a full-screen flash, a low tone, the red LED, and a sustained vibration.",
        learned: "Roulette is teaching me how to build emotional feedback systems with almost no UI. The app has pushed my thinking on timing, pacing, and physical feedback."
    },
    motionlab: {
        title: "Motion Lab",
        subtitle: "Flipper Zero App",
        role: "Designer / Embedded Developer",
        timeline: "October 2026",
        tools: "C, Flipper Zero SDK, ICM-42688-P, SPI, ufbt, GitHub",
        link: "https://lab.flipper.net/apps/motion_lab",
        page: "projects/motionlab.html",
        summary: "Motion Lab turns a Flipper Zero and its Video Game Module into a motion measuring instrument. Arm the Swing Meter, swing or hit something, and it reports peak acceleration in g with gravity removed, peak rotation rate in deg/s, and swing tempo as a backswing-to-downswing ratio, with a switchable force or rotation trace of the whole event. A second mode logs motion continuously to a CSV on the SD card at 100 Hz with a live graph.",
        problem: "Every other app for the Video Game Module treats its six-axis sensor as a controller: tilt to steer, tilt to aim. In that framing the readings only have to feel responsive, never be accurate. Nothing was using the same hardware to answer how fast something rotated or how hard it hit, which are measurements rather than reactions.",
        solution: "The module's ICM-42688-P is wired to both the module's RP2040 and the Flipper's GPIO connector, so the app reads it directly over SPI with no custom module firmware in the middle, and the module keeps working normally for everything else. Ranges are set to the widest the sensor offers, plus-minus 16 g and plus-minus 2000 deg/s at 1 kHz, because a real bat or club swing clips anything narrower and a clipped peak is a wrong answer that looks right.",
        learned: "Deciding that the app owed the user a number rather than a reaction changed almost every decision after it. A controller can be approximately right and still feel good; an instrument that is approximately right is just quietly wrong. That pushed the design toward being explicit about measurement conditions, like asking for a still second at launch to zero the gyro, instead of hiding them."
    },
    wifiradio: {
        title: "Flipper WiFi Radio",
        subtitle: "Flipper Zero App",
        role: "Designer / Embedded Developer",
        timeline: "October 2026",
        tools: "C, Flipper Zero SDK, ESP-IDF, ESP32-S2, UART, ufbt, GitHub",
        link: "https://lab.flipper.net/apps/flipper_wifi_radio",
        page: "projects/wifiradio.html",
        summary: "Flipper WiFi Radio turns a Flipper Zero and an ESP32-S2 devboard into a pocket radio station. Pick an MP3 off the SD card and the Flipper paces it over UART to the devboard, which broadcasts its own WiFi network and re-serves the audio as a live stream. Up to eight people nearby join, get handed a player page by the captive portal, and hear the same moment at the same time with nothing to install.",
        problem: "Playing music for people around you has bad options. A speaker fills the room whether everyone wants it or not, Bluetooth pairs to one device, and anything that syncs playback across phones needs every person to install the same app and sign in. Meanwhile every phone already contains a perfectly good audio player that needs no installation: its browser.",
        solution: "Neither chip decodes audio. The Flipper reads the bitrate from the first MP3 frame header and reads the file out at exactly that rate, so pacing the bytes is what keeps time, and a credit window from the ESP acts as an overflow backstop. The devboard fans that one stream out to every listener, so bandwidth stays flat as people join and joining late drops you in wherever the track has got to, exactly like tuning into a station.",
        learned: "The hardest part was time, not audio. A frame cut short mid-payload could not be recovered by scanning for the next start byte, because the start byte is unescaped and occurs naturally inside MP3 data, so one truncated frame also destroyed the frame after it. The fix was resyncing on silence instead of content: abandon a partial frame after a 50 ms idle gap, which is far longer than the 5.6 ms a full frame takes at 921600 baud."
    },
    pod: {
        title: "Pod",
        subtitle: "Flipper Zero App",
        role: "UI/UX Designer / App Developer",
        timeline: "June 2, 2025 → July 29, 2025",
        tools: "C, Flipper Zero SDK, Sub-GHz Radio, ufbt, Github",
        link: "https://lab.flipper.net/apps/pod",
        page: "projects/pod.html",
        summary: "Pod is a Flipper-to-Flipper encounter game played over the built-in sub-GHz radio, with no add-on hardware. Carry your Flipper with Pod open and it quietly broadcasts your dolphin and listens for others; cross paths with another player and it logs the encounter, linger near each other and you can battle in a live 10-second tap race.",
        problem: "The Flipper Zero community thrives on interaction and creativity, but most peer-to-peer activity requires active input or hacking modules. There's no playful, automatic way for Flipper owners to recognize and 'battle' each other in the wild.",
        solution: "While Walk Mode is open, Pod broadcasts a tiny calling card (your callsign, a random ID, and your real dolphin level) on 433.92 MHz and listens for others. Catching a beacon logs the encounter; if both players opt in, a battle starts: a 3-2-1 countdown, then mash OK for 10 seconds. Most taps wins XP toward ranks from Minnow to Kraken.",
        learned: "Pod is teaching me how to build a radio protocol from scratch (self-framed messages with CRC-8 and de-duplication over the Flipper's sub-GHz worker) and how to design a multiplayer handshake that could be host-tested before two devices ever met."
    },
    arfilter: {
        title: "AR Filter Games",
        subtitle: "AR Design",
        role: "UI/UX Designer / Web Developer",
        timeline: "December 2026 → Present",
        tools: "AR, Effect House, Figma, VR",
        link: "http://amazeweb.shop",
        page: "projects/arfilter.html",
        summary: "The Amaze Games AR Filter TikTok series is a collection of interactive TikTok game filters built using Effect House. These augmented reality (AR) games are designed to engage users with fast, reflex-based challenges that blend nostalgia, humor, and social competitiveness. The newest, Field Goal AR, stands a set of goal posts in your real space and scores every made kick by its distance.",
        problem: "Most TikTok filters are either purely visual or static. Users engage with them briefly but rarely return. There's a missed opportunity to turn filters into repeatable micro games.",
        solution: "The solution was to use Effect House to develop a series of AR game filters. These include fast-tap challenges, reflex timers, face gesture games, and playful mini-games. Field Goal AR moves the series off the face and into the room: aim with the phone, flick for power, and shrink the posts for a longer, harder kick.",
        learned: "This project taught me how to design for micro interactions games that are instantly understandable, visually rewarding, and optimized for viral spread."
    },
    le: {
        title: "LE",
        subtitle: "Local AI Agentic Bot",
        role: "Hardware & Software Developer / Designer",
        timeline: "April 14, 2026 → May 30, 2026",
        tools: "Raspberry Pi, Camera Module 3, Local LLM, Local Vision LLM, Cloud AI, Python, USB Microphone, USB Speaker",
        page: "projects/le.html",
        summary: "LE is a Raspberry Pi-based local AI agentic bot designed to be a smarter home assistant. It runs a locally-downloaded LLM on-device alongside a local visual LLM for camera-based intelligence, with a face UI and mirror UI for ambient interaction. More demanding requests can be routed to a cloud AI of choice, giving LE the breadth of cloud assistants without sacrificing the privacy and immediacy of on-device processing.",
        problem: "Today's home assistants (Alexa, Google Home, Siri) are limited. They live in walled-garden ecosystems, send most queries to the cloud, can't see or reason about their environment, and can't perform agentic multi-step tasks. There's no easily-extensible home assistant that combines local privacy, vision, and the ability to act as a true agent.",
        solution: "LE pairs a Raspberry Pi with a Camera Module 3, USB microphone, and USB speaker to handle input/output. A local LLM handles everyday queries on-device; a local vision LLM gives LE visual intelligence through the camera. A routing system escalates more demanding commands to a cloud AI of choice. The interface mixes a face UI for personality with a mirror UI for at-a-glance information.",
        learned: "Built between April 14 and May 30, 2026. The design problem turned out to be attention rather than capability: a device sitting in a room competes with the room, so LE defaults to a quiet idle state and shows what it is doing \u2014 camera on, cloud in use \u2014 on its face rather than behind a settings screen."
    },
    thirtyforthirty: {
        title: "#30for30",
        subtitle: "Daily Web Project Challenge",
        role: "Designer / Developer",
        timeline: "June 1, 2026 → June 30, 2026",
        tools: "JavaScript, Canvas, WebGPU, WebXR, three.js, MediaPipe, transformers.js, Chrome Prompt API, WebRTC, Web Speech, Web Audio, Node, React",
        page: "projects/thirtyforthirty.html",
        summary: "#30for30 is a month-long challenge I set for myself in June: design, build, and ship one web project every single day, for 30 days straight. The thirty experiments range from a million-button toy to an AR séance with a local LLM, a ship you sail by blowing into your mic, on-device AI tools where nothing ever uploads, and a game you play by resizing your browser window.",
        problem: "Tutorials and long-term projects only exercise a narrow slice of web development. I wanted a forcing function that would push me through the breadth of web technologies and make me a faster, more confident developer by building constantly instead of occasionally.",
        solution: "A hard daily deadline. Every day in June I scoped, designed, and shipped a small web project, deliberately rotating through different corners of the platform: on-device AI (WebGPU, Chrome's Prompt API), AR (WebXR), computer vision (MediaPipe, COCO-SSD), multi-device play (WebRTC), and unconventional inputs like breath, body pose, browser zoom, and window size. Ideas that failed were scrapped and replaced; thirty still had to ship.",
        learned: "The browser is drastically more capable than most sites let on: I shipped local LLMs, AR, real physics, and multi-device play with only one project of the thirty needing a server. Daily shipping also taught me ruthless scoping, and that killing a failing idea fast is cheaper than rescuing it: two builds got scrapped mid-month and replaced."
    },
    huntar: {
        title: "Duckscape AR",
        subtitle: "AR Game",
        role: "Game Designer / iOS Developer",
        timeline: "August 2026 → November 2026",
        tools: "RealityKit, ARKit, SwiftUI",
        page: "projects/huntar.html",
        link: "https://apps.apple.com/us/app/duckscape-ar/id6829364262",
        summary: "Duckscape AR is a modern AR reimagining of the classic light-gun hunting game, released on the App Store in November 2026 under the working title HuntAR. RealityKit scans the player's real environment and populates it with ducks, and the phone itself becomes the lightgun: move it to aim, tap to fire.",
        problem: "Classic light-gun games like Duck Hunt never made the jump to modern hardware; most remakes are flat touchscreen ports that lose the physical act of aiming at something.",
        solution: "An ARKit and RealityKit-powered hunting game that places ducks directly in the player's real environment, turning the phone itself into the lightgun.",
        learned: "Shipping it meant designing two modes against different hardware floors: Shoot runs on any AR-capable device, while Find needs LiDAR to hide a duck on a real surface. Splitting the game that way let the harder idea exist without cutting off players whose devices could not run it."
    }
};

// DOM Elements
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalOverlay = document.querySelector('.modal-overlay');
const modalClose = document.querySelector('.modal-close');
let lastFocus = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initPageLoader();
    initProjectCards();
    initProjectVideoHover();
    initScrollReveal();
    initSmoothScroll();
    initNavScroll();
    initCounterAnimation();
    initSkillTagsAnimation();
    initTypingAnimation();
});

// Page loader
function initPageLoader() {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        const hide = () => loader.classList.add('hidden');
        if (document.readyState === 'complete') {
            hide();
        } else {
            window.addEventListener('load', hide, { once: true });
        }
        // Safety net: never hold the page behind the loader
        setTimeout(hide, 800);
    }
}

// Project video hover effect
function initProjectVideoHover() {
    const mediaHoverCards = document.querySelectorAll('.project-media-hover');

    mediaHoverCards.forEach(container => {
        const video = container.querySelector('.project-video');
        const card = container.closest('.project-card');

        if (video && card) {
            // Videos are preload="none": fetch the first time a card is really
            // hovered, never on page load. 18 cards x multi-MB video would stall
            // a weak machine.
            let loaded = false;
            let hoverTimer = null;

            // Hover intent: scrolling the page under a still cursor fires
            // mouseenter on every card that slides past it. Without this delay a
            // single scroll starts several multi-MB video downloads at once.
            const HOVER_INTENT_MS = 180;

            card.addEventListener('mouseenter', () => {
                clearTimeout(hoverTimer);
                hoverTimer = setTimeout(() => {
                    if (!loaded) {
                        video.load();
                        loaded = true;
                    }
                    video.currentTime = 0;
                    const playPromise = video.play();
                    if (playPromise !== undefined) {
                        playPromise.catch(() => {
                            // Autoplay was prevented, try again with muted
                            video.muted = true;
                            video.play().catch(() => {});
                        });
                    }
                }, HOVER_INTENT_MS);
            });

            card.addEventListener('mouseleave', () => {
                clearTimeout(hoverTimer);
                video.pause();
                video.currentTime = 0;
            });
        }
    });
}

// Project card click handlers
function initProjectCards() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            // The live-site link on a card is a real link: let it navigate
            // instead of opening the project modal.
            if (e.target.closest('a')) return;

            const projectId = card.dataset.project;
            if (projectData[projectId]) {
                openModal(projectId);
            }
        });
    });
}

// Open modal with project details
function openModal(projectId) {
    const project = projectData[projectId];

    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 id="modalTitle">${project.title}</h2>
            <div class="modal-meta">
                <span><strong>Role:</strong> ${project.role}</span>
                <span><strong>Timeline:</strong> ${project.timeline}</span>
                <span><strong>Tools:</strong> ${project.tools}</span>
            </div>
        </div>

        <div class="modal-section">
            <h3>Summary</h3>
            <p>${project.summary}</p>
        </div>

        <div class="modal-section">
            <h3>Problem</h3>
            <div class="modal-highlight">
                <p>${project.problem}</p>
            </div>
        </div>

        <div class="modal-section">
            <h3>Solution</h3>
            <p>${project.solution}</p>
        </div>

        <div class="modal-section">
            <h3>What I Learned</h3>
            <p>${project.learned}</p>
        </div>

        <div class="modal-actions">
            ${project.page ? `
                <a href="${project.page}" class="modal-link case-study">
                    View Full Case Study →
                </a>
            ` : ''}
            ${project.link ? `
                <a href="${project.link}" class="modal-link" target="_blank">
                    Visit Project →
                </a>
            ` : ''}
        </div>
    `;

    lastFocus = document.activeElement;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    // The dialog is still visibility:hidden on this frame (it fades in), so
    // focus it once the browser has started showing it.
    requestAnimationFrame(() => requestAnimationFrame(() => modalClose.focus()));
}

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    // Return focus to whatever opened the dialog
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    lastFocus = null;
}

// Modal event listeners
modalOverlay.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') {
        closeModal();
        return;
    }
    // Keep Tab inside the open dialog
    if (e.key === 'Tab') {
        const focusable = [...modal.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')]
            .filter(el => el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
});

// Scroll reveal animation
function initScrollReveal() {
    const observerOptions = {
        root: null,
        rootMargin: '-50px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Stagger children if it's a grid
                if (entry.target.classList.contains('project-grid')) {
                    const cards = entry.target.querySelectorAll('.project-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('visible');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe section titles
    document.querySelectorAll('.section-title, .section-subtitle, .category-title').forEach(el => {
        observer.observe(el);
    });

    // Observe project grids
    document.querySelectorAll('.project-grid').forEach(el => {
        observer.observe(el);
    });

    // Observe stats
    document.querySelectorAll('.stat').forEach(el => {
        observer.observe(el);
    });

    // Observe about content
    document.querySelectorAll('.about-lead, .about-text p, .skills').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)';
        observer.observe(el);
    });

    // Custom handler for about elements
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.about-lead, .about-text p, .skills').forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.15}s`;
        aboutObserver.observe(el);
    });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 0;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navigation background on scroll
function initNavScroll() {
    const nav = document.querySelector('.nav');
    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const currentScroll = window.pageYOffset;

                // Add scrolled class
                if (currentScroll > 50) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }

                // Hide/show nav on scroll direction (optional - Apple style)
                if (currentScroll > lastScroll && currentScroll > 300) {
                    nav.classList.add('hidden');
                } else {
                    nav.classList.remove('hidden');
                }

                lastScroll = currentScroll;
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Counter animation for stats
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');

    const animateCounter = (el) => {
        const target = parseInt(el.textContent);
        const suffix = el.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const increment = target / 40;
        const duration = 1500;
        const stepTime = duration / 40;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                el.textContent = Math.ceil(current) + suffix;
                setTimeout(updateCounter, stepTime);
            } else {
                el.textContent = target + suffix;
            }
        };

        el.textContent = '0' + suffix;
        updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    setTimeout(() => animateCounter(statNumber), 300);
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat').forEach(stat => {
        observer.observe(stat);
    });
}

// Skill tags staggered animation
function initSkillTagsAnimation() {
    const skillTags = document.querySelectorAll('.skill-tags span');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const tags = entry.target.querySelectorAll('span');
                tags.forEach((tag, index) => {
                    setTimeout(() => {
                        tag.classList.add('visible');
                    }, index * 50);
                });
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-tags').forEach(el => {
        observer.observe(el);
    });
}

// Typing animation for hero title.
// Each role has its own type treatment (see .typing-word.is-* in style.css)
// and a group of background graphics that fill in as the word is typed
// and clear again as it is deleted.
function initTypingAnimation() {
    const textEl = document.querySelector('.typing-text');
    if (!textEl) return;

    const wordEl = textEl.closest('.typing-word');
    const nEl = document.querySelector('.typing-n');
    const openEl = wordEl.querySelector('.tw-open');
    const closeEl = wordEl.querySelector('.tw-close');
    const cursorEl = wordEl.querySelector('.typing-cursor');
    const box = wordEl.querySelector('.tw-box');
    const sizeEl = wordEl.querySelector('.tw-size');
    const dim = wordEl.querySelector('.tw-dim');
    const dimLabel = wordEl.querySelector('.tw-dim-label');

    // Each role is typed as a run of pieces, in order, and deleted in
    // reverse: Developer's tag brackets and the "n" that turns "a" into
    // "an" for Engineer are typed like any other letters.
    const roles = [
        { word: 'Designer', key: 'designer', parts: [[textEl, 'Designer']] },
        { word: 'Developer', key: 'developer', parts: [[openEl, '<'], [textEl, 'Developer'], [closeEl, '/>']] },
        { word: 'Engineer', key: 'engineer', parts: [[nEl, 'n'], [textEl, 'Engineer']] }
    ];
    roles.forEach(r => { r.length = r.parts.reduce((n, [, t]) => n + t.length, 0); });

    const scenes = {};
    document.querySelectorAll('.hs-group').forEach(group => {
        scenes[group.dataset.word] = [...group.querySelectorAll('.hs-item')]
            .map(el => ({ el, at: parseFloat(el.dataset.at) || 1 }));
    });

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer = null;
    let paused = false;

    const hero = document.querySelector('.hero');
    const toggle = document.querySelector('.hero-motion-toggle');
    const toggleText = toggle && toggle.querySelector('.hmt-text');

    function later(fn, ms) {
        clearTimeout(timer);
        timer = setTimeout(fn, ms);
    }

    function setRole() {
        const role = roles[roleIndex];
        wordEl.classList.remove(...roles.map(r => 'is-' + r.key));
        wordEl.classList.add('is-' + role.key);
    }

    const metricsCtx = document.createElement('canvas').getContext('2d');

    // How far the role's letters actually reach above and below the
    // baseline, and where the baseline sits in the text's line box
    function glyphBounds() {
        const cs = getComputedStyle(textEl);
        metricsCtx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const m = metricsCtx.measureText(roles[roleIndex].word);
        if (!m.fontBoundingBoxAscent) return null;
        return {
            ascent: m.fontBoundingBoxAscent,
            top: m.actualBoundingBoxAscent,
            bottom: m.actualBoundingBoxDescent
        };
    }

    // Fit the selection box and the dimension line to the typed text
    function measure() {
        if (!textEl.textContent) return;
        const x = textEl.offsetLeft;
        const y = textEl.offsetTop;
        const w = textEl.offsetWidth;
        const h = textEl.offsetHeight;

        // The serif's line box has a lot of empty room above the letters,
        // so size the box to the glyphs of the whole word instead. Using the
        // whole word keeps the box's height steady while it is typed.
        let top = y - 2;
        let height = h + 2;
        const g = glyphBounds();
        if (g) {
            top = y + g.ascent - g.top - 6;
            height = g.top + g.bottom + 12;
        }
        box.style.left = (x - 6) + 'px';
        box.style.top = top + 'px';
        box.style.width = (w + 12) + 'px';
        box.style.height = height + 'px';
        sizeEl.textContent = `${Math.round(w)} × ${Math.round(height - 12)}`;

        dim.style.left = x + 'px';
        dim.style.top = (y + h - 6) + 'px';
        dim.style.width = w + 'px';
        dimLabel.textContent = `${Math.round(w)} PX`;
    }

    function render() {
        const role = roles[roleIndex];
        let left = charIndex;
        let cursorAfter = role.parts[0][0];
        role.parts.forEach(([el, text]) => {
            const shown = Math.max(0, Math.min(text.length, left));
            el.textContent = text.substring(0, shown);
            if (shown) cursorAfter = el;
            left -= text.length;
        });
        // The cursor follows whichever piece is being typed
        if (cursorAfter.nextSibling !== cursorEl) cursorAfter.after(cursorEl);

        wordEl.classList.toggle('has-text', textEl.textContent.length > 0);
        measure();

        const progress = textEl.textContent.length / role.word.length;
        (scenes[role.key] || []).forEach(({ el, at }) => {
            el.classList.toggle('on', progress >= at);
        });
    }

    function type() {
        const role = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
            render();

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setRole();
                later(type, 500);
            } else {
                later(type, 65);
            }
        } else {
            charIndex++;
            render();

            if (charIndex === role.length) {
                isDeleting = true;
                later(type, 2600);
            } else {
                later(type, 110);
            }
        }
    }

    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

    // Pausing finishes the current word and freezes everything around it,
    // so the hero reads as a still composition rather than a half-typed one.
    function setPaused(value) {
        paused = value;
        if (hero) hero.classList.toggle('is-paused', paused);
        if (toggleText) toggleText.textContent = paused ? 'Play animation' : 'Pause animation';
        if (paused) {
            clearTimeout(timer);
            charIndex = roles[roleIndex].length;
            isDeleting = true;
            render();
        } else {
            later(type, 1200);
        }
    }

    if (toggle) toggle.addEventListener('click', () => setPaused(!paused));

    setRole();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setPaused(true);
    } else {
        later(type, 1800);
    }
}

// Combined parallax (scroll) + subtle 3D tilt (mouse) for hero
let heroScrollY = 0;
let heroRotateX = 0;
let heroRotateY = 0;
let heroTicking = false;

function applyHeroTransform() {
    const hero = document.querySelector('.hero-content');
    if (!hero) return;

    const opacity = Math.max(0, 1 - (heroScrollY / (window.innerHeight * 0.8)));
    const scale = Math.max(0.9, 1 - (heroScrollY * 0.0003));
    const translateY = heroScrollY * 0.3;

    hero.style.transform = `perspective(1000px) translateY(${translateY}px) scale(${scale}) rotateX(${heroRotateX}deg) rotateY(${heroRotateY}deg)`;
    hero.style.opacity = opacity;
}

window.addEventListener('scroll', () => {
    if (!heroTicking) {
        requestAnimationFrame(() => {
            heroScrollY = window.pageYOffset;
            const heroSection = document.querySelector('.hero');
            if (heroScrollY < window.innerHeight) {
                applyHeroTransform();
            }
            if (heroSection) {
                heroSection.style.setProperty('--scroll', heroScrollY * 0.1 + 'px');
            }
            heroTicking = false;
        });
        heroTicking = true;
    }
});

// Pointer parallax is a nice-to-have: skip it where it costs more than it gives
// (touch devices, reduced-motion users, and low-core machines).
const allowPointerParallax =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    (navigator.hardwareConcurrency === undefined || navigator.hardwareConcurrency > 4);

let pointerTicking = false;

if (allowPointerParallax) {
    document.addEventListener('mousemove', (e) => {
        if (pointerTicking) return;
        pointerTicking = true;

        requestAnimationFrame(() => {
            pointerTicking = false;

            const hero = document.querySelector('.hero-content');
            if (!hero) return;

            // Only the hero uses this, so stop once it is scrolled away
            if (window.pageYOffset > window.innerHeight) return;

            const rect = hero.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;

            heroRotateX = (mouseY / window.innerHeight) * 2;
            heroRotateY = (mouseX / window.innerWidth) * -2;
            applyHeroTransform();
        });
    }, { passive: true });
}

document.querySelector('.hero')?.addEventListener('mouseleave', () => {
    const hero = document.querySelector('.hero-content');
    if (hero) {
        heroRotateX = 0;
        heroRotateY = 0;
        hero.style.transition = 'transform 0.5s ease';
        applyHeroTransform();
    }
});

document.querySelector('.hero')?.addEventListener('mouseenter', () => {
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transition = 'transform 0.1s ease';
    }
});
