import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "Latest news",
  carouselRole: "carousel",
  trackLabel: "News list. Use the left and right arrow keys to move",
  scrollbarLabel: "Horizontal scroll position of the news",
  filterLabel: "Filter by category",
  status: "News {current} / {total}",
  items: {
    "ver-1-2-echoes": {
      title: "Update Ver.1.2 “ECHOES” Now Available",
      body: "A major update adding the new area NEXUS-09, new GHOSTLINK abilities, a photo mode, and more is now live.",
    },
    "dlc-fragments-of-you": {
      title: "New DLC “Fragments of You” Announced",
      body: "A new story in search of lost memories.\nThe story DLC “Fragments of You” arrives {date:+44}.",
    },
    "event-ghost-signal": {
      title: "Limited-Time Event “GHOST SIGNAL” Begins",
      body: "Track down the unidentified Ghost Signal that has appeared in the city network.\nLimited missions and special rewards await.",
    },
    "ver-1-2-patch-notes": {
      title: "Ver.1.2 Update Details",
      body: "New areas, new actions, and more GHOSTLINK abilities, along with feature improvements and balance adjustments.",
    },
    "trailer-fragments-of-you": {
      title: "DLC “Fragments of You” Announcement Trailer Released",
      body: "“Are those memories truly yours?”\nWatch the latest trailer for a new story surrounding the Ghosts.",
    },
    "event-eclipse-transmission": {
      title: "Official Show “ECLIPSE TRANSMISSION” Airs {date:+2}",
      body: "Starting at 8:00 PM (JST) on {date:+2}, an official broadcast will share what lies ahead.\nDon’t miss the first footage of the story DLC.",
    },
    "dlc-story-reveal": {
      title: "Story DLC to Be Revealed on {date:+3}",
      body: "Memories left behind in the city, belonging to no one.\nA new story that begins with those fragments will be revealed in the official show on {date:+3}.",
    },
    "media-ghost-voice-interview": {
      title: "Developer Interview: “How the Voice of the Ghosts Was Born”",
      body: "How do you express in sound a being born from fragments of memory?\nThe creators talk about the ideas behind the Ghosts’ voices and sound effects.",
    },
    "campaign-limited-sale": {
      title: "Limited-Time Sale: 20% Off the Digital Edition",
      body: "From {date:+0} to {date:+13}, the digital edition of the main game is 20% off.\nSee the details page for participating stores and product information.",
    },
    "movie-between-human-and-tool": {
      title: "World Introduction Video “Between Human and Tool” Released",
      body: "Androids look human, yet are legally defined as “tools.”\nThrough everyday life in the city, this video depicts the boundary that runs through the world of the game.",
    },
    "ver-1-1-2": {
      title: "Update Ver.1.1.2 Released",
      body: "Fixed an issue that prevented CORTEX analysis results from being displayed.\nStability in some areas has also been improved.",
    },
    "media-concept-art-city": {
      title: "Concept Art Feature: “Designing a Managed City”",
      body: "An orderly urban system, and the lives people lead in its gaps.\nFollow the evolution of the art direction through early sketches and in-game screens.",
    },
    "dlc-csb-field-colors": {
      title: "Free Cosmetic DLC “C.S.B. FIELD COLORS” Now Available",
      body: "New color variations have been added for the investigator jacket.\nEnjoy your investigation in your own style, with no change to stats.",
    },
    "goods-artbook-archives-of-eclipse": {
      title: "Pre-Orders Open for the Official Art Book “ARCHIVES OF ECLIPSE”",
      body: "An official art book collecting design materials for the city, cyberbodies, and the Ghosts is here.\nPre-orders open today ahead of its release on {date:+57}.",
    },
    "event-lost-frequency": {
      title: "Limited-Time Mission “LOST FREQUENCY” Now Available",
      body: "A distress signal from an unknown sender arrives from an illegal dumping zone.\nFrom {date:+0} to {date:+17}, take on a special single-player investigation.",
    },
    "goods-csb-apparel": {
      title: "Apparel Inspired by C.S.B. Investigation Gear",
      body: "A C.S.B.-style T-shirt and jacket are here.\nPre-orders are open until {date:+25}. Items will ship in order starting in {month:+100}.",
    },
    "movie-cortex-analysis": {
      title: "Gameplay Video “CORTEX ANALYSIS” Released",
      body: "People’s movements, the timeline of a case, contradictions in the records.\nThis video introduces the investigation gameplay, where you read the evidence with the integrated analysis AI “CORTEX” to close in on the truth.",
    },
    "campaign-city-fragments": {
      title: "Screenshot Contest “CITY FRAGMENTS”",
      body: "Share the unforgettable city scenes you found during your investigation.\nJoin using your platform’s capture feature. Entries are open until {date:+20}.",
    },
    "media-battle-designer-interview": {
      title: "Battle Designer Interview Published",
      body: "Turning “slash, shoot, hack” into one continuous flow of action.\nWe take a close look at the combat design that balances speed and strategy.",
    },
    "game-world-guide-city-ai": {
      title: "World Guide: “Daily Life Managed by the City AI”",
      body: "The city AI supports everything from transportation and healthcare to public safety.\nExplore a society where humans and androids coexist, along with scenes from the city.",
    },
    "game-what-is-ghost": {
      title: "Case File: “What Are the Ghosts?”",
      body: "Ghosts are digital life forms born from fragments of memory and emotion.\nLearn about their traits and the changes that syncing with an android brings.",
    },
    "dlc-neon-veil-pack-release": {
      title: "Cosmetic DLC “NEON VEIL PACK” Now Available",
      body: "Outfits and weapon skins inspired by the city at night are here.\nFight in neon-clad style, with no change to stats.",
    },
    "ver-1-1-1": {
      title: "Update Ver.1.1.1 Released",
      body: "Fixed an issue where the lock-on target switched unintentionally during battle.\nThe display of CORTEX analysis results and destination guidance on the map have also been adjusted.",
    },
    "campaign-player-survey": {
      title: "Player Survey Now Open",
      body: "We would like to hear from our players about combat, investigation, controls, and more.\nThe survey is open until {date:+14}. Your feedback will help us make future improvements.",
    },
    "dlc-neon-veil-pack-announce": {
      title: "Cosmetic DLC “NEON VEIL PACK” Arrives {date:+7}",
      body: "An add-on pack with new investigator outfits and weapon skins arrives on {date:+7}.\nIts contents and preview images are now available.",
    },
    "event-behind-the-city": {
      title: "Design Archive Exhibition “BEHIND THE CITY” Announced",
      body: "A design archive exhibition featuring concept art of the city and design drawings of cyberbodies is coming.\nIt runs from {date:+25} to {date:+33}.",
    },
    "game-ghostlink-guide": {
      title: "GHOSTLINK Guide: “The Power of a Ghost, Linked to Your Weapons”",
      body: "Connect with a Ghost through a special device and draw out its abilities in combat.\nLearn the basics of combining them with your weapons and how to choose them for each situation.",
    },
    "event-csb-training": {
      title: "Time Attack Challenge “C.S.B. TRAINING”",
      body: "Go for your best time in the designated training missions.\nFrom {date:+0} to {date:+14}, we are accepting clear times and gameplay videos.",
    },
    "movie-weapons-hacking": {
      title: "Action Showcase “WEAPONS & HACKING” Released",
      body: "From switching between blade and handgun to hacking.\nThis video introduces the action that creates openings to attack by accessing nearby equipment and enemy cyberbodies.",
    },
    "media-scenario-team-talk": {
      title: "Scenario Team Talk: “What Proves That You Exist?”",
      body: "Humans, androids, and Ghosts.\nThe writers share what mattered most in portraying each point of view, without touching on key story moments.",
    },
    "ver-1-1": {
      title: "Update Ver.1.1 Now Available",
      body: "More subtitle size options and control settings have been added.\nThis update also brings features for more comfortable play, such as an improved CORTEX timeline display.",
    },
    "goods-ghostlink-keyholder": {
      title: "“GHOSTLINK Device” Acrylic Keychain Now on Sale",
      body: "The special device used to connect with a Ghost is now an acrylic keychain.\nIts design incorporates the in-game display. On sale today.",
    },
    "movie-city-exploration": {
      title: "City Exploration Video “To the Other Side of a City Managed by AI” Released",
      body: "From entertainment districts to illegal dumping zones and underground networks.\nThis video introduces the streets where your investigation takes place and the routes and facilities hidden deep within.",
    },
    "campaign-launch-wallpapers": {
      title: "Free Launch Wallpapers Available",
      body: "Wallpapers featuring the key visual and concept art of the city are now available.\nPC and smartphone versions are free to download.",
    },
    "goods-soundtrack": {
      title: "Original Soundtrack Now Streaming",
      body: "From ambient pieces that portray the city’s silence to electronic music that drives the battles.\nThe soundtrack featuring the game’s music is now available.",
    },
    "media-director-message": {
      title: "A Launch Message from the Development Director",
      body: "To everyone who has picked up the game.\nThe development director shares the thoughts behind the work and a message to mark the launch.",
    },
    "game-beginners-guide": {
      title: "Beginner’s Guide: “Your First Steps as an Investigator”",
      body: "From finding evidence to the basics of the blade, the handgun, and hacking.\nTips for the early investigations for those playing for the first time.",
    },
    "ver-1-0-2": {
      title: "Update Ver.1.0.2 Released",
      body: "Fixed an issue in some early missions where progress became impossible.\nSee the details page for the affected situations and the fixes.",
    },
    "game-launch": {
      title: "ECLIPSE: GHOST AWAKENING Out Today",
      body: "Slash. Shoot. Run. Hack.\nThe sci-fi cyberpunk action-adventure in which you pursue cases involving Ghosts is out today.",
    },
    "movie-launch-trailer": {
      title: "Launch Trailer Released",
      body: "What proves that you exist?\nThe launch trailer is out, featuring the cases and Ghosts an investigator encounters, along with high-speed action.",
    },
    "ver-1-0-1": {
      title: "Launch Day Update Ver.1.0.1 Released",
      body: "A launch day update is now available for a smoother experience.\nIt improves stability and corrects some text and presentation.",
    },
    "event-welcome-to-eclipse": {
      title: "Launch Show “WELCOME TO ECLIPSE” Airs Today",
      body: "Starting at 8:00 PM (JST) today, the development team will stream live gameplay.\nThey will show the appeal of investigation and combat without touching on key story moments.",
    },
    "dlc-deluxe-upgrade-pack": {
      title: "Deluxe Upgrade Pack Now Available",
      body: "An add-on pack with exclusive cosmetics and a digital art book is now available.\nPlease be careful not to purchase it in addition to the Deluxe Edition.",
    },
    "campaign-launch-giveaway": {
      title: "Launch Giveaway Campaign",
      body: "Follow and repost for a chance to be one of thirty winners of an original poster.\nEntries are open from {date:+0} to {date:+14}.",
    },
    "goods-launch-merch": {
      title: "Official Launch Merchandise Now on Sale",
      body: "A logo sticker, a key visual poster, and a C.S.B. pin badge are here.\nThey are now on sale at the official online store.",
    },
  },
} satisfies NewsMessages;

export default messages;
