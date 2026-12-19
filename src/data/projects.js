const ALL_PROJECTS = [
  {
    slug: 'gpm-studio',
    index: '01',
    tag: 'CLIENT WORK / E-COMMERCE',
    category: 'Full-Stack',
    faCategory: 'فول‌استک',
    title: 'GPM Studio — Collectibles Store',
    faTitle: 'فروشگاه اینترنتی GPM Studio',
    shortDesc:
      'An online store for collectible cards, stickers and gaming artwork.',
    faShortDesc:
      'فروشگاه اینترنتی فارسی برای کارت‌های کلکسیونی، پوستر گیمینگ و دکور اتاق با Next.js، سبد خرید و پنل مدیریت.',
    longDesc:
      'An online store for collectible cards, stickers and gaming artwork, with product collections and a shopping cart.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Vazirmatn RTL', 'E-Commerce'],
    architecture: [
      { layer: 'Storefront', detail: 'Next.js App Router pages with Tailwind-based responsive layouts in Persian RTL' },
      { layer: 'Product Gallery', detail: 'Collectible card and poster listings with high-resolution product imagery' },
      { layer: 'Cart & Checkout', detail: 'Client-side cart flow with order dispatch for nationwide delivery' },
      { layer: 'Content', detail: 'Collection pages and seasonal drops maintained for the studio' },
    ],
    imageSrc: '/images/projects/gpm-latest.jpg',
    gallery: [
      { src: '/images/projects/gpm-admin-blurred.jpg', caption: 'Operations & Orders Admin Panel', faCaption: 'پنل مدیریت سفارش‌ها و فروش' },
      { src: '/images/projects/gpm-login.jpg', caption: 'Responsive OTP Login Flow', faCaption: 'صفحه ورود ریسپانسیو با پیامک' },
      { src: '/images/projects/gpm-current.webp', caption: 'Storefront showcase', faCaption: 'نمای فروشگاه' },
      { src: '/images/projects/gpm-collections.webp', caption: 'Product collections' },
      { src: '/images/projects/gpm-feature.webp', caption: 'Featured collection' },
    ],
    githubUrl: null,
    liveUrl: 'https://gpm-studio.com',
    highlight: 'Client production • gpm-studio.com',
    year: '2026',
  },
  {
    slug: 'nextjs-usermanagement',
    index: '02',
    tag: 'NEXT.JS / CRUD & UI',
    category: 'REST API',
    faCategory: 'داشبورد و API',
    title: 'User Management Dashboard',
    faTitle: 'پنل مدیریت کاربران',
    shortDesc:
      'A dark glassmorphism dashboard for managing users — live search, validated add-user modal, data tables, and an animated Three.js starfield behind the UI. Runs on MockAPI.',
    faShortDesc:
      'داشبورد مدیریت کاربران با جست‌وجوی زنده، فرم اعتبارسنجی‌شده، جدول داده و پس‌زمینه سه‌بعدی Three.js.',
    longDesc:
      'A user management dashboard built with Next.js App Router. It covers the full CRUD loop: browsing users in clean data tables, live search, and adding new users through a modal form validated with React Hook Form. The UI is dark glassmorphism with cyan glow accents, sitting on an animated 3D starfield rendered with Three.js. User data comes from MockAPI as a stand-in REST backend, and the whole thing is responsive down to mobile.',
    tech: ['Next.js 15', 'React Hook Form', 'Material UI', 'Tailwind CSS', 'MockAPI'],
    architecture: [
      { layer: 'Dashboard UI', detail: 'Next.js App Router with data tables, modal states and glassmorphism styling' },
      { layer: 'Forms & Validation', detail: 'React Hook Form schemas for the add-user flow' },
      { layer: 'Data Layer', detail: 'CRUD against MockAPI REST endpoints (create, read, update, delete)' },
      { layer: 'Scene', detail: 'Animated Three.js starfield background behind the dashboard' },
    ],
    imageSrc: '/images/projects/usermanagement.webp',
    githubUrl: 'https://github.com/Elyasforghani/NextJs-Usermanagement',
    liveUrl: null,
    highlight: 'CRUD dashboard • MockAPI • Three.js starfield',
    year: '2026',
  },
  {
    slug: 'hotelabbasi-tailwindproject',
    index: '03',
    tag: 'TAILWIND / HOSPITALITY',
    category: 'Frontend',
    faCategory: 'فرانت‌اند',
    title: 'Hotel Abbasi Showcase',
    faTitle: 'وب‌سایت معرفی هتل عباسی',
    shortDesc:
      'A luxury hospitality portal for Isfahan’s historic Abbasi Hotel — fluid interactive sliders, custom navigation and responsive room showcases.',
    faShortDesc:
      'پورتال معرفی هتل تاریخی عباسی اصفهان با اسلایدرهای تعاملی، منوی اختصاصی و طراحی واکنش‌گرا.',
    longDesc:
      'A responsive showcase website for the historic Abbasi Hotel in Isfahan, built with Tailwind CSS. It features custom navigation architecture, fluid interactive sliders for the visual storytelling, and responsive layouts for room categories and dining spaces. The design leans on Iranian architectural motifs while keeping the structure simple and fast.',
    tech: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Swiper.js'],
    architecture: [
      { layer: 'Visual System', detail: 'Iranian architectural motifs on a mobile-first Tailwind base' },
      { layer: 'Sliders', detail: 'Swiper.js-based image sliders for suites and dining spaces' },
      { layer: 'Navigation', detail: 'Custom responsive navigation structure' },
    ],
    imageSrc: '/images/projects/hotelabbasi.jpg',
    githubUrl: 'https://github.com/Elyasforghani/hotelabbasi-tailwindproject',
    liveUrl: 'https://elyasforghani.github.io/hotelabbasi-tailwindproject',
    highlight: 'Heritage hotel showcase',
    year: '2024',
  },
  {
    slug: 'hopechurch-tailwind',
    index: '04',
    tag: 'TAILWIND / COMMUNITY',
    category: 'Frontend',
    faCategory: 'فرانت‌اند',
    title: 'Hope Church Website',
    faTitle: 'بازطراحی سایت Hope Church',
    shortDesc:
      'A warm, responsive redesign of a church website — service times, sermon library, testimonials and an embedded map, all in Tailwind CSS.',
    faShortDesc:
      'بازطراحی مدرن و واکنش‌گرا با Tailwind CSS شامل برنامه رویدادها، آرشیو محتوا و نقشه تعاملی.',
    longDesc:
      'A modern, responsive redesign of a church website built with Tailwind CSS. It includes a welcoming hero section, service times, "What to Expect" highlights, a sermon library, member testimonials and an embedded map. The layout is mobile-first and the design keeps contrast and readability front and center.',
    tech: ['Tailwind CSS', 'HTML5', 'JavaScript'],
    architecture: [
      { layer: 'Layout', detail: 'Mobile-first Tailwind utilities across all sections' },
      { layer: 'Content Sections', detail: 'Service times, sermon library, testimonials and map embed' },
      { layer: 'Accessibility', detail: 'Semantic landmarks and readable contrast' },
    ],
    imageSrc: '/images/projects/hope-church.webp',
    githubUrl: 'https://github.com/Elyasforghani/hopechurch-tailwind',
    liveUrl: 'https://elyasforghani.github.io/hopechurch-tailwind',
    highlight: 'Responsive community site',
    year: '2024',
  },
  {
    slug: 'parallax-portfolio',
    index: '05',
    tag: 'CREATIVE DEVELOPMENT & 3D',
    category: '3D & WebGL',
    faCategory: 'تعاملی و سه‌بعدی',
    title: 'Parallax Portfolio',
    faTitle: 'پورتفولیوی تعاملی و انیمیشنی',
    shortDesc:
      'A portfolio experiment with scroll-driven motion and layered imagery.',
    faShortDesc:
      'تجربه‌ای در طراحی پورتفولیو با تصویرهای چندلایه و حرکت هماهنگ با اسکرول.',
    longDesc:
      'An exploration of depth on a flat screen. ScrollTrigger coordinates the foreground and background layers, while Lenis smooths the movement between sections.',
    tech: ['Next.js 16', 'React 19', 'GSAP 3', 'Lenis'],
    architecture: [
      { layer: 'WebGL Canvas', detail: 'Three.js particle buffer geometry with cursor repulsion and line connections' },
      { layer: 'Motion', detail: 'GSAP ScrollTrigger timelines driving pinned sections and page transitions' },
      { layer: 'Scroll', detail: 'Lenis inertia scrolling synced with GSAP ticker' },
    ],
    imageSrc: '/images/projects/parrallax.webp',
    gallery: [
      { src: '/images/projects/parrallax.webp', caption: 'Opening scene', faCaption: 'نمای آغازین' },
      { src: '/images/projects/parrallax-2.webp', caption: 'Scroll sequence', faCaption: 'نمای اسکرول' },
    ],
    githubUrl: 'https://github.com/Elyasforghani/Portfolio',
    liveUrl: 'https://elyasforghani.com',
    highlight: 'This very site • GSAP • Lenis',
    year: '2026',
  },
  {
    slug: 'weather',
    index: '06',
    tag: 'JAVASCRIPT / LIVE API',
    category: 'Frontend',
    faCategory: 'فرانت‌اند',
    title: 'Weather Forecast App',
    faTitle: 'اپلیکیشن پیش‌بینی آب‌وهوا',
    shortDesc:
      'Search any city and get live conditions — asynchronous weather API calls, dynamic condition cards for temperature, wind and humidity.',
    faShortDesc:
      'جست‌وجوی هر شهر و دریافت وضعیت زنده دما، باد و رطوبت از API هواشناسی.',
    longDesc:
      'A real-time weather forecasting app. You search for a location, it fetches live data from a weather API asynchronously, and renders dynamic condition cards — temperature, wind, humidity — that adapt their visuals to the reported conditions. State changes between queries are handled cleanly so the UI never shows stale data.',
    tech: ['JavaScript', 'Weather API', 'CSS Grid', 'Async/Await'],
    architecture: [
      { layer: 'API Integration', detail: 'Async fetch pipeline parsing live weather payloads' },
      { layer: 'Condition Cards', detail: 'Temperature, wind and humidity views driven by API state' },
      { layer: 'Responsive UI', detail: 'Condition-aware styling and layout shifts' },
    ],
    imageSrc: '/images/projects/weather.webp',
    githubUrl: 'https://github.com/Elyasforghani/Weather',
    liveUrl: 'https://elyasforghani.github.io/Weather',
    highlight: 'Live weather API app',
    year: '2024',
  },
  {
    slug: 'password-strength-check',
    index: '07',
    tag: 'JAVASCRIPT / REGEX',
    category: 'Systems',
    faCategory: 'جاوااسکریپت',
    title: 'Password Strength Checker',
    faTitle: 'سنجش قدرت رمز عبور',
    shortDesc:
      'A utility that rates a password as you type — regex rules catch sequences, repeats and dictionary patterns, and a visual meter reacts instantly.',
    faShortDesc:
      'ابزار بررسی آنی امنیت رمز عبور با قوانین RegEx و نمایشگر بصری لحظه‌ای.',
    longDesc:
      'A client-side password strength checker. As you type, a set of heuristic regex rules evaluates the input — character variety, length, consecutive sequences, repeated characters and common patterns — and the score drives a visual meter with animated transitions. No backend, no libraries doing the thinking for it; the interesting part is the rules engine and keeping the feedback smooth while typing.',
    tech: ['JavaScript', 'RegEx', 'HTML/CSS'],
    architecture: [
      { layer: 'Rules Engine', detail: 'Regex heuristics for sequences, repeats and character diversity' },
      { layer: 'Scoring', detail: 'Live strength evaluation recalculated on every input event' },
      { layer: 'Feedback UI', detail: 'Animated strength meter with color transitions' },
    ],
    imageSrc: '/images/projects/password-strength.png',
    githubUrl: 'https://github.com/Elyasforghani/password-strength-check',
    liveUrl: 'https://elyasforghani.github.io/password-strength-check',
    highlight: 'Live regex strength meter',
    year: '2024',
  },
  {
    slug: 'dice-game',
    index: '08',
    tag: 'JAVASCRIPT / GAME LOGIC',
    category: 'Systems',
    faCategory: 'جاوااسکریپت',
    title: 'Dice Game — Two Player',
    faTitle: 'بازی تاس دونفره',
    shortDesc:
      'A two-player dice challenge with turn-based scoring, bankable points, roll risk and animated dice — plain JavaScript, no framework.',
    faShortDesc:
      'بازی دونفره با منطق نوبتی و انیمیشن تاس بدون فریم‌ورک و با جاوااسکریپت خالص.',
    longDesc:
      'A two-player dice game built with vanilla JavaScript. Players take turns rolling, accumulating scores, and deciding when to bank their points against the risk of losing the roll. Turn state, scores and animations are all managed through direct DOM updates and CSS keyframes — a small project, but a clean exercise in game state without any framework.',
    tech: ['JavaScript ES6+', 'DOM Manipulation', 'CSS Keyframes'],
    architecture: [
      { layer: 'Game Loop', detail: 'Turn-based state tracking rolls, active player and banked scores' },
      { layer: 'Rules', detail: 'Scoring logic with the roll-a-one risk trade-off' },
      { layer: 'Animation', detail: 'Dice roll keyframes with instant score reconciliation' },
    ],
    imageSrc: '/images/projects/dice.webp',
    githubUrl: 'https://github.com/Elyasforghani/dice-game',
    liveUrl: 'https://elyasforghani.github.io/dice-game',
    highlight: 'Two-player dice game',
    year: '2024',
  },
]


