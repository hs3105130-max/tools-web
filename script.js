const toolsData = [
    // === AI TOOLS (25) ===
    { name: "ChatGPT", category: "ai", type: "premium", icon: "🤖", description: "Universal AI for writing and coding.", platforms: ["Web", "App"], popularity: 100, reason: "Free to collect data; Paid for GPT-4 access.", url: "https://chatgpt.com", size: "Cloud-based", launchDate: "Nov 30, 2022", creator: "OpenAI (Sam Altman)", cost: "$540M+ (Initial Compute)", lastUpdate: "2 Days ago", whyUse: "Boosts productivity by 40% in coding and writing tasks.", earningPotential: "$2,000 - $10,000/mo (via AI Consultancy/Content)", topCountries: "USA, India, UK, Germany" },
    { name: "Claude AI", category: "ai", type: "premium", icon: "🧠", description: "Advanced reasoning and safe AI.", platforms: ["Web", "API"], popularity: 98, reason: "Free limit for safety testing; Paid for scale.", url: "https://claude.ai", size: "Cloud-based", launchDate: "Mar 14, 2023", creator: "Anthropic (Dario Amodei)", cost: "$4B+ (Investment)", lastUpdate: "Today (v3.5 Sonnet)", whyUse: "Best for complex data analysis and high-accuracy research.", earningPotential: "$3,000 - $15,000/mo (Data Analysis/Dev)", topCountries: "USA, Canada, Japan, UK" },
    { name: "Midjourney", category: "ai", type: "paid", icon: "🖼️", description: "Top-tier AI art generation.", platforms: ["Discord"], popularity: 95, reason: "High GPU costs for high-res art.", url: "https://midjourney.com", size: "Cloud-based", launchDate: "July 12, 2022", creator: "David Holz", cost: "$10M+ (Self-funded)", lastUpdate: "1 Week ago", whyUse: "Creates industry-leading visual assets for brands.", earningPotential: "$1,500 - $8,000/mo (Digital Art/Marketing)", topCountries: "China, USA, France, Brazil" },
    { name: "Stable Diffusion", category: "ai", type: "free", icon: "🌀", description: "Open source local AI image gen.", platforms: ["PC"], popularity: 82, reason: "Open weights for research freedom.", url: "https://stability.ai", size: "12.5 GB", launchDate: "Aug 22, 2022", creator: "CompVis (LMU Munich)", cost: "$20M+ (Research)", lastUpdate: "March 2024", whyUse: "Full control over local AI generation without censorship.", earningPotential: "$1,000 - $5,000/mo (Model Training/Custom Art)", topCountries: "Russia, Germany, USA, India" },
    { name: "Perplexity AI", category: "ai", type: "premium", icon: "🔍", description: "AI search engine with citations.", platforms: ["Web", "App"], popularity: 91, reason: "Free search; Paid for advanced models.", url: "https://perplexity.ai", size: "15 MB (App)", launchDate: "Aug 2022", creator: "Aravind Srinivas", cost: "$165M+ (Funding)", lastUpdate: "Yesterday", whyUse: "Real-time accuracy for researchers and journalists.", earningPotential: "$1,500 - $4,000/mo (Research Services)", topCountries: "USA, UK, Australia, Canada" },
    { name: "Jasper", category: "ai", type: "paid", icon: "✍️", description: "Enterprise AI for marketing content.", platforms: ["Web"], popularity: 85, reason: "High-yield business content generation.", url: "https://jasper.ai", size: "Cloud-based", launchDate: "Jan 2021", creator: "Dave Rogenmoser", cost: "$143M (Series A)", lastUpdate: "3 Days ago", whyUse: "Automates marketing copy at scale for big agencies.", earningPotential: "$4,000 - $12,000/mo (Agency Operations)", topCountries: "USA, UAE, Australia, UK" },
    { name: "Copy.ai", category: "ai", type: "premium", icon: "📝", description: "Fast copy for social media and blogs.", platforms: ["Web"], popularity: 87, reason: "Simplifies creative burnout.", url: "https://copy.ai", size: "Cloud-based", launchDate: "Oct 2020", creator: "Chris Lu / Paul Yacoubian", cost: "$13.9M (Seeding)", lastUpdate: "2 Weeks ago", whyUse: "Perfect for social media managers and independent bloggers.", earningPotential: "$500 - $3,000/mo (Content Gigs)", topCountries: "India, USA, UK, Pakistan" },
    { name: "Descript", category: "ai", type: "premium", icon: "🎙️", description: "AI video and podcast editor via text.", platforms: ["Win", "Mac"], popularity: 89, reason: "Complex AI transcribing and cloning.", url: "https://descript.com", size: "320 MB", launchDate: "Dec 2017", creator: "Andrew Mason", cost: "$50M+ (Valuation)", lastUpdate: "Today", whyUse: "Edit video by just deleting text - revolutionary for creators.", earningPotential: "$2,500 - $7,000/mo (Podcasting/YouTube Edits)", topCountries: "USA, Canada, UK, South Korea" },
    { name: "Otter.ai", category: "ai", type: "premium", icon: "🦦", description: "Real-time meeting notes and summary.", platforms: ["Web", "App"], popularity: 86, reason: "Corporate transcription services.", url: "https://otter.ai", size: "45 MB" },
    { name: "Synthesia", category: "ai", type: "paid", icon: "👤", description: "AI video creation with avatars.", platforms: ["Web"], popularity: 92, reason: "Saves thousands on video production.", url: "https://synthesia.io", size: "Cloud-based" },
    { name: "D-ID", category: "ai", type: "premium", icon: "🎥", description: "Animating photos into talking videos.", platforms: ["Web"], popularity: 84, reason: "Advanced face animation AI.", url: "https://d-id.com", size: "Cloud-based" },
    { name: "Runway Gen-2", category: "ai", type: "premium", icon: "🎬", description: "Text-to-video generation powerhouse.", platforms: ["Web"], popularity: 94, reason: "Next-gen video generation research.", url: "https://runwayml.com", size: "Cloud-based" },
    { name: "Luma Dream Machine", category: "ai", type: "premium", icon: "✨", description: "Realistic video generation from text.", platforms: ["Web"], popularity: 93, reason: "Extreme model training costs.", url: "https://lumalabs.ai", size: "Cloud-based" },
    { name: "GitHub Copilot", category: "ai", type: "paid", icon: "💻", description: "AI pair programmer for developers.", platforms: ["VS Code", "JetBrains"], popularity: 97, reason: "Massive productivity boost for devs.", url: "https://github.com/features/copilot", size: "Extension (MBs)" },
    { name: "Cursor", category: "ai", type: "premium", icon: "🖱️", description: "AI-first code editor for pioneers.", platforms: ["Win", "Mac", "Linux"], popularity: 96, reason: "Next-gen dev env with native AI.", url: "https://cursor.com", size: "180 MB" },
    { name: "Anthropic API", category: "ai", type: "paid", icon: "🖧", description: "Developer access to Claude models.", platforms: ["API"], popularity: 82, reason: "Compute power and model safety.", url: "https://anthropic.com", size: "Cloud-based" },
    { name: "Writesonic", category: "ai", type: "premium", icon: "🖋️", description: "SEO-optimized blogs and articles.", platforms: ["Web"], popularity: 88, reason: "High-speed marketing funnel tools.", url: "https://writesonic.com", size: "Cloud-based" },
    { name: "Fireflies.ai", category: "ai", type: "premium", icon: "🐝", description: "Voice analysis and meeting intelligence.", platforms: ["Web"], popularity: 81, reason: "Business workflow automation.", url: "https://fireflies.ai", size: "Cloud-based" },
    { name: "Gamma", category: "ai", type: "premium", icon: "📊", description: "AI-generated presentations and docs.", platforms: ["Web"], popularity: 90, reason: "Visual design automation.", url: "https://gamma.app", size: "Cloud-based" },
    { name: "Canva AI", category: "ai", type: "premium", icon: "🎨", description: "Magic design tools inside Canva.", platforms: ["Web", "App"], popularity: 99, reason: "Mass market creative AI.", url: "https://canva.com", size: "120 MB (App)" },
    { name: "Suno AI", category: "ai", type: "premium", icon: "🎵", description: "Realistic music and song generation.", platforms: ["Web"], popularity: 95, reason: "Complex audio neural networks.", url: "https://suno.com", size: "Cloud-based" },
    { name: "Udio", category: "ai", type: "premium", icon: "🎸", description: "High-fidelity AI music creation.", platforms: ["Web"], popularity: 92, reason: "Next-gen audio synthesis.", url: "https://udio.com", size: "Cloud-based" },
    { name: "Murf AI", category: "ai", type: "premium", icon: "🗣️", description: "Voiceovers with studio-quality AI.", platforms: ["Web"], popularity: 86, reason: "Professional voice synthesis fees.", url: "https://murf.ai", size: "Cloud-based" },
    { name: "ElevenLabs", category: "ai", type: "premium", icon: "🎤", description: "The best AI voice cloning and TTS.", platforms: ["Web", "API"], popularity: 98, reason: "Unmatched vocal realism technology.", url: "https://elevenlabs.io", size: "Cloud-based" },
    { name: "Quillbot", category: "ai", type: "premium", icon: "✒️", description: "AI paraphrasing and summarizing tool.", platforms: ["Web", "Extension"], popularity: 94, reason: "Academic and creative writing support.", url: "https://quillbot.com", size: "Cloud-based" },

    // === EXTENSIONS (50 PROFESSIONALS) ===
    { name: "Grammarly", category: "extension", type: "premium", icon: "✍️", description: "Fixes grammar and spelling mistakes instantly.", platforms: ["Chrome", "Edge", "Safari"], popularity: 98, reason: "Essential writing support.", url: "https://grammarly.com", size: "15 MB" },
    { name: "Keepa", category: "extension", type: "premium", icon: "📉", description: "Amazon price tracker and history charts.", platforms: ["Chrome", "Edge"], popularity: 87, reason: "Comprehensive shopping data.", url: "https://keepa.com", size: "8 MB" },
    { name: "Loom", category: "extension", type: "premium", icon: "🎥", description: "One-click screen and webcam recording.", platforms: ["Chrome"], popularity: 92, reason: "Video communication convenience.", url: "https://loom.com", size: "12 MB" },
    { name: "uBlock Origin", category: "extension", type: "free", icon: "🛡️", description: "The most efficient ad and tracker blocker.", platforms: ["Chrome", "Firefox"], popularity: 99, reason: "Personal privacy and speed.", url: "https://ublockorigin.com", size: "2 MB" },
    { name: "LastPass", category: "extension", type: "premium", icon: "🔐", description: "Password manager that syncs across devices.", platforms: ["Chrome", "Edge"], popularity: 90, reason: "Security management.", url: "https://lastpass.com", size: "10 MB" },
    { name: "Dark Reader", category: "extension", type: "free", icon: "🌙", description: "Enables dark mode for every website.", platforms: ["Chrome", "Firefox", "Edge"], popularity: 95, reason: "Eye comfort for developers.", url: "https://darkreader.org", size: "3 MB" },
    { name: "ColorZilla", category: "extension", type: "free", icon: "🎨", description: "Advanced eyedropper and color picker.", platforms: ["Chrome", "Firefox"], popularity: 85, reason: "Design workflow efficiency.", url: "https://colorzilla.com", size: "4 MB" },
    { name: "Wappalyzer", category: "extension", type: "premium", icon: "🌐", description: "Reveals technologies used on any website.", platforms: ["Chrome", "Edge"], popularity: 88, reason: "Tech stack research.", url: "https://wappalyzer.com", size: "6 MB" },
    { name: "Detailed SEO", category: "extension", type: "free", icon: "🔍", description: "Quick SEO insights for any webpage.", platforms: ["Chrome"], popularity: 82, reason: "Rapid SEO auditing.", url: "https://detailed.com/extension", size: "5 MB" },
    { name: "Honey", category: "extension", type: "free", icon: "🍯", description: "Finds and applies coupons automatically.", platforms: ["Chrome", "Safari"], popularity: 96, reason: "Affiliate marketing model.", url: "https://joinhoney.com", size: "14 MB" },
    { name: "Save to Pocket", category: "extension", type: "premium", icon: "📂", description: "Save articles and videos to read later.", platforms: ["Chrome", "Firefox"], popularity: 84, reason: "Content curation.", url: "https://getpocket.com", size: "7 MB" },
    { name: "SimilarWeb", category: "extension", type: "premium", icon: "📊", description: "Check website traffic and engagement stats.", platforms: ["Chrome"], popularity: 89, reason: "High-end traffic analytics.", url: "https://similarweb.com", size: "12 MB" },
    { name: "Keywords Everywhere", category: "extension", type: "paid", icon: "🔑", description: "Keyword search volume and CPC data.", platforms: ["Chrome"], popularity: 81, reason: "Premium keyword data source.", url: "https://keywordseverywhere.com", size: "4 MB" },
    { name: "Pushbullet", category: "extension", type: "premium", icon: "📲", description: "Sync notifications and files between devices.", platforms: ["Chrome"], popularity: 78, reason: "Cross-platform connectivity.", url: "https://pushbullet.com", size: "9 MB" },
    { name: "Toby", category: "extension", type: "free", icon: "📑", description: "Organize your browser tabs into collections.", platforms: ["Chrome"], popularity: 80, reason: "Tab management productivity.", url: "https://gettoby.com", size: "11 MB" },
    { name: "Speedtest by Ookla", category: "extension", type: "free", icon: "⚡", description: "Check internet speed directly in browser.", platforms: ["Chrome"], popularity: 94, reason: "Fast internet benchmarking.", url: "https://speedtest.net", size: "6 MB" },
    { name: "Bitly", category: "extension", type: "premium", icon: "🔗", description: "Create short, trackable links from any page.", platforms: ["Chrome"], popularity: 87, reason: "Link management and tracking.", url: "https://bitly.com", size: "5 MB" },
    { name: "Momentum", category: "extension", type: "premium", icon: "🏜️", description: "Beautiful new tab with productivity focus.", platforms: ["Chrome", "Edge"], popularity: 91, reason: "Visual productivity encouragement.", url: "https://momentumdash.com", size: "22 MB" },
    { name: "MozBar", category: "extension", type: "premium", icon: "Ⓜ️", description: "The legendary SEO dashboard for Chrome.", platforms: ["Chrome"], popularity: 85, reason: "Industry-standard SEO metrics.", url: "https://moz.com", size: "18 MB" },
    { name: "Web Developer", category: "extension", type: "free", icon: "🛠️", description: "Adds a toolbar with various web dev tools.", platforms: ["Chrome", "Firefox"], popularity: 76, reason: "Free dev utility suite.", url: "https://chrispederick.com", size: "8 MB" },
    { name: "Vimium", category: "extension", type: "free", icon: "⌨️", description: "Control Chrome entirely with your keyboard.", platforms: ["Chrome"], popularity: 70, reason: "Efficient navigation for power users.", url: "https://vimium.github.io", size: "2 MB" },
    { name: "RescueTime", category: "extension", type: "premium", icon: "⏳", description: "Tracks time spent on websites for focus.", platforms: ["Chrome"], popularity: 77, reason: "Productivity tracking data.", url: "https://rescuetime.com", size: "11 MB" },
    { name: "Ahrefs SEO Toolbar", category: "extension", type: "premium", icon: "📉", description: "On-page SEO reports and keyword data.", platforms: ["Chrome"], popularity: 86, reason: "Professional SEO analysis.", url: "https://ahrefs.com/seo-toolbar", size: "16 MB" },
    { name: "Check My Links", category: "extension", type: "free", icon: "🔗", description: "Quickly scans for broken links on a page.", platforms: ["Chrome"], popularity: 74, reason: "Utility for web maintenance.", url: "https://checkmylinks.com", size: "4 MB" },
    { name: "Evernote Web Clipper", category: "extension", type: "premium", icon: "🐘", description: "Save anything you see online to Evernote.", platforms: ["Chrome"], popularity: 88, reason: "Research filing system.", url: "https://evernote.com/web-clipper", size: "20 MB" },
    { name: "Buffer", category: "extension", type: "premium", icon: "📂", description: "Schedule social media posts from any page.", platforms: ["Chrome"], popularity: 83, reason: "Social media marketing workflow.", url: "https://buffer.com", size: "9 MB" },
    { name: "Hunter (Email Finder)", category: "extension", type: "premium", icon: "🎯", description: "Find email addresses behind any website.", platforms: ["Chrome"], popularity: 82, reason: "Cold outreach and sales.", url: "https://hunter.io", size: "7 MB" },
    { name: "VidIQ", category: "extension", type: "premium", icon: "📹", description: "The ultimate tool for YouTube creators.", platforms: ["Chrome"], popularity: 93, reason: "Video analytics and SEO.", url: "https://vidiq.com", size: "25 MB" },
    { name: "Canva for Chrome", category: "extension", type: "free", icon: "🎨", description: "Quickly design social posts from a tab.", platforms: ["Chrome"], popularity: 91, reason: "Express design tool.", url: "https://canva.com", size: "10 MB" },
    { name: "Google Translate", category: "extension", type: "free", icon: "🌐", description: "Translate specific text or entire pages.", platforms: ["Chrome"], popularity: 99, reason: "Global accessibility.", url: "https://translate.google.com", size: "4 MB" },
    { name: "Window Resizer", category: "extension", type: "free", icon: "📏", description: "Resize browser window for testing.", platforms: ["Chrome"], popularity: 73, reason: "Responsive design testing.", url: "https://windowresizer.com", size: "3 MB" },
    { name: "JSON Viewer", category: "extension", type: "free", icon: "📜", description: "Beautifully formats JSON data in browser.", platforms: ["Chrome"], popularity: 75, reason: "Developer-centric data viewing.", url: "https://github.com", size: "2 MB" },
    { name: "Noisli", category: "extension", type: "premium", icon: "🌧️", description: "Ambient noise generator for focus.", platforms: ["Chrome"], popularity: 80, reason: "Environmental audio control.", url: "https://noisli.com", size: "14 MB" },
    { name: "Forest", category: "extension", type: "free", icon: "🌲", description: "Gamified focus timer.", platforms: ["Chrome"], popularity: 89, reason: "Psychological focus habits.", url: "https://forestapp.cc", size: "13 MB" },
    { name: "HTTPS Everywhere", category: "extension", type: "free", icon: "🔒", description: "Force secure connections automatedly.", platforms: ["Chrome", "Firefox"], popularity: 92, reason: "Security and data encryption.", url: "https://eff.org", size: "4 MB" },
    { name: "AdBlock Plus", category: "extension", type: "free", icon: "🛑", description: "Classic ad blocker for a cleaner web.", platforms: ["Chrome", "Firefox"], popularity: 94, reason: "Crowdsourced filter lists.", url: "https://adblockplus.org", size: "9 MB" },
    { name: "Scribe", category: "extension", type: "premium", icon: "📝", description: "Auto-generate step-by-step guides.", platforms: ["Chrome"], popularity: 84, reason: "Knowledge base automation.", url: "https://scribehow.com", size: "16 MB" },
    { name: "GoFullPage", category: "extension", type: "premium", icon: "📸", description: "Capture a full-page screenshot as PDF.", platforms: ["Chrome"], popularity: 91, reason: "Professional page archiving.", url: "https://gofullpage.com", size: "6 MB" },
    { name: "WhatFont", category: "extension", type: "free", icon: "🔤", description: "Identity fonts on any website easily.", platforms: ["Chrome"], popularity: 82, reason: "Typography identification.", url: "https://whatfontis.com", size: "3 MB" },
    { name: "Ghostery", category: "extension", type: "free", icon: "👻", description: "Block intrusive trackers and ads.", platforms: ["Chrome", "Edge"], popularity: 86, reason: "Privacy auditing visibility.", url: "https://ghostery.com", size: "12 MB" },
    { name: "Honeybee", category: "extension", type: "paid", icon: "🐝", description: "Premium recruitment tool integration.", platforms: ["Chrome"], popularity: 55, reason: "Corporate recruitment SaaS.", url: "https://honeybee.com", size: "11 MB" },
    { name: "Speechify", category: "extension", type: "premium", icon: "🔊", description: "Read any webpage out loud with AI voices.", platforms: ["Chrome"], popularity: 89, reason: "Audio learning and accessibility.", url: "https://speechify.com", size: "32 MB" },
    { name: "DuckDuckGo Privacy Essentials", category: "extension", type: "free", icon: "🦆", description: "Privacy-first search and blocking.", platforms: ["Chrome", "Firefox"], popularity: 90, reason: "Anti-Google tracking approach.", url: "https://duckduckgo.com", size: "8 MB" },
    { name: "ClickUp Extension", category: "extension", type: "free", icon: "🔝", description: "Create tasks directly from the toolbar.", platforms: ["Chrome"], popularity: 87, reason: "Productivity management integration.", url: "https://clickup.com", size: "14 MB" },
    { name: "Awesome Screenshot", category: "extension", type: "premium", icon: "🖼️", description: "Screen capture and video recording combo.", platforms: ["Chrome"], popularity: 84, reason: "Visual communication suite.", url: "https://awesomescreenshot.com", size: "18 MB" },
    { name: "StayFocusd", category: "extension", type: "free", icon: "⌛", description: "Limits time spent on distracting websites.", platforms: ["Chrome"], popularity: 79, reason: "Self-discipline reinforcement.", url: "https://stayfocusd.com", size: "5 MB" },
    { name: "Library Extension", category: "extension", type: "free", icon: "📚", description: "Check your local library while on Amazon.", platforms: ["Chrome"], popularity: 68, reason: "Eco-friendly/Savings tool.", url: "https://libraryextension.com", size: "7 MB" },
    { name: "Postman Interceptor", category: "extension", type: "free", icon: "📡", description: "Capture browser requests for Postman.", platforms: ["Chrome"], popularity: 81, reason: "Advanced API testing support.", url: "https://postman.com", size: "11 MB" },
    { name: "User-Agent Switcher", category: "extension", type: "free", icon: "🔄", description: "Change browser user agent for debugging.", platforms: ["Chrome"], popularity: 72, reason: "Cross-device testing utility.", url: "https://chrome.google.com", size: "4 MB" },
    { name: "OneTab", category: "extension", type: "free", icon: "💾", description: "Collapse all tabs to save RAM memory.", platforms: ["Chrome", "Firefox"], popularity: 95, reason: "Hardware resources optimization.", url: "https://one-tab.com", size: "2 MB" },

    // === GRAPHICS (25) ===
    { name: "Adobe Photoshop", category: "graphics", type: "paid", icon: "📷", description: "Industry standard for image editing.", platforms: ["Win", "Mac"], popularity: 98, reason: "Professional tool with AI features.", url: "https://adobe.com/photoshop", size: "2.5 GB" },
    { name: "Canva", category: "graphics", type: "premium", icon: "🎨", description: "Drag-and-drop design for everyone.", platforms: ["Web", "App"], popularity: 99, reason: "Massive template library.", url: "https://canva.com", size: "120 MB (App)" },
    { name: "Affinity Photo", category: "graphics", type: "paid", icon: "💎", description: "Professional alternative to Photoshop.", platforms: ["Win", "Mac", "iPad"], popularity: 75, reason: "One-time purchase; no subscription.", url: "https://affinity.serif.com", size: "1.2 GB" },
    { name: "Figma (Design)", category: "graphics", type: "premium", icon: "🔗", description: "Collaborative interface design tool.", platforms: ["Web", "Win", "Mac"], popularity: 96, reason: "Real-time vector collaboration.", url: "https://figma.com", size: "85 MB" },
    { name: "Adobe Illustrator", category: "graphics", type: "paid", icon: "🖋️", description: "Standard for vector art and logos.", platforms: ["Win", "Mac"], popularity: 94, reason: "Creative Cloud ecosystem.", url: "https://adobe.com/illustrator", size: "2 GB" },
    { name: "GIMP", category: "graphics", type: "free", icon: "🐕", description: "Open-source image manipulation program.", platforms: ["Win", "Mac", "Linux"], popularity: 68, reason: "Community open-source project.", url: "https://gimp.org", size: "260 MB" },
    { name: "CorelDRAW", category: "graphics", type: "paid", icon: "🖌️", description: "Professional vector graphics software.", platforms: ["Win", "Mac"], popularity: 72, reason: "Precision tools for print design.", url: "https://coreldraw.com", size: "1.8 GB" },
    { name: "Krita", category: "graphics", type: "free", icon: "🎨", description: "Professional open-source painting tool.", platforms: ["Win", "Mac", "Linux"], popularity: 79, reason: "Designed by artists for free painting.", url: "https://krita.org", size: "150 MB" },
    { name: "Inkscape", category: "graphics", type: "free", icon: "✒️", description: "Open-source vector graphics editor.", platforms: ["Win", "Mac", "Linux"], popularity: 65, reason: "SVG format focus for free vectors.", url: "https://inkscape.org", size: "120 MB" },
    { name: "Blender (2D)", category: "graphics", type: "free", icon: "🟠", description: "3D suite with powerful 2D drawing.", platforms: ["Win", "Mac", "Linux"], popularity: 88, reason: "Hybrid 2D/3D workspace.", url: "https://blender.org", size: "450 MB" },
    { name: "Pixlr", category: "graphics", type: "premium", icon: "🎞️", description: "Online photo editor and design tool.", platforms: ["Web"], popularity: 82, reason: "Free quick browser editing.", url: "https://pixlr.com", size: "Cloud-based" },
    { name: "Sketch", category: "graphics", type: "paid", icon: "💎", description: "MacOS only vector UI design tool.", platforms: ["Mac"], popularity: 78, reason: "Optimized for Apple ecosystem.", url: "https://sketch.com", size: "90 MB" },
    { name: "Photopea", category: "graphics", type: "free", icon: "🥔", description: "Browser-based Photoshop clone.", platforms: ["Web"], popularity: 91, reason: "Ad-supported professional tools.", url: "https://photopea.com", size: "Cloud-based" },
    { name: "Gravit Designer", category: "graphics", type: "premium", icon: "📐", description: "Cross-platform vector design tool.", platforms: ["Web", "Win", "Mac"], popularity: 62, reason: "Cloud-sync vector design.", url: "https://designer.io", size: "Cloud-based" },
    { name: "Vectr", category: "graphics", type: "free", icon: "📏", description: "Simple online vector graphics editor.", platforms: ["Web"], popularity: 58, reason: "Beginner-friendly free vectors.", url: "https://vectr.com", size: "Cloud-based" },
    { name: "Adobe Express", category: "graphics", type: "premium", icon: "⚡", description: "Fast design for social and web.", platforms: ["Web", "App"], popularity: 87, reason: "Stock asset integration.", url: "https://adobe.com/express", size: "110 MB" },
    { name: "Stencil", category: "graphics", type: "paid", icon: "🏛️", description: "Social media marketing design tool.", platforms: ["Web"], popularity: 54, reason: "Marketing niche automation.", url: "https://getstencil.com", size: "Cloud-based" },
    { name: "Snappa", category: "graphics", type: "premium", icon: "📸", description: "Create social media graphics fast.", platforms: ["Web"], popularity: 61, reason: "High-speed graphic generation.", url: "https://snappa.com", size: "Cloud-based" },
    { name: "Crello", category: "graphics", type: "premium", icon: "📽️", description: "VistaCreate's graphic and video design.", platforms: ["Web"], popularity: 74, reason: "Affordable premium assets.", url: "https://create.vista.com", size: "Cloud-based" },
    { name: "Procreate", category: "graphics", type: "paid", icon: "🎨", description: "Leading digital illustration for iPad.", platforms: ["iPad"], popularity: 96, reason: "Mobile professional art engine.", url: "https://procreate.com", size: "400 MB" },
    { name: "Fotor", category: "graphics", type: "premium", icon: "📷", description: "AI-powered photo editing and design.", platforms: ["Web", "App"], popularity: 83, reason: "AI filters and enhancements.", url: "https://fotor.com", size: "85 MB" },
    { name: "BeFunky", category: "graphics", type: "premium", icon: "🖌️", description: "Collage maker and photo editor.", platforms: ["Web"], popularity: 71, reason: "Simple creative tools suite.", url: "https://befunky.com", size: "Cloud-based" },
    { name: "Geeqie", category: "graphics", type: "free", icon: "🖼️", description: "Lightweight image viewer for Linux/Mac.", platforms: ["Linux", "Mac"], popularity: 45, reason: "Community utility tool.", url: "https://geeqie.org", size: "15 MB" },
    { name: "RawTherapee", category: "graphics", type: "free", icon: "💿", description: "Professional RAW photo processing.", platforms: ["Win", "Mac", "Linux"], popularity: 52, reason: "Open-source RAW development.", url: "https://rawtherapee.com", size: "80 MB" },
    { name: "Darktable", category: "graphics", type: "free", icon: "📷", description: "Open-source photography workflow application.", platforms: ["Win", "Mac", "Linux"], popularity: 59, reason: "Advanced non-destructive RAW editing.", url: "https://darktable.org", size: "110 MB" },

    // === UI/UX (25) ===
    { name: "Figma", category: "uiux", type: "premium", icon: "🎨", description: "Design, prototype, and gather feedback in one place.", platforms: ["Web", "Win", "Mac"], popularity: 99, reason: "The industry standard for collaboration.", url: "https://figma.com", size: "85 MB" },
    { name: "Adobe XD", category: "uiux", type: "paid", icon: "💎", description: "Fast, powerful UX design and prototyping.", platforms: ["Win", "Mac"], popularity: 82, reason: "Deep integration with Creative Cloud.", url: "https://adobe.com/xd", size: "450 MB" },
    { name: "Principle", category: "uiux", type: "paid", icon: "🎞️", description: "Animated and interactive UI design.", platforms: ["Mac"], popularity: 64, reason: "High-end motion design focus.", url: "https://principleformac.com", size: "12 MB" },
    { name: "InVision", category: "uiux", type: "premium", icon: "🖼️", description: "Digital product design platform.", platforms: ["Web"], popularity: 75, reason: "Classic prototyping and boards.", url: "https://invisionapp.com", size: "Cloud-based" },
    { name: "Axure RP", category: "uiux", type: "paid", icon: "📐", description: "Complex wireframing and prototyping.", platforms: ["Win", "Mac"], popularity: 61, reason: "Power tools for UX professionals.", url: "https://axure.com", size: "135 MB" },
    { name: "Marvel", category: "uiux", type: "premium", icon: "🦸", description: "Rapid prototyping and user testing.", platforms: ["Web"], popularity: 70, reason: "Simplifies the handoff process.", url: "https://marvelapp.com", size: "Cloud-based" },
    { name: "Balsamiq", category: "uiux", type: "paid", icon: "✏️", description: "Low-fidelity wireframing software.", platforms: ["Web", "Win", "Mac"], popularity: 68, reason: "Focus on structure over aesthetics.", url: "https://balsamiq.com", size: "25 MB" },
    { name: "Maze", category: "uiux", type: "premium", icon: "🧩", description: "Continuous user research platform.", platforms: ["Web"], popularity: 84, reason: "Actionable data for designers.", url: "https://maze.co", size: "Cloud-based" },
    { name: "Zeplin", category: "uiux", type: "premium", icon: "🌩️", description: "Handoff designs and styleguides.", platforms: ["Web", "Win", "Mac"], popularity: 79, reason: "Bridge between design and dev.", url: "https://zeplin.io", size: "65 MB" },
    { name: "Framer", category: "uiux", type: "premium", icon: "🧱", description: "Interactive prototyping and site building.", platforms: ["Web"], popularity: 91, reason: "Web-native design engine.", url: "https://framer.com", size: "Cloud-based" },
    { name: "Origami Studio", category: "uiux", type: "free", icon: "📄", description: "Design, animate, and prototype.", platforms: ["Mac"], popularity: 58, reason: "Built by Facebook designers for pro motion.", url: "https://origami.design", size: "210 MB" },
    { name: "Framer Motion", category: "uiux", type: "free", icon: "🏃", description: "Library for React motion design.", platforms: ["Code"], popularity: 86, reason: "Open-source animation engine.", url: "https://framer.com/motion", size: "N/A" },
    { name: "LottieFiles", category: "uiux", type: "premium", icon: "🏃", description: "Lightweight animations for apps.", platforms: ["Web", "App"], popularity: 93, reason: "Scalable vector animation assets.", url: "https://lottiefiles.com", size: "Cloud-based" },
    { name: "Hotjar", category: "uiux", type: "premium", icon: "🔥", description: "Heatmaps and visitor recordings.", platforms: ["Web"], popularity: 89, reason: "Visualizing user behavior on site.", url: "https://hotjar.com", size: "Cloud-based" },
    { name: "Optimizely", category: "uiux", type: "paid", icon: "🧪", description: "A/B testing and experience optimization.", platforms: ["Web"], popularity: 72, reason: "Enterprise-level testing software.", url: "https://optimizely.com", size: "Cloud-based" },
    { name: "Justinmind", category: "uiux", type: "premium", icon: "🧠", description: "All-in-one prototyping tool.", platforms: ["Web", "Win", "Mac"], popularity: 55, reason: "Rich interactive prototyping.", url: "https://justinmind.com", size: "180 MB" },
    { name: "UXPin", category: "uiux", type: "paid", icon: "📍", description: "Merge design and code components.", platforms: ["Web", "Win", "Mac"], popularity: 67, reason: "Consistency across product teams.", url: "https://uxpin.com", size: "95 MB" },
    { name: "Proto.io", category: "uiux", type: "paid", icon: "📱", description: "High-fidelity mobile prototyping.", platforms: ["Web"], popularity: 63, reason: "Interactive mobile app demos.", url: "https://proto.io", size: "Cloud-based" },
    { name: "Whimsical", category: "uiux", type: "premium", icon: "🌀", description: "Unified workspace for visual collaboration.", platforms: ["Web"], popularity: 88, reason: "Combines flowcharts and wireframes.", url: "https://whimsical.com", size: "Cloud-based" },
    { name: "Moqups", category: "uiux", type: "premium", icon: "📑", description: "Collaborative design and planning.", platforms: ["Web"], popularity: 59, reason: "Fast wireframing for teams.", url: "https://moqups.com", size: "Cloud-based" },
    { name: "Webflow", category: "uiux", type: "premium", icon: "🌐", description: "Design-led visual web development.", platforms: ["Web"], popularity: 95, reason: "Professional site output without code.", url: "https://webflow.com", size: "Cloud-based" },
    { name: "Dovetail", category: "uiux", type: "paid", icon: "🕊️", description: "Customer research data platform.", platforms: ["Web"], popularity: 71, reason: "Centralizing research insights.", url: "https://dovetailapp.com", size: "Cloud-based" },
    { name: "UserTesting", category: "uiux", type: "paid", icon: "🗣️", description: "Direct video feedback from users.", platforms: ["Web"], popularity: 80, reason: "High-quality user panel services.", url: "https://usertesting.com", size: "Cloud-based" },
    { name: "Lookback", category: "uiux", type: "paid", icon: "👀", description: "User research recording and streaming.", platforms: ["Web", "Mobile"], popularity: 64, reason: "Live moderated testing sessions.", url: "https://lookback.io", size: "Cloud-based" },
    { name: "Optimal Workshop", category: "uiux", type: "premium", icon: "⚙️", description: "Information architecture testing.", platforms: ["Web"], popularity: 52, reason: "Scientific approach to navigation.", url: "https://optimalworkshop.com", size: "Cloud-based" },

    // === MARKETING (25) ===
    { name: "HubSpot", category: "marketing", type: "premium", icon: "🧡", description: "CRM, sales, and marketing suite.", platforms: ["Web", "App"], popularity: 97, reason: "Unified customer data hub.", url: "https://hubspot.com", size: "Cloud-based" },
    { name: "Mailchimp", category: "marketing", type: "premium", icon: "🐒", description: "Email marketing and automation.", platforms: ["Web", "App"], popularity: 94, reason: "Easiest start for email campaigns.", url: "https://mailchimp.com", size: "Cloud-based" },
    { name: "SEMrush", category: "marketing", type: "paid", icon: "📊", description: "SEO, PPC, and content marketing platform.", platforms: ["Web"], popularity: 91, reason: "Deep competitive data analytics.", url: "https://semrush.com", size: "Cloud-based" },
    { name: "Google Analytics 4", category: "marketing", type: "free", icon: "📈", description: "Advanced website traffic analysis.", platforms: ["Web", "App"], popularity: 99, reason: "Essential data tracking standard.", url: "https://analytics.google.com", size: "Cloud-based" },
    { name: "Salesforce", category: "marketing", type: "paid", icon: "☁️", description: "World's #1 CRM and marketing cloud.", platforms: ["Web", "App"], popularity: 93, reason: "Enterprise scale and automation.", url: "https://salesforce.com", size: "Cloud-based" },
    { name: "Aardvark", category: "marketing", type: "paid", icon: "🐜", description: "B2B prospecting and lead gen software.", platforms: ["Web"], popularity: 48, reason: "Niche sales automation product.", url: "https://aardvark.com", size: "Cloud-based" },
    { name: "Hootsuite", category: "marketing", type: "paid", icon: "🦉", description: "Social media management dashboard.", platforms: ["Web", "App"], popularity: 85, reason: "Multi-network social scheduling.", url: "https://hootsuite.com", size: "Cloud-based" },
    { name: "Sprout Social", category: "marketing", type: "paid", icon: "🌱", description: "Deep social media analytics and listening.", platforms: ["Web", "App"], popularity: 88, reason: "Enterprise-grade social data.", url: "https://sproutsocial.com", size: "Cloud-based" },
    { name: "Klaviyo", category: "marketing", type: "premium", icon: "✉️", description: "E-commerce focused email marketing.", platforms: ["Web"], popularity: 84, reason: "Precision e-commerce automation.", url: "https://klaviyo.com", size: "Cloud-based" },
    { name: "Zapier", category: "marketing", type: "premium", icon: "⚡", description: "Automation of tasks across thousands of apps.", platforms: ["Web"], popularity: 96, reason: "Connecting the entire marketing stack.", url: "https://zapier.com", size: "Cloud-based" },
    { name: "Make (Integromat)", category: "marketing", type: "premium", icon: "🧩", description: "Visual automation and workflow builder.", platforms: ["Web"], popularity: 89, reason: "More complex and affordable Zapier alternative.", url: "https://make.com", size: "Cloud-based" },
    { name: "ClickFunnels", category: "marketing", type: "paid", icon: "🌪️", description: "Sales funnel builder for entrepreneurs.", platforms: ["Web"], popularity: 82, reason: "Leading direct-response landing pages.", url: "https://clickfunnels.com", size: "Cloud-based" },
    { name: "Unbounce", category: "marketing", type: "paid", icon: "🏀", description: "High-converting landing page platform.", platforms: ["Web"], popularity: 76, reason: "AI-powered landing page optimization.", url: "https://unbounce.com", size: "Cloud-based" },
    { name: "Instapage", category: "marketing", type: "paid", icon: "📄", description: "Post-click automation for ad campaigns.", platforms: ["Web"], popularity: 73, reason: "Maximizing ROI for paid search ads.", url: "https://instapage.com", size: "Cloud-based" },
    { name: "AdEspresso", category: "marketing", type: "paid", icon: "☕", description: "Facebook and Google ad testing platform.", platforms: ["Web"], popularity: 69, reason: "Simplifying complex ad testing.", url: "https://adespresso.com", size: "Cloud-based" },
    { name: "Crazy Egg", category: "marketing", type: "paid", icon: "🍳", description: "Snapshot heatmaps and A/B testing.", platforms: ["Web"], popularity: 78, reason: "Optimizing website conversions visually.", url: "https://crazyegg.com", size: "Cloud-based" },
    { name: "Leadpages", category: "marketing", type: "paid", icon: "🏆", description: "Small business landing page builder.", platforms: ["Web"], popularity: 81, reason: "Affordable and fast lead generation.", url: "https://leadpages.com", size: "Cloud-based" },
    { name: "Trello", category: "marketing", type: "premium", icon: "📋", description: "Visual project and task management.", platforms: ["Web", "App"], popularity: 92, reason: "Simple kanban boards for teams.", url: "https://trello.com", size: "Cloud-based" },
    { name: "Asana", category: "marketing", type: "premium", icon: "🎯", description: "Work management and project tracking.", platforms: ["Web", "App"], popularity: 90, reason: "Complex project structure and tracking.", url: "https://asana.com", size: "Cloud-based" },
    { name: "Monday.com", category: "marketing", type: "premium", icon: "📅", description: "Customizable OS for work and teams.", platforms: ["Web", "App"], popularity: 93, reason: "Extreme visual customization of workflows.", url: "https://monday.com", size: "Cloud-based" },
    { name: "SurveyMonkey", category: "marketing", type: "premium", icon: "🐒", description: "Online survey and feedback collector.", platforms: ["Web", "App"], popularity: 95, reason: "Standard for gathering market research.", url: "https://surveymonkey.com", size: "Cloud-based" },
    { name: "Typeform", category: "marketing", type: "premium", icon: "🔡", description: "Beautiful and conversational online forms.", platforms: ["Web"], popularity: 91, reason: "Higher conversion rate on forms.", url: "https://typeform.com", size: "Cloud-based" },
    { name: "Slack", category: "marketing", type: "premium", icon: "💬", description: "Team communication and collaboration hub.", platforms: ["Web", "App", "Win", "Mac"], popularity: 98, reason: "Central business chat and apps integration.", url: "https://slack.com", size: "150 MB" },
    { name: "Intercom", category: "marketing", type: "paid", icon: "📬", description: "Customer messaging and live chat platform.", platforms: ["Web", "App"], popularity: 87, reason: "Advanced customer relationship software.", url: "https://intercom.com", size: "Cloud-based" },
    { name: "ActiveCampaign", category: "marketing", type: "paid", icon: "📩", description: "Combined email marketing and sales CRM.", platforms: ["Web"], popularity: 89, reason: "Deep behavior-based automation tools.", url: "https://activecampaign.com", size: "Cloud-based" },

    // === WEB BUILD (25) ===
    { name: "Visual Studio Code", category: "web", type: "free", icon: "💻", description: "The world's favorite code editor.", platforms: ["Win", "Mac", "Linux"], popularity: 99, reason: "Open-source with massive extension support.", url: "https://code.visualstudio.com", size: "95 MB" },
    { name: "Sublime Text", category: "web", type: "paid", icon: "📄", description: "Sophisticated text editor for code.", platforms: ["Win", "Mac", "Linux"], popularity: 88, reason: "Ultra-fast and stable performance.", url: "https://sublimetext.com", size: "22 MB" },
    { name: "WebStorm", category: "web", type: "paid", icon: "🌩️", description: "The smartest JavaScript IDE.", platforms: ["Win", "Mac", "Linux"], popularity: 76, reason: "Enterprise-grade dev features built-in.", url: "https://jetbrains.com/webstorm", size: "650 MB" },
    { name: "PyCharm", category: "web", type: "premium", icon: "🐍", description: "IDE for professional Python development.", platforms: ["Win", "Mac", "Linux"], popularity: 84, reason: "Full toolkit for Python/Django web devs.", url: "https://jetbrains.com/pycharm", size: "720 MB" },
    { name: "IntelliJ IDEA", category: "web", type: "premium", icon: "💎", description: "The premier Java IDE.", platforms: ["Win", "Mac", "Linux"], popularity: 82, reason: "Smartest code analysis for JVM devs.", url: "https://jetbrains.com/idea", size: "850 MB" },
    { name: "Firebase", category: "web", type: "premium", icon: "🔥", description: "Google's backend-as-a-service platform.", platforms: ["Web", "API"], popularity: 96, reason: "Rapid app development and scaling.", url: "https://firebase.google.com", size: "Cloud-based" },
    { name: "Vercel", category: "web", type: "premium", icon: "▲", description: "Optimal hosting for React and Next.js.", platforms: ["Web"], popularity: 95, reason: "Extreme developer experience focus.", url: "https://vercel.com", size: "Cloud-based" },
    { name: "Netlify", category: "web", type: "premium", icon: "◈", description: "Easily deploy modern web projects.", platforms: ["Web"], popularity: 92, reason: "Standard for Jamstack deployments.", url: "https://netlify.com", size: "Cloud-based" },
    { name: "Heroku", category: "web", type: "paid", icon: "💜", description: "Cloud platform for app hosting.", platforms: ["Web"], popularity: 70, reason: "Simple PaaS for developer apps.", url: "https://heroku.com", size: "Cloud-based" },
    { name: "DigitalOcean", category: "web", type: "paid", icon: "🌊", description: "Simple cloud infrastructure for devs.", platforms: ["Web"], popularity: 86, reason: "Reliable VMs and managed databases.", url: "https://digitalocean.com", size: "Cloud-based" },
    { name: "AWS (Amazon Web Services)", category: "web", type: "premium", icon: "☁️", description: "The largest cloud provider globally.", platforms: ["Web", "API"], popularity: 98, reason: "The backbone of the modern internet.", url: "https://aws.amazon.com", size: "Cloud-based" },
    { name: "Google Cloud Platform", category: "web", type: "premium", icon: "🌩️", description: "Compute, data, and machine learning.", platforms: ["Web", "API"], popularity: 94, reason: "Integrates with Google's massive network.", url: "https://cloud.google.com", size: "Cloud-based" },
    { name: "Microsoft Azure", category: "web", type: "premium", icon: "🟦", description: "Enterprise-grade cloud services.", platforms: ["Web", "API"], popularity: 93, reason: "The default choice for corporate infra.", url: "https://azure.microsoft.com", size: "Cloud-based" },
    { name: "Postman", category: "web", type: "premium", icon: "📡", description: "Essential tool for API development.", platforms: ["Win", "Mac", "Linux", "Web"], popularity: 97, reason: "Collaborative platform for API lifecycle.", url: "https://postman.com", size: "160 MB" },
    { name: "Insomnia", category: "web", type: "premium", icon: "🌙", description: "Open source API client for GraphQL/REST.", platforms: ["Win", "Mac", "Linux"], popularity: 81, reason: "Clean and powerful design.", url: "https://insomnia.rest", size: "120 MB" },
    { name: "GitHub Desktop", category: "web", type: "free", icon: "🐙", description: "GUI for managing Git repositories.", platforms: ["Win", "Mac"], popularity: 89, reason: "Simplifies Git for visual learners.", url: "https://desktop.github.com", size: "115 MB" },
    { name: "Sourcetree", category: "web", type: "free", icon: "🌳", description: "Professional Git GUI by Atlassian.", platforms: ["Win", "Mac"], popularity: 74, reason: "Free tool for complex Git workflows.", url: "https://sourcetreeapp.com", size: "90 MB" },
    { name: "Docker", category: "web", type: "premium", icon: "🐋", description: "Containerization platform for apps.", platforms: ["Win", "Mac", "Linux"], popularity: 98, reason: "The standard for portable backend code.", url: "https://docker.com", size: "550 MB" },
    { name: "npm (Node Package Manager)", category: "web", type: "free", icon: "📦", description: "The registry for JavaScript packages.", platforms: ["CLI"], popularity: 100, reason: "Indispensable for JS developers.", url: "https://npmjs.com", size: "N/A" },
    { name: "Yarn", category: "web", type: "free", icon: "🧶", description: "Fast, reliable JS package manager.", platforms: ["CLI"], popularity: 88, reason: "Deterministic alternative to npm.", url: "https://yarnpkg.com", size: "N/A" },
    { name: "Bootstrap", category: "web", type: "free", icon: "🅱️", description: "Most popular CSS framework for web.", platforms: ["Framework"], popularity: 91, reason: "Rapidly build responsive websites.", url: "https://getbootstrap.com", size: "N/A" },
    { name: "Tailwind CSS", category: "web", type: "free", icon: "🎨", description: "Utility-first CSS framework.", platforms: ["Framework"], popularity: 96, reason: "The modern way to build custom UI.", url: "https://tailwindcss.com", size: "N/A" },
    { name: "Sass (SCSS)", category: "web", type: "free", icon: "👓", description: "Professional grade CSS extension.", platforms: ["Compiler"], popularity: 89, reason: "Standard for scalable CSS architecture.", url: "https://sass-lang.com", size: "N/A" },
    { name: "Gulp", category: "web", type: "free", icon: "🥤", description: "Automate slow, painful dev workflows.", platforms: ["CLI"], popularity: 65, reason: "Task runner for web development.", url: "https://gulpjs.com", size: "N/A" },
    { name: "Webpack", category: "web", type: "free", icon: "📦", description: "The static module bundler for JS.", platforms: ["CLI"], popularity: 84, reason: "The brain behind modern JS apps.", url: "https://webpack.js.org", size: "N/A" },

    // === VIDEO EDITING (25) ===
    { name: "Adobe Premiere Pro", category: "video", type: "paid", icon: "🎬", description: "The pro choice for video editing.", platforms: ["Win", "Mac"], popularity: 98, reason: "Comprehensive toolset for cinema.", url: "https://adobe.com/premiere", size: "3.5 GB" },
    { name: "Final Cut Pro", category: "video", type: "paid", icon: "🎞️", description: "Apple-optimized professional editing.", platforms: ["Mac"], popularity: 85, reason: "Incredible performance on Apple silicon.", url: "https://apple.com/final-cut-pro", size: "3 GB" },
    { name: "DaVinci Resolve", category: "video", type: "premium", icon: "🎨", description: "Best color grading and fairlight audio.", platforms: ["Win", "Mac", "Linux"], popularity: 96, reason: "Professional tool with a powerful free tier.", url: "https://blackmagicdesign.com/resolve", size: "2.4 GB" },
    { name: "After Effects", category: "video", type: "paid", icon: "✨", description: "Visual effects and motion graphics.", platforms: ["Win", "Mac"], popularity: 94, reason: "The creative standard for animation.", url: "https://adobe.com/aftereffects", size: "3.2 GB" },
    { name: "CapaCut", category: "video", type: "premium", icon: "✂️", description: "Easiest video editor for social media.", platforms: ["Win", "Mac", "Web", "App"], popularity: 99, reason: "Perfect integration for TikTok/Instagram.", url: "https://capcut.com", size: "450 MB" },
    { name: "VN Video Editor", category: "video", type: "free", icon: "🎬", description: "Professional mobile video editing.", platforms: ["Win", "Mac", "App"], popularity: 81, reason: "Free watermark-less 4K exporting.", url: "https://vlognow.me", size: "180 MB" },
    { name: "LumaFusion", category: "video", type: "paid", icon: "🔥", description: "The most powerful iPad video editor.", platforms: ["iPad", "iPhone", "Android"], popularity: 72, reason: "Desktop-class editing on a tablet.", url: "https://luma-touch.com", size: "145 MB" },
    { name: "Sony Vegas Pro", category: "video", type: "paid", icon: "🟦", description: "Fast and flexible non-linear editor.", platforms: ["Win"], popularity: 79, reason: "Efficient workflow for YouTubers.", url: "https://vegascreativesoftware.com", size: "1.5 GB" },
    { name: "Camtasia", category: "video", type: "paid", icon: "⏺️", description: "Best for tutorials and screen recording.", platforms: ["Win", "Mac"], popularity: 86, reason: "Built-in professional recording tools.", url: "https://techsmith.com/camtasia", size: "850 MB" },
    { name: "Filmora", category: "video", type: "premium", icon: "✨", description: "Easy-to-use editor for creators.", platforms: ["Win", "Mac", "App"], popularity: 91, reason: "Great balance of power and simplicity.", url: "https://filmora.wondershare.net", size: "400 MB" },
    { name: "OBS Studio", category: "video", type: "free", icon: "🌀", description: "The standard for streaming and recording.", platforms: ["Win", "Mac", "Linux"], popularity: 98, reason: "Open-source power for live video.", url: "https://obsproject.com", size: "115 MB" },
    { name: "Handbrake", category: "video", type: "free", icon: "🍍", description: "The open source video transcoder.", platforms: ["Win", "Mac", "Linux"], popularity: 82, reason: "Industry standard for video conversion.", url: "https://handbrake.fr", size: "35 MB" },
    { name: "InShot", category: "video", type: "premium", icon: "🎞️", description: "Powerful mobile video and photo editor.", platforms: ["App"], popularity: 95, reason: "Direct to social sharing ease.", url: "https://inshot.com", size: "95 MB" },
    { name: "KineMaster", category: "video", type: "premium", icon: "👑", description: "Advanced mobile video editing app.", platforms: ["App"], popularity: 88, reason: "Layered editing on small screens.", url: "https://kinemaster.com", size: "110 MB" },
    { name: "Shotcut", category: "video", type: "free", icon: "🎬", description: "Open source non-linear video editor.", platforms: ["Win", "Mac", "Linux"], popularity: 61, reason: "Wide format support; completely free.", url: "https://shotcut.org", size: "85 MB" },
    { name: "Lightworks", category: "video", type: "premium", icon: "🧱", description: "Pro editor used for Hollywood films.", platforms: ["Win", "Mac", "Linux"], popularity: 57, reason: "Deep technical editing tools.", url: "https://lwks.com", size: "95 MB" },
    { name: "VSDC Free Video Editor", category: "video", type: "free", icon: "📽️", description: "Feature-rich free video editor for Win.", platforms: ["Win"], popularity: 54, reason: "Completely free advanced editing.", url: "https://videosoftdev.com", size: "105 MB" },
    { name: "Clipchamp", category: "video", type: "premium", icon: "✂️", description: "Microsoft's online video editor.", platforms: ["Web", "Win"], popularity: 84, reason: "Built-in tools for Windows users.", url: "https://clipchamp.com", size: "Cloud-based" },
    { name: "OpenShot", category: "video", type: "free", icon: "🎞️", description: "Simple and powerful open source editor.", platforms: ["Win", "Mac", "Linux"], popularity: 51, reason: "Extremely easy for beginners.", url: "https://openshot.org", size: "140 MB" },
    { name: "HitFilm", category: "video", type: "premium", icon: "🎬", description: "Combine editing with advanced VFX.", platforms: ["Win", "Mac"], popularity: 65, reason: "Perfect for indie filmmakers.", url: "https://artlist.io/hitfilm", size: "520 MB" },
    { name: "Quik", category: "video", type: "premium", icon: "🎥", description: "GoPro's automatic mobile editor.", platforms: ["App"], popularity: 76, reason: "AI-driven action video cutting.", url: "https://gopro.com/quik", size: "110 MB" },
    { name: "Alight Motion", category: "video", type: "premium", icon: "🌟", description: "Mobile motion graphics and VFX.", platforms: ["App"], popularity: 83, reason: "Leading mobile animation app.", url: "https://alightcreative.com", size: "88 MB" },
    { name: "Moavi Video Editor", category: "video", type: "paid", icon: "🎞️", description: "Fast and simple PC video editing.", platforms: ["Win", "Mac"], popularity: 70, reason: "Friendly interface for beginners.", url: "https://movavi.com", size: "95 MB" },
    { name: "Wondershare UniConverter", category: "video", type: "paid", icon: "🔄", description: "All-in-one video toolkit.", platforms: ["Win", "Mac"], popularity: 74, reason: "High-speed conversion and compression.", url: "https://uniconverter.wondershare.net", size: "220 MB" },
    { name: "Avid Media Composer", category: "video", type: "paid", icon: "📽️", description: "Hollywood's standard for film/TV editing.", platforms: ["Win", "Mac"], popularity: 62, reason: "Enterprise-grade media management.", url: "https://avid.com/media-composer", size: "2.8 GB" },

    // === SEO (25) ===
    { name: "Ahrefs", category: "seo", type: "paid", icon: "📉", description: "The most powerful backlink and SEO data.", platforms: ["Web"], popularity: 98, reason: "Proprietary crawler and massive link index.", url: "https://ahrefs.com", size: "Cloud-based" },
    { name: "Moz Pro", category: "seo", type: "paid", icon: "Ⓜ️", description: "All-in-one SEO toolset.", platforms: ["Web"], popularity: 82, reason: "Pioneers of domain authority metrics.", url: "https://moz.com", size: "Cloud-based" },
    { name: "Majestic SEO", category: "seo", type: "paid", icon: "👑", description: "Deep investigation into backlinks.", platforms: ["Web"], popularity: 75, reason: "Alternative link data for specialists.", url: "https://majestic.com", size: "Cloud-based" },
    { name: "SpyFu", category: "seo", type: "paid", icon: "🕵️", description: "Competitor keyword research and analytics.", platforms: ["Web"], popularity: 79, reason: "Tracing years of competitor ad history.", url: "https://spyfu.com", size: "Cloud-based" },
    { name: "Screaming Frog", category: "seo", type: "premium", icon: "🐸", description: "Advanced website crawler and auditor.", platforms: ["Win", "Mac", "Linux"], popularity: 94, reason: "Indispensable technical SEO tool.", url: "https://screamingfrog.co.uk", size: "520 MB" },
    { name: "Google Search Console", category: "seo", type: "free", icon: "🔍", description: "Direct data from Google search index.", platforms: ["Web"], popularity: 100, reason: "Official data for search performance.", url: "https://search.google.com", size: "Cloud-based" },
    { name: "AnswerThePublic", category: "seo", type: "premium", icon: "🗣️", description: "Visual search listening and question data.", platforms: ["Web"], popularity: 86, reason: "Discovering what people are asking.", url: "https://answerthepublic.com", size: "Cloud-based" },
    { name: "UberSuggest", category: "seo", type: "premium", icon: "📊", description: "Affordable SEO and keyword data.", platforms: ["Web"], popularity: 91, reason: "Great for beginners and small businesses.", url: "https://neilpatel.com/ubersuggest", size: "Cloud-based" },
    { name: "Surfer SEO", category: "seo", type: "paid", icon: "🏄", description: "On-page content optimization using AI.", platforms: ["Web"], popularity: 88, reason: "Data-driven content recommendations.", url: "https://surferseo.com", size: "Cloud-based" },
    { name: "Scalenut", category: "seo", type: "paid", icon: "🥜", description: "AI content and SEO planning platform.", platforms: ["Web"], popularity: 84, reason: "Automating content marketing lifecycle.", url: "https://scalenut.com", size: "Cloud-based" },
    { name: "Yoast SEO", category: "seo", type: "premium", icon: "🟢", description: "The #1 SEO plugin for WordPress.", platforms: ["WordPress"], popularity: 99, reason: "Essential for site-wide SEO structure.", url: "https://yoast.com", size: "Plugin" },
    { name: "Rank Math", category: "seo", type: "premium", icon: "🏆", description: "Powerful and lightweight SEO for WordPress.", platforms: ["WordPress"], popularity: 95, reason: "Modern alternative to Yoast with more data.", url: "https://rankmath.com", size: "Plugin" },
    { name: "KWFinder", category: "seo", type: "paid", icon: "🔑", description: "Find long-tail keywords with low difficulty.", platforms: ["Web"], popularity: 72, reason: "The best UI for keyword research.", url: "https://mangools.com", size: "Cloud-based" },
    { name: "Lighthouse", category: "seo", type: "free", icon: "🚨", description: "Google's open-source site audit tool.", platforms: ["Chrome"], popularity: 92, reason: "Auditing performance and Core Web Vitals.", url: "https://developers.google.com/web/tools/lighthouse", size: "Built-in" },
    { name: "GTmetrix", category: "seo", type: "premium", icon: "🏎️", description: "Detailed website speed and perf audits.", platforms: ["Web"], popularity: 89, reason: "Visual reports on site load speed.", url: "https://gtmetrix.com", size: "Cloud-based" },
    { name: "PageSpeed Insights", category: "seo", type: "free", icon: "⚡", description: "Google's speed diagnostics tool.", platforms: ["Web"], popularity: 96, reason: "The official standard for performance.", url: "https://pagespeed.web.dev", size: "Cloud-based" },
    { name: "FatRank", category: "seo", type: "free", icon: "🐘", description: "Check keyword rankings in browser.", platforms: ["Chrome"], popularity: 61, reason: "Rapid keyword position checker.", url: "https://fatrank.com", size: "1 MB" },
    { name: "Nightwatch", category: "seo", type: "paid", icon: "🌙", description: "Advanced global rank tracking software.", platforms: ["Web"], popularity: 58, reason: "Precise data for local and global SEO.", url: "https://nightwatch.io", size: "Cloud-based" },
    { name: "Serpstat", category: "seo", type: "paid", icon: "💹", description: "Growth hacking tool for SEO and PPC.", platforms: ["Web"], popularity: 76, reason: "Comprehensive platform for digital marketing.", url: "https://serpstat.com", size: "Cloud-based" },
    { name: "CognitiveSEO", category: "seo", type: "paid", icon: "🧠", description: "Deep analysis for link audits and rankings.", platforms: ["Web"], popularity: 51, reason: "Professional tools for recovering from penalties.", url: "https://cognitiveseo.com", size: "Cloud-based" },
    { name: "Woodpecker", category: "seo", type: "paid", icon: "🪵", description: "B2B cold email and link building outreach.", platforms: ["Web"], popularity: 67, reason: "Automation for link building campaigns.", url: "https://woodpecker.co", size: "Cloud-based" },
    { name: "Pingdom", category: "seo", type: "paid", icon: "🔔", description: "Reliable website monitoring and testing.", platforms: ["Web"], popularity: 84, reason: "Monitoring uptime and load speed.", url: "https://solarwinds.com/pingdom", size: "Cloud-based" },
    { name: "SEOQuake", category: "seo", type: "free", icon: "🌋", description: "Huge amount of SEO parameters in browser.", platforms: ["Chrome", "Firefox"], popularity: 86, reason: "Instant SEO metrics for any page.", url: "https://seoquake.com", size: "8 MB" },
    { name: "Botify", category: "seo", type: "paid", icon: "🤖", description: "Enterprise SEO platform for huge sites.", platforms: ["Web"], popularity: 45, reason: "Managing complex crawling for e-commerce.", url: "https://botify.com", size: "Cloud-based" },
    { name: "Sitebulb", category: "seo", type: "paid", icon: "💡", description: "Visual website auditor with smart insights.", platforms: ["Win", "Mac"], popularity: 63, reason: "Actionable recommendations for SEO audits.", url: "https://sitebulb.com", size: "120 MB" },

    // === SOCIAL MEDIA (25) ===
    { name: "TikTok", category: "social", type: "free", icon: "🎵", description: "Short-form video entertainment.", platforms: ["App"], popularity: 100, reason: "Entertainment economy dominance.", url: "https://tiktok.com", size: "185 MB" },
    { name: "Instagram", category: "social", type: "free", icon: "📸", description: "Photo and video sharing platform.", platforms: ["App", "Web"], popularity: 99, reason: "Visual influencer ecosystem.", url: "https://instagram.com", size: "140 MB" },
    { name: "LinkedIn", category: "social", type: "freemium", icon: "👔", description: "Professional networking and careers.", platforms: ["App", "Web"], popularity: 95, reason: "The world's business connection hub.", url: "https://linkedin.com", size: "115 MB" },
    { name: "Twitter (X)", category: "social", type: "freemium", icon: "🚀", description: "Real-time news and microblogging.", platforms: ["Web", "App"], popularity: 92, reason: "Global town square for live discussion.", url: "https://twitter.com", size: "135 MB" },
    { name: "Facebook", category: "social", type: "free", icon: "👥", description: "Universal social connection and groups.", platforms: ["Web", "App"], popularity: 94, reason: "The foundation of social networking.", url: "https://facebook.com", size: "165 MB" },
    { name: "Threads", category: "social", type: "free", icon: "🧵", description: "Instagram's companion for text updates.", platforms: ["App"], popularity: 88, reason: "Seamless text-based communication.", url: "https://threads.net", size: "125 MB" },
    { name: "Snapchat", category: "social", type: "free", icon: "👻", description: "Disappearing photos and visual chat.", platforms: ["App"], popularity: 91, reason: "Core demographic for younger gen.", url: "https://snapchat.com", size: "110 MB" },
    { name: "Pinterest", category: "social", type: "free", icon: "📌", description: "Visual discovery and inspiration board.", platforms: ["Web", "App"], popularity: 89, reason: "Primary search engine for lifestyle.", url: "https://pinterest.com", size: "90 MB" },
    { name: "Reddit", category: "social", type: "free", icon: "🤖", description: "Network of communities and forums.", platforms: ["Web", "App"], popularity: 96, reason: "Deep authentic human discussion.", url: "https://reddit.com", size: "120 MB" },
    { name: "Discord", category: "social", type: "freemium", icon: "👾", description: "VoIP and instant messaging for groups.", platforms: ["Win", "Mac", "App"], popularity: 97, reason: "Community server infrastructure.", url: "https://discord.com", size: "105 MB" },
    { name: "YouTube", category: "social", type: "freemium", icon: "📺", description: "The world's video sharing giant.", platforms: ["Web", "App"], popularity: 100, reason: "Mainstream video and knowledge hub.", url: "https://youtube.com", size: "135 MB (App)" },
    { name: "Twitch", category: "social", type: "freemium", icon: "🟣", description: "Live streaming platform for gamers.", platforms: ["Web", "Win", "App"], popularity: 93, reason: "Direct creator monetization.", url: "https://twitch.tv", size: "95 MB" },
    { name: "BeReal", category: "social", type: "free", icon: "🤳", description: "Once-daily authentic photo sharing.", platforms: ["App"], popularity: 75, reason: "Experimental unedited social concept.", url: "https://bereal.com", size: "85 MB" },
    { name: "Mastodon", category: "social", type: "free", icon: "🐘", description: "Decentralized, open-source social web.", platforms: ["Win", "Web", "App"], popularity: 72, reason: "Community-owned federated network.", url: "https://joinmastodon.org", size: "110 MB" },
    { name: "Telegram", category: "social", type: "freemium", icon: "✈️", description: "Encrypted privacy-first messaging.", platforms: ["Win", "Web", "App"], popularity: 95, reason: "Independent cloud-based communication.", url: "https://telegram.org", size: "140 MB" },
    { name: "WhatsApp", category: "social", type: "free", icon: "💬", description: "Global standard for messaging.", platforms: ["Win", "Mac", "App"], popularity: 99, reason: "Universal utility communication.", url: "https://whatsapp.com", size: "135 MB" },
    { name: "Clubhouse", category: "social", type: "free", icon: "🎙️", description: "Social audio and drop-in conversations.", platforms: ["App"], popularity: 61, reason: "Pioneers of the social audio wave.", url: "https://clubhouse.com", size: "105 MB" },
    { name: "Tumblr", category: "social", type: "free", icon: "📜", description: "Artistic microblogging and fandom content.", platforms: ["Web", "App"], popularity: 82, reason: "Creative community ownership.", url: "https://tumblr.com", size: "115 MB" },
    { name: "Medium", category: "social", type: "freemium", icon: "✍️", description: "Social platform for writers and deep reads.", platforms: ["Web", "App"], popularity: 89, reason: "Monetizing expert professional writing.", url: "https://medium.com", size: "90 MB" },
    { name: "Vimeo", category: "social", type: "freemium", icon: "📹", description: "High-quality professional video hosting.", platforms: ["Web", "App"], popularity: 84, reason: "Cinematic quality over mass reach.", url: "https://vimeo.com", size: "125 MB" },
    { name: "Dribbble", category: "social", type: "freemium", icon: "🏀", description: "Portfolio and show-and-tell for designers.", platforms: ["Web"], popularity: 87, reason: "Design inspiration and job discovery.", url: "https://dribbble.com", size: "Cloud-based" },
    { name: "Behance", category: "social", type: "free", icon: "🟦", description: "Adobe's network for creative portfolios.", platforms: ["Web", "App"], popularity: 91, reason: "Showcasing world-class creative work.", url: "https://behance.net", size: "110 MB" },
    { name: "Patreon", category: "social", type: "paid", icon: "💰", description: "Creator membership and funding platform.", platforms: ["Web", "App"], popularity: 93, reason: "Direct support for digital creators.", url: "https://patreon.com", size: "135 MB" },
    { name: "OnlyFans", category: "social", type: "paid", icon: "🔓", description: "Subscription-based content creator site.", platforms: ["Web"], popularity: 92, reason: "Direct monetization for individual talent.", url: "https://onlyfans.com", size: "Cloud-based" },
    { name: "Lemon8", category: "social", type: "free", icon: "🍋", description: "Lifestyle-focused social media community.", platforms: ["App"], popularity: 85, reason: "Next-gen lifestyle content sharing.", url: "https://lemon8-app.com", size: "145 MB" },

    // === CRYPTO TRADING (10) ===
    { 
        name: "Binance", 
        category: "trading", 
        type: "premium", 
        icon: "🔶", 
        description: "The world's leading cryptocurrency exchange by volume.", 
        platforms: ["Win", "Mac", "iOS", "Android"], 
        popularity: 99, 
        reason: "Advanced trading engine and massive liquidity.", 
        url: "https://binance.com", 
        size: "180 MB",
        whyUse: "The safest and most liquid platform for spot, futures, and P2P trading.",
        earningPotential: "$500 - $50,000+ / month (Portfolio dependent)",
        topCountries: "Global, India, Nigeria, Brazil"
    },
    { 
        name: "TradingView", 
        category: "trading", 
        type: "premium", 
        icon: "📈", 
        description: "Advanced charting platform and social network for traders.", 
        platforms: ["Web", "Win", "Mac", "App"], 
        popularity: 98, 
        reason: "The gold standard for technical analysis and alerts.", 
        url: "https://tradingview.com", 
        size: "Cloud / 120 MB",
        whyUse: "Analyze any asset in the world with the most precise technical indicators.",
        earningPotential: "$1,000 - $10,000 / month (Professional Signals)",
        topCountries: "USA, Germany, UK, Japan"
    },
    { 
        name: "MetaMask", 
        category: "trading", 
        type: "free", 
        icon: "🦊", 
        description: "A crypto wallet & gateway to blockchain apps.", 
        platforms: ["Extension", "iOS", "Android"], 
        popularity: 95, 
        reason: "Essential for DeFi and NFT trading ecosystems.", 
        url: "https://metamask.io", 
        size: "15 MB",
        whyUse: "Full control over your digital assets and direct access to Web3 apps.",
        earningPotential: "$100 - $5,000 / month (Airdrops/DeFi)",
        topCountries: "Global, USA, France, Thailand"
    },
    { 
        name: "Bybit", 
        category: "trading", 
        type: "premium", 
        icon: "⬛", 
        description: "Innovative, ultra-fast crypto trading platform for derivatives.", 
        platforms: ["Win", "iOS", "Android"], 
        popularity: 92, 
        reason: "Best-in-class leverage and copy trading features.", 
        url: "https://bybit.com", 
        size: "160 MB",
        whyUse: "Automate your trades with advanced bots and high-leverage derivatives.",
        earningPotential: "$500 - $15,000 / month (Copy Trading)",
        topCountries: "UAE, Turkey, Russia, Vietnam"
    },
    { 
        name: "CoinMarketCap", 
        category: "trading", 
        icon: "🪙", 
        type: "free",
        description: "The world's most-referenced price-tracking website for crypto.", 
        platforms: ["Web", "App"], 
        popularity: 97, 
        reason: "Accurate real-time market cap and coin tracking.", 
        url: "https://coinmarketcap.com", 
        size: "55 MB",
        whyUse: "Monitor your portfolio and discover new gems before they pump.",
        earningPotential: "Strategy-based insights (N/A direct)",
        topCountries: "Global, USA, UK, India"
    },
    { 
        name: "Coinbase", 
        category: "trading", 
        type: "paid", 
        icon: "🔵", 
        description: "The most trusted and easiest way to buy, sell, and manage crypto.", 
        platforms: ["Web", "iOS", "Android"], 
        popularity: 99, 
        reason: "Regulated and highly secure infrastructure.", 
        url: "https://coinbase.com", 
        size: "210 MB",
        whyUse: "Perfect for beginners who want a safe and legally compliant entry into crypto.",
        earningPotential: "$200 - $10,000 / month (Staking & Trading)",
        topCountries: "USA, Canada, UK, Australia"
    },
    { 
        name: "KuCoin", 
        category: "trading", 
        type: "premium", 
        icon: "🟢", 
        description: "The People's Exchange - famous for finding low-cap gems.", 
        platforms: ["Web", "App"], 
        popularity: 94, 
        reason: "Massive variety of altcoins and trading bots.", 
        url: "https://kucoin.com", 
        size: "155 MB",
        whyUse: "Access coins before they hit major exchanges like Binance.",
        earningPotential: "$1,000 - $20,000 / month (Altcoin Gem Hunting)",
        topCountries: "Global, India, Turkey, Europe"
    },
    { 
        name: "Kraken", 
        category: "trading", 
        type: "paid", 
        icon: "🐙", 
        description: "One of the oldest and most secure crypto exchanges.", 
        platforms: ["Web", "iOS", "Android"], 
        popularity: 93, 
        reason: "Rock-solid security and professional trading interface.", 
        url: "https://kraken.com", 
        size: "140 MB",
        whyUse: "High security for long-term holders and institution-grade trading.",
        earningPotential: "$500 - $12,000 / month (Trading & Staking)",
        topCountries: "Germany, USA, Netherlands, Canada"
    },
    { 
        name: "OKX", 
        category: "trading", 
        type: "premium", 
        icon: "🔵", 
        description: "A leading dApp and crypto exchange building the future of Web3.", 
        platforms: ["Web", "App", "Extension"], 
        popularity: 91, 
        reason: "Unified accounts and advanced trading bot features.", 
        url: "https://okx.com", 
        size: "175 MB",
        whyUse: "All-in-one wallet and exchange with easy DeFi integration.",
        earningPotential: "$1,000 - $15,000 / month (Bot Trading)",
        topCountries: "Global, Russia, Turkey, Brazil"
    },
    { 
        name: "Crypto.com", 
        category: "trading", 
        type: "paid", 
        icon: "🦁", 
        description: "The world's fastest-growing crypto app and debit card provider.", 
        platforms: ["App", "Web"], 
        popularity: 89, 
        reason: "Massive advertising and mainstream adoption.", 
        url: "https://crypto.com", 
        size: "200 MB",
        whyUse: "Spend your crypto in the real world with their Visa card benefits.",
        earningPotential: "$100 - $5,000 / month (Cashback & Staking)",
        topCountries: "USA, Singapore, UK, France"
    },
    { 
        name: "Gate.io", 
        category: "trading", 
        type: "premium", 
        icon: "🧧", 
        description: "Gate.io is a global top 10 crypto exchange with 1400+ coins.", 
        platforms: ["Web", "App"], 
        popularity: 86, 
        reason: "Highest number of altcoins and early stage projects.", 
        url: "https://gate.io", 
        size: "130 MB",
        whyUse: "Find the smallest altcoins before they become mainstream.",
        earningPotential: "$1,500 - $25,000 / month (IDO & Gem Hunting)",
        topCountries: "Global, China, Vietnam, Thailand"
    },
    { 
        name: "Bitget", 
        category: "trading", 
        type: "premium", 
        icon: "🟦", 
        description: "The leading crypto copy trading platform.", 
        platforms: ["App", "Web"], 
        popularity: 88, 
        reason: "Simplified social trading and derivates focus.", 
        url: "https://bitget.com", 
        size: "150 MB",
        whyUse: "Follow professional traders and mirror their trades automatically.",
        earningPotential: "$1,000 - $10,000 / month (Copy Trading Master)",
        topCountries: "Vietnam, Pakistan, Turkey, Japan"
    },
    { 
        name: "DexScreener", 
        category: "trading", 
        type: "free", 
        icon: "🦅", 
        description: "Real-time charts and data for DEXs (Decentralized Exchanges).", 
        platforms: ["Web", "App"], 
        popularity: 92, 
        reason: "Essential for tracking meme coins and DeFi tokens.", 
        url: "https://dexscreener.com", 
        size: "Cloud-based",
        whyUse: "Identify trending tokens on Solana, Ethereum, and Base in seconds.",
        earningPotential: "$1,000 - $100,000+ / month (DEX Trading)",
        topCountries: "Global, USA, UK, Philippines"
    },
    { 
        name: "Glassnode", 
        category: "trading", 
        type: "paid", 
        icon: "📊", 
        description: "On-chain data and intelligence platform.", 
        platforms: ["Web"], 
        popularity: 82, 
        reason: "Institutional grade on-chain analytics.", 
        url: "https://glassnode.com", 
        size: "Cloud-based",
        whyUse: "Understand market sentiment by looking at wallet movements.",
        earningPotential: "N/A (Analysis Utility)",
        topCountries: "USA, Switzerland, UK, UAE"
    },
    { 
        name: "CoinGecko", 
        category: "trading", 
        type: "free", 
        icon: "🦎", 
        description: "The world's largest independent crypto data aggregator.", 
        platforms: ["Web", "App"], 
        popularity: 96, 
        reason: "Unbiased market tracking and candy rewards.", 
        url: "https://coingecko.com", 
        size: "60 MB",
        whyUse: "Compare prices and market stats across 10,000+ coins.",
        earningPotential: "Strategy-based (N/A direct)",
        topCountries: "Global, India, USA, Indonesia"
    }
];

