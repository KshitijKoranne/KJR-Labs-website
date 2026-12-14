// All site content lives here. Anything not real carries `placeholder: true`.
// `npm run check` lists every placeholder before launch.

type P = { placeholder?: boolean };

export const brand = {
  name: "KJR Labs",
  mark: "KJR LABS",
  descriptor: "Software and design studio",
  tagline: "We build software that actually ships.",
  taglines: ["Ideas in. Software out.", "Small studio. Serious software.", "Built in a lab. Shipped to the world."],
  url: "https://www.kjrlabs.in",
  since: { year: 2025 },
  udyam: "UDYAM-GJ-24-0233344",
};

export const contact = {
  phone: { display: "+91 89800 15699", tel: "+918980015699" },
  whatsapp: { display: "+91 89800 15699", number: "918980015699" },
  email: { value: "hello@kjrlabs.in" },
  tz: "Asia/Kolkata",
  hours: [
    { days: "Monday–Friday", time: "10:00 AM – 7:00 PM IST", open: "10:00", close: "19:00", dow: ["Mo", "Tu", "We", "Th", "Fr"] },
    { days: "Saturday", time: "10:00 AM – 2:00 PM IST", open: "10:00", close: "14:00", dow: ["Sa"] },
    { days: "Sunday", time: "Closed" },
  ],
};