const comingSoon = { slug: 'kazhro', title: 'Kazhro', faTitle: 'کژرو', category: 'Full-Stack', faCategory: 'فول‌استک', shortDesc: 'A full-stack travel and local stays platform for Kurdistan & Hawraman — accommodations, tours, drivers, and payments.', faShortDesc: 'پلتفرم جامع گردشگری و رزرو اقامتگاه، تور، راننده و پرداخت آنلاین در کردستان و هورامان.', imageSrc: '/images/projects/kazhro-hero.jpg', gallery: [{ src: '/images/projects/kazhro-dashboard.jpg', caption: 'Host Dashboard & Bookings', faCaption: 'پنل میزبان و مدیریت رزروها' }, { src: '/images/projects/kazhro-login.jpg', caption: 'Responsive Password & OTP Login', faCaption: 'صفحه ورود ریسپانسیو (رمز و OTP)' }], year: '2026', tech: ['Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'Tailwind CSS', 'Capacitor'], architecture: [], liveUrl: null }
const bayt = { slug: 'bayt-mousavi', title: 'Bayt Mousavi', faTitle: 'بیت موسوی', category: 'Website', faCategory: 'وب‌سایت', shortDesc: 'A multilingual website for furnished accommodation in Tehran.', faShortDesc: 'وب‌سایتی چندزبانه برای معرفی اقامتگاه‌های مبله در تهران.', longDesc: 'A multilingual website presenting furnished accommodation in Tehran, with Persian and Arabic experiences.', imageSrc: '/images/projects/bayt-current.webp', gallery: [{src:'/images/projects/bayt-arabic.webp',caption:'Arabic version'}], year: '', tech: [], architecture: [], liveUrl: 'https://baytmousavi.com' }
const atelier = {
  slug: 'atelier', title: 'Elyas Forghani', faTitle: 'الیاس فرقانی',
  category: 'Portfolio', faCategory: 'پورتفولیو',
  imageSrc: '/share/elyas.jpg', liveUrl: '/',
  shortDesc: 'A bilingual portfolio with interactive service previews and project case studies.',
  faShortDesc: 'پورتفولیوی دوزبانه با معرفی تعاملی خدمات و بررسی پروژه‌ها.',
  tech: ['Next.js', 'React', 'Framer Motion', 'SVG', 'Vazirmatn']
}
export const PROJECTS = [bayt, ALL_PROJECTS.find(p => p.slug === 'gpm-studio'), ALL_PROJECTS.find(p => p.slug === 'nextjs-usermanagement'), comingSoon, ...['parallax-portfolio','weather','hopechurch-tailwind'].map(slug => ALL_PROJECTS.find(p => p.slug === slug)), atelier].filter(Boolean)