function createToolCard(tool, rank) {
    const card = document.createElement('div');
    card.className = tool.isTop10 ? 'tool-card top-rank' : 'tool-card';
    card.dataset.category = tool.category;

    card.innerHTML = `
        <div class="rank-badge">#${rank} ${tool.isTop10 ? 'PREMIUM' : 'RANK'}</div>
        <span class="tool-type type-${tool.type.toLowerCase()}">${tool.type}</span>
        <div class="tool-icon">${tool.icon}</div>
        <h3>${tool.name}</h3>
        <p>${tool.description}</p>
        <div class="platforms">
            ${tool.platforms.map(p => `<span class="platform-tag">${p}</span>`).join('')}
        </div>
        <div class="popularity-bar">
            <div class="popularity-fill" style="width: ${tool.popularity}%"></div>
        </div>
        <div class="popularity-label">
            <span>Market Demand</span>
            <span>${tool.popularity}%</span>
        </div>
        ${tool.category !== 'extension' ? `
        <div class="device-info">
            <span class="device-label">Device:</span>
            ${tool.platforms.some(p => ['PC', 'Win', 'Mac', 'Linux', 'Web', 'Browser', 'Desktop', 'Server', 'Host', 'Chrome', 'Firefox', 'Edge', 'Safari'].includes(p)) ? '<span class="device-tag pc">PC / Web</span>' : ''}
            ${tool.platforms.some(p => ['App', 'Mobile', 'iOS', 'Android', 'TikTok', 'Instagram', 'WhatsApp'].includes(p)) ? '<span class="device-tag mobile">Mobile</span>' : ''}
        </div>` : ''}
        <div class="size-info">
            <span class="size-label">File Size:</span>
            <span class="size-tag">${tool.size || 'N/A'}</span>
        </div>
        <div class="tool-meta-stats">
            <span class="meta-item">🔄 Last Update: <strong>${tool.lastUpdate || 'Recent'}</strong></span>
        </div>
        <div class="tool-reason">
            <strong>Why it's ${tool.type}:</strong>
            ${tool.reason}
        </div>
        <button onclick="window.open('${tool.url}', '_blank')" class="tool-link">
            ${tool.category === 'extension' ? 'Add to Chrome Browser ➔' : 'Get Started / Download ➔'}
        </button>
    `;

    return card;
}