export const social = [
  { label: "X", href: "https://x.com/kshitijkoranne" },
  { label: "GitHub", href: "https://github.com/KshitijKoranne" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", placeholder: true },
  { label: "Instagram", href: "https://www.instagram.com/", placeholder: true },
];

export const people = [
  {
    name: "Kshitij Koranne",
    first: "Kshitij",
    role: "Founder & CEO",
    bio: "Kshitij designs and builds web and mobile apps, from the first sketch to the App Store listing. He also has 14+ years in quality assurance, which is why his projects come with written requirements, real tests and no surprises at launch. He started KJR Labs to build the kind of software he wished existed: simple, fast and correct.",
    facts: ["Designs it, then codes it", "Ships on weekends", "14 years in quality assurance"],
    note: "yes, he actually tests everything",
  },
];

export type Service = { name: string; body: string; color: string; demo: string };
export const services: Service[] = [
  { name: "Web Apps", body: "Fast, focused web applications built with modern frameworks and designed to be easy to use on day one.", color: "#DCE8DF", demo: "web" },
  { name: "iOS & Android Apps", body: "Native Swift apps and cross-platform apps, taken all the way to the App Store and Google Play.", color: "#D9D3EC", demo: "phone" },
  { name: "AI & RAG Tools", body: "Assistants that read your own documents and numbers, then answer questions in plain words.", color: "#F6E7A6", demo: "ai" },
  { name: "Internal Tools & Automation", body: "Swap the spreadsheet that runs your business for a simple app the whole team can use, with the dull steps automated.", color: "#DCE8DF", demo: "sheet" },
  { name: "MVP Sprints", body: "A focused build to get your idea in front of real users fast, without a year-long roadmap.", color: "#FFD9C7", demo: "mvp" },
  { name: "Design & Brand Systems", body: "Interfaces, design systems and product identities that make software feel trustworthy.", color: "#D9D3EC", demo: "design" },
  { name: "Compliance-Ready Software", body: "For healthcare, finance and other regulated work: privacy, access control and audit trails built in, so meeting rules like HIPAA and GDPR is easier.", color: "#C9D0F5", demo: "gxp" },
  { name: "Launch, Hosting & Care", body: "Deployment, self-hosting, monitoring, store submissions and ongoing support after launch.", color: "#F6E7A6", demo: "deploy" },
];

export type Status = "SHIPPED" | "IN REVIEW" | "IN THE PIPELINE";
// Real screenshots live in /public/work/<slug>/. d* = desktop, p* = phone.
// bar: status-bar colour for phone captures taken without one.
export type Shots = { d?: string; p?: string[]; bar?: string; dark?: boolean; lock?: boolean };
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  platforms: string[];
  stack: string[];
  status: Status;
  year: number;
  color: string;
  url?: string;
  shots: Shots;
  problem: string;
  approach: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  next?: string;
  liveUrl?: string;
  liveLabel?: string; // case page button; default "Open live"
  store?: { href: string; label: string };
  seoTitle: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "tilde", seoTitle: "Tilde, a free RSS reader for web, Mac and iPhone", name: "Tilde", tagline: "All the sites you read, in one calm place. A free RSS reader for the web, Mac and iPhone.",
    platforms: ["WEB", "MAC", "IPHONE"], stack: ["TypeScript", "Vite", "Tauri"], status: "SHIPPED", year: 2026, color: "#DCE8DF",
    url: "tilde.kjrlabs.in", shots: { d: "d1", p: ["p1"], bar: "#F2F2F2" },
    problem: "Most feed readers want an account, show ads or keep refilling the list to keep you scrolling.",
    approach: "A reader that shows only what is new from the sites you pick. No account, no algorithm, and everything stays on your own device. The Mac app fetches every source directly and reads with the network off. The iPhone app shows one pane at a time.",
    outcome: "Live on the web, and free on the App Store for Mac and iPhone. The unread count only goes down.",
    metrics: [{ label: "Accounts needed", value: "0" }, { label: "Web, Mac and iPhone", value: "3" }, { label: "Trackers", value: "0" }],
    next: "Reading lists you can share as a simple link.",
    liveUrl: "https://tilde.kjrlabs.in",
    store: { href: "https://apps.apple.com/app/id6815928041", label: "App Store (Mac & iPhone)" },
  },
  {
    slug: "spotlit", seoTitle: "Spotlit, a pointer highlighter for Mac", name: "Spotlit", tagline: "A soft halo around your Mac's pointer, so people can follow it in calls, recordings and demos.",
    platforms: ["MAC"], stack: ["Swift", "SwiftUI", "AppKit", "StoreKit"], status: "SHIPPED", year: 2026, color: "#F6E7A6",
    shots: { d: "d1" },
    problem: "On calls, screen recordings and live demos, people lose the mouse pointer and miss what you are showing.",
    approach: "A small menu bar app that puts a halo under the pointer, marks every click with a ripple and swells when you shake the mouse. PRO adds Focus Dim, a magnifier, on-screen keystrokes and presets that switch on by themselves in the apps you pick. It collects no data and works offline.",
    outcome: "Live on the Mac App Store. Free to download, with a one-time PRO unlock and no subscription.",
    metrics: [{ label: "Data collected", value: "None" }, { label: "PRO, one time", value: "$3.99" }, { label: "Works on", value: "macOS 13+" }],
    liveUrl: "https://spotlit.kjrlabs.in",
    store: { href: "https://apps.apple.com/app/spotlit-pointer-highlighter/id6819035580", label: "Mac App Store" },
  },
  {
    slug: "picture-line", seoTitle: "Picture-Line, family photos on your Mac desktop", name: "Picture-Line", tagline: "Photos of the people you love, clipped to a string across your Mac desktop.",
    platforms: ["MAC"], stack: ["Swift", "SwiftUI", "AppKit", "StoreKit"], status: "SHIPPED", year: 2026, color: "#FFD9C7",
    shots: { d: "d1" },
    problem: "Most of us keep thousands of photos and look at almost none of them. The people we miss stay buried in a library.",
    approach: "A string hangs behind your windows. Drag a photo onto it and it clips in place. The string sways when the pointer passes, the back of each photo holds a handwritten note, and fairy lights come on in the evening. On Diwali, Holi and Christmas the string dresses up.",
    outcome: "Live for macOS 14 and later, on the Mac App Store or as a direct download. Free for five photos, with a one-time unlock.",
    metrics: [{ label: "Photos free", value: "5" }, { label: "Processor use when still", value: "0%" }, { label: "Accounts or uploads", value: "0" }],
    liveUrl: "https://picture-line.kjrlabs.in",
    store: { href: "https://apps.apple.com/app/picture-line-photo-string/id6821508933", label: "Mac App Store" },
  },
  {
    slug: "afterglow", seoTitle: "Afterglow AOD: bedside and nightstand clock for iPhone and iPad", name: "Afterglow AOD", tagline: "A calm clock on true black for your bedside or desk, on iPhone and iPad.",
    platforms: ["IPHONE", "IPAD"], stack: ["Swift", "SwiftUI", "StoreKit"], status: "SHIPPED", year: 2026, color: "#DCE8DF",
    shots: { p: ["p1", "p2", "p3"] },
    problem: "A phone on its charger spends the night doing nothing, when it could be a clock you can read from across the room.",
    approach: "Fifteen clock faces drawn for the dark, in portrait and landscape, with a night mode, widgets and StandBy. One Shortcuts automation opens Afterglow each time you connect the charger. It runs as an app, so it is not the system Always-On Display. No ads, no account and no data collection.",
    outcome: "Live on the App Store for iPhone and iPad with iOS 26 or later. Four faces are free, and Pro unlocks eleven more with a single purchase.",
    metrics: [{ label: "Clock faces", value: "15" }, { label: "Pro, one time", value: "$1.99" }, { label: "Data collected", value: "None" }],
    store: { href: "https://apps.apple.com/us/app/afterglow-aod/id6846315777", label: "App Store (iPhone & iPad)" },
  },
  {
    slug: "yt-snap", seoTitle: "YT Snap, a free YouTube thumbnail downloader", name: "YT Snap", tagline: "Paste a YouTube link and download its thumbnails in every size.",
    platforms: ["WEB", "CHROME"], stack: ["Next.js", "PWA"], status: "SHIPPED", year: 2025, color: "#C9D0F5",
    url: "yt-snap.kjrlabs.in", shots: { d: "d1", p: ["p1"], bar: "#FBFBFC" },
    problem: "Getting a clean copy of a YouTube thumbnail usually means digging through page code or using a site full of ads.",
    approach: "Paste a link and YT Snap shows every thumbnail YouTube keeps for that video, up to 1280 × 720, along with the video details. Save one, or all of them in a ZIP. A Chrome extension does the same from the video page.",
    outcome: "Live on the web and as a Chrome extension. Free, with no sign-up.",
    metrics: [{ label: "Thumbnail sizes", value: "5" }, { label: "Download all as", value: "ZIP" }, { label: "Sign-up", value: "None" }],
    liveUrl: "https://yt-snap.kjrlabs.in",
    liveLabel: "Download thumbnails",
    store: { href: "https://chromewebstore.google.com/detail/dgkjmjkiobomdkcohebpjhlpobkigcck", label: "Chrome Web Store" },
  },
  {
    slug: "wisp", seoTitle: "Wisp, a free wallpaper maker for desktop and phone", name: "Wisp", tagline: "Wallpapers made for your screens. Pick a look, download it in the right size.",
    platforms: ["PWA"], stack: ["Canvas", "PWA"], status: "SHIPPED", year: 2026, color: "#D9D3EC",
    url: "wisp.kjrlabs.in", shots: { d: "d1", p: ["p1"], lock: true },
    problem: "Good wallpapers are hard to find in the exact size your screen needs.",
    approach: "Eight generated styles and a set of palettes. Type any word and the same wallpaper comes back every time, sized for 4K desktops, iPhone and Android.",
    outcome: "Live as an installable web app. No account, no clutter.",
    metrics: [{ label: "Styles", value: "8" }, { label: "Sizes", value: "3" }, { label: "Sign-up", value: "None" }],
    next: "A daily wallpaper that changes on its own.",
    liveUrl: "https://wisp.kjrlabs.in",
  },
];