function displayTools(category = 'all') {
    const grid = document.getElementById('toolsGrid');
    grid.innerHTML = '';
    
    let filtered = category === 'all' 
        ? [...toolsData] 
        : toolsData.filter(t => t.category === category);

    filtered.sort((a, b) => b.popularity - a.popularity);

    filtered.forEach((tool, index) => {
        const rank = index + 1;
        tool.isTop10 = rank <= 10;
        
        const card = createToolCard(tool, rank);
        card.style.animationDelay = `${index * 0.03}s`;
        grid.appendChild(card);
    });
}

function filterTools(category) {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(btn => {
        btn.classList.remove('active');
        const btnText = btn.innerText.toLowerCase().replace(/[\s/]/g, '');
        if(btnText.includes(category) || (category === 'all' && btnText === 'alltools')) {
            btn.classList.add('active');
        }
    });

    displayTools(category);
}

    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) { header.classList.add('scrolled'); } 
        else { header.classList.remove('scrolled'); }
    });

document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    const blobs = document.querySelectorAll('.bg-blob');
    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 20;
        blob.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// --- Midnight Tools & Notifications ---
const hiddenStash = [
    { name: "SuperAI Pro", category: "ai", type: "premium", icon: "💎", description: "Elite AI for deep research and logic.", platforms: ["Web"], popularity: 99, reason: "Exclusive early access model.", url: "https://truthbites.com", size: "Cloud-based" },
    { name: "DesignFlow 2.0", category: "graphics", type: "premium", icon: "🌊", description: "Automated vector generation engine.", platforms: ["Win", "Mac"], popularity: 97, reason: "GPU accelerated design tech.", url: "https://truthbites.com", size: "1.5 GB" },
    { name: "X-Linker", category: "extension", type: "free", icon: "🔗", description: "Instant SEO link analyzer extension.", platforms: ["Chrome"], popularity: 95, reason: "Community utility tool.", url: "https://truthbites.com", size: "8 MB" }
];