export const stats = [
  { value: 6, suffix: "", label: "products shipped" }, // ponytail: bump as apps ship
  { value: 100, suffix: "%", label: "code ownership handed to clients" },
  { value: 14, suffix: "+", label: "years in quality assurance, so we test everything" },
];

export const principles = [
  { word: "CLEAR", body: "Plain-language scope, fixed milestones and weekly demos. You always know what is done and what is next.", color: "#DCE8DF", visual: "check" },
  { word: "LEAN", body: "No bloat. Native features before libraries. Less code means fewer bugs, faster pages and cheaper hosting.", color: "#F6E7A6", visual: "shrink" },
  { word: "YOURS", body: "You own the code, the accounts and the domain. No lock-in, no hostage hosting.", color: "#D9D3EC", visual: "key" },
  { word: "CORRECT", body: "Tested before you see it: requirements written down, changes reviewed, every release checked. A habit from 14 years in quality assurance.", color: "#FFD9C7", visual: "tests" },
];

export const process = [
  { title: "Say Hi", body: "Send a message, WhatsApp us or book a call. Tell us the problem and we will find the solution.", color: "#C9D0F5" },
  { title: "Scope Call", body: "A 30-minute call. You get a plain-language scope, a timeline in weeks and honest trade-offs.", color: "#DCE8DF" },
  { title: "Prototype", body: "A clickable first version within days, so you can react to something real.", color: "#D9D3EC" },
  { title: "Build in Sprints", body: "Short cycles with a live demo link every week. No black box.", color: "#F6E7A6" },
  { title: "Ship & Hand Over", body: "Launch, store submissions, documentation and full handover. Then we stay on call if you want us.", color: "#FFD9C7" },
];

// Estimator: every option adds a week range [min, max]. Tune freely.
export const estimator = {
  kinds: [
    { id: "web", label: "Web app", weeks: [3, 5] },
    { id: "mobile", label: "Mobile app", weeks: [4, 6] },
    { id: "ai", label: "AI tool", weeks: [3, 5] },
    { id: "internal", label: "Internal tool", weeks: [2, 4] },
    { id: "regulated", label: "Regulated / compliant tool", weeks: [6, 10] },
  ],
  features: [
    { id: "login", label: "Login", weeks: [0, 1] },
    { id: "payments", label: "Payments", weeks: [1, 1] },
    { id: "admin", label: "Admin dashboard", weeks: [1, 2] },
    { id: "ai", label: "AI features", weeks: [1, 2] },
    { id: "offline", label: "Offline mode", weeks: [1, 2] },
    { id: "audit", label: "Audit trail", weeks: [1, 2] },
    { id: "integrations", label: "Integrations", weeks: [1, 2] },
    { id: "store", label: "App Store launch", weeks: [1, 1] },
  ],
  design: [
    { id: "have", label: "We have designs", weeks: [0, 0] },
    { id: "need", label: "Need design", weeks: [1, 2] },
  ],
};

export const budgets = [
  "Under $2,000 / ₹1.7L",
  "$2,000–$5,000 / ₹1.7L–₹4.2L",
  "$5,000–$15,000 / ₹4.2L–₹12.5L",
  "$15,000+ / ₹12.5L+",
  "Not sure yet",
];

export const projectTypes = [
  "Web App", "Mobile App", "Website / Landing Page", "AI Tool",
  "Internal Tool / Automation", "MVP Sprint", "Design / Branding", "Regulated / Compliant Software", "Something else",
];

export const testimonials = [
  { quote: "It felt like working with someone inside our team, not an agency.", by: "Priya S.", role: "Clinic owner, Mumbai", placeholder: true },
  { quote: "We went from a spreadsheet nobody trusted to a tool the whole team uses.", by: "Daniel K.", role: "Operations Lead, New Jersey", placeholder: true },
  { quote: "Clear scope, weekly demos, and it shipped on time. That's rare.", by: "Meera J.", role: "Founder, Bengaluru", placeholder: true },
];