function updateTimer() {
    const now = new Date();
    
    // Real time clock
    const clockEl = document.getElementById('realTimeClock');
    if(clockEl) clockEl.innerText = now.toLocaleTimeString([], { hour12: true });

    // Midnight Countdown
    const tomorrow = new Date();
    tomorrow.setHours(24, 0, 0, 0);
    const diff = tomorrow - now;

    const hours = Math.floor(diff / 3600000).toString().padStart(2, '0');
    const mins = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
    const secs = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
    
    const countEl = document.getElementById('countdownTimer');
    if(countEl) countEl.innerText = `${hours}:${mins}:${secs}`;

    // Midnight Trigger
    if (diff <= 1000 && diff > 0) {
        triggerMidnightUpdate();
    }
}

function showNotification(msg) {
    const stack = document.getElementById('notificationStack');
    const toast = document.createElement('div');
    toast.className = 'notification';
    toast.innerHTML = `<span>🔔</span> <strong>News:</strong> ${msg}`;
    stack.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 5000);
}

function triggerMidnightUpdate() {
    showNotification("Magical Update! 12:00 AM New Tools Added to Categories.");
    hiddenStash.forEach(item => {
        if(!toolsData.find(t => t.name === item.name)) {
            toolsData.push(item);
        }
    });
    displayTools();
}