export const faqs = [
  { q: "Do you work with clients outside India?", a: "Yes. We work with clients anywhere. We plan calls inside the working hours we share." },
  { q: "How much does a project cost?", a: "Every project is scoped individually. After the scope call you get a clear fixed quote. We discuss budgets in USD or INR." },
  { q: "I'm not technical. Can I still work with you?", a: "Yes. Most of our clients are not. We explain everything in plain words, show you working screens every week and never ask you to read code." },
  { q: "Who owns the code?", a: "You do. The code, the repositories, the hosting accounts and the domain are yours from day one." },
  { q: "Can you work with our existing designs or codebase?", a: "Yes. We start with a short review and tell you honestly what to keep and what to change." },
  { q: "What happens after launch?", a: "We hand over everything with documentation. If you want, we stay on a simple monthly care plan for fixes and updates." },
  { q: "Can you publish apps to the App Store and Google Play for us?", a: "Yes. We prepare the listings, screenshots and review notes and submit under your developer accounts." },
  { q: "Do you build software for regulated industries?", a: "Yes. Privacy, access control and audit trails are built in from day one, along with the documents your auditors will ask for." },
];

export const ticker = {
  lastShipped: { text: "Picture-Line 1.1 for Mac" },
};

export const clientCities = [
  { name: "New York", tz: "America/New_York", lat: 40.7, lon: -74 },
  { name: "London", tz: "Europe/London", lat: 51.5, lon: -0.1 },
  { name: "Berlin", tz: "Europe/Berlin", lat: 52.5, lon: 13.4 },
  { name: "Dubai", tz: "Asia/Dubai", lat: 25.2, lon: 55.3 },
  { name: "Singapore", tz: "Asia/Singapore", lat: 1.35, lon: 103.8 },
];
export const home = { name: "Vadodara", lat: 22.3, lon: 73.2 };

// Toolbox tiles. `logo` keys into content/logos.ts; "ai" draws its own mark.
export const stack = [
  { sym: "Nx", logo: "nextjs", name: "Next.js", group: "Web", use: "Fast web apps and websites." },
  { sym: "Re", logo: "react", name: "React", group: "Web", use: "Interfaces that stay quick as they grow." },
  { sym: "Ts", logo: "typescript", name: "TypeScript", group: "Web", use: "Strict types, so bugs fail at build time." },
  { sym: "Tw", logo: "tailwind", name: "Tailwind CSS", group: "Web", use: "Consistent styling without a CSS maze." },
  { sym: "Sw", logo: "swift", name: "Swift", group: "Apps", use: "Native iOS apps that feel at home." },
  { sym: "Ex", logo: "expo", name: "Expo", group: "Apps", use: "One codebase for iOS and Android." },
  { sym: "Ta", logo: "tauri", name: "Tauri", group: "Apps", use: "Small, native desktop apps for Mac and Windows." },
  { sym: "Pg", logo: "postgresql", name: "PostgreSQL", group: "Data", use: "The database we trust with your records." },
  { sym: "Sq", logo: "sqlite", name: "SQLite", group: "Data", use: "Fast local data that works offline." },
  { sym: "Ai", logo: "ai", name: "AI", group: "AI", use: "Assistants, search and automation on your own data." },
  { sym: "Lk", logo: "livekit", name: "LiveKit", group: "Infra", use: "Real-time audio and video calls." },
  { sym: "Vc", logo: "vercel", name: "Vercel", group: "Infra", use: "Zero-fuss hosting for web front ends." },
  { sym: "Cf", logo: "coolify", name: "Coolify", group: "Infra", use: "Self-hosting on a server you own." },
  { sym: "Gh", logo: "github", name: "GitHub", group: "Infra", use: "Code, reviews and releases, in your account." },
];

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
];