// Initial Cleanup
document.addEventListener('DOMContentLoaded', () => {
    setInterval(updateTimer, 1000);
    updateTimer();
    displayTools();
});
const jobPlatforms = [
    { 
        name: "Upwork", 
        category: "general", 
        icon: "🟢", 
        description: "The world's largest freelance marketplace for AI, Dev, and Design.",
        skills: ["AI Consultancy", "Video Editing", "Content Writing", "Web Dev"],
        url: "https://upwork.com",
        jobType: "Long-term / Hourly",
        difficulty: "Medium",
        demand: "USA, UK, Australia"
    },
    { 
        name: "Fiverr", 
        category: "social", 
        icon: "🟣", 
        description: "Gig-based platform perfect for selling AI-generated art and quick edits.",
        skills: ["Midjourney Art", "Social Media Management", "Short Video Clips"],
        url: "https://fiverr.com",
        jobType: "Gig-based",
        difficulty: "Easy",
        demand: "Global"
    },
    { 
        name: "Behance", 
        category: "graphics", 
        icon: "🔵", 
        description: "Showcase your UI/UX and Graphic design portfolio to get hired by top brands.",
        skills: ["UI/UX Design", "Stable Diffusion Art", "Brand Identity"],
        url: "https://behance.net",
        jobType: "Full-time / Portfolio",
        difficulty: "Hard",
        demand: "Europe, USA"
    },
    { 
        name: "Toptal", 
        category: "premium", 
        icon: "💎", 
        description: "Top 3% of freelance talent. Best for elite AI developers and experts.",
        skills: ["Advanced AI Training", "Software Architecture"],
        url: "https://toptal.com",
        jobType: "High-paying Elite",
        difficulty: "Expert",
        demand: "USA, Canada"
    },
    { 
        name: "99designs", 
        category: "graphics", 
        icon: "🖌️", 
        description: "Contest-based platform for professional logos and marketing assets.",
        skills: ["Graphics Design", "Marketing Assets"],
        url: "https://99designs.com",
        jobType: "Contests",
        difficulty: "Medium",
        demand: "Global, Australia"
    },
    { 
        name: "Remote OK", 
        category: "remote", 
        icon: "💻", 
        description: "The best remote job board for developers and digital nomads.",
        skills: ["Remote Dev", "Content Marketing", "Data Science"],
        url: "https://remoteok.com",
        jobType: "Remote Full-time",
        difficulty: "Medium",
        demand: "USA, Germany, UK"
    },
    { 
        name: "Dribbble", 
        category: "uiux", 
        icon: "🏀", 
        description: "Community for designers to share work and find project opportunities.",
        skills: ["UI Design", "Motion Graphics"],
        url: "https://dribbble.com",
        jobType: "Contract / Project",
        difficulty: "Hard",
        demand: "USA, S. Korea, Japan"
    },
    { 
        name: "ProBlogger", 
        category: "writing", 
        icon: "📝", 
        description: "Specific job board for high-quality bloggers and content writers.",
        skills: ["SEO Writing", "Copywriting"],
        url: "https://problogger.com/jobs",
        jobType: "Writing Gigs",
        difficulty: "Easy",
        demand: "USA, India, UK"
    },
    { 
        name: "Binance P2P", 
        category: "trading", 
        icon: "🔶", 
        description: "Peer-to-peer marketplace for local currency/crypto exchange.",
        skills: ["Arbitrage", "Currency Exchange", "Market Making"],
        url: "https://p2p.binance.com",
        jobType: "Business / Trading",
        difficulty: "Medium",
        demand: "Pakistan, India, Nigeria, Vietnam"
    },
    { 
        name: "Paxful", 
        category: "trading", 
        icon: "💳", 
        description: "Global P2P platform with 350+ payment methods for crypto.",
        skills: ["Gift Card Arbitrage", "Bitcoin Trading"],
        url: "https://paxful.com",
        jobType: "P2P Business",
        difficulty: "Medium",
        demand: "USA, Africa, Asia",
        earningTip: "Become a trusted vendor by offering fast release times and fair rates."
    },
    { 
        name: "FlexJobs", 
        category: "remote", 
        icon: "🏠", 
        description: "The #1 site for hand-screened remote jobs (no scams).",
        skills: ["AI Engineering", "Project Management", "Digital Marketing"],
        url: "https://flexjobs.com",
        jobType: "Remote Full-time",
        difficulty: "Hard",
        demand: "USA, Canada, Europe",
        earningTip: "Perfect for those seeking high-paying corporate roles without the commute."
    },
    { 
        name: "Adobe Stock", 
        category: "graphics", 
        icon: "🎨", 
        description: "Sell your photos and AI-generated illustrations to millions.",
        skills: ["Midjourney Art", "Vector Design", "Photography"],
        url: "https://stock.adobe.com",
        jobType: "Passive Income",
        difficulty: "Medium",
        demand: "Global",
        earningTip: "Upload high-quality AI images; they are one of the few platforms accepting AI art."
    },
    { 
        name: "Gumroad", 
        category: "business", 
        icon: "🛒", 
        description: "Simple platform to sell digital products, courses, and presets.",
        skills: ["Course Creation", "E-book Design", "AI Prompts"],
        url: "https://gumroad.com",
        jobType: "Digital Store",
        difficulty: "Easy",
        demand: "Global",
        earningTip: "Sell your AI prompt collections or UI kits directly to your audience."
    },
    { 
        name: "PeoplePerHour", 
        category: "general", 
        icon: "⏳", 
        description: "UK-based platform for hourly freelance projects.",
        skills: ["Web Design", "SEO", "Copywriting"],
        url: "https://peopleperhour.com",
        jobType: "Hourly / Fixed",
        difficulty: "Medium",
        demand: "UK, Europe, USA",
        earningTip: "Great for European market targeting and high hourly rates."
    }
];
