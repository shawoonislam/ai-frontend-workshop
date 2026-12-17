export type SectionType =
  | 'navbar' | 'hero' | 'features' | 'services' | 'cards' | 'stats'
  | 'testimonials' | 'pricing' | 'faq' | 'cta' | 'footer' | 'gallery';

export type IconKey =
  | 'zap' | 'shield' | 'chart' | 'users' | 'star' | 'heart' | 'globe' | 'rocket' | 'palette' | 'code'
  | 'coffee' | 'pizza' | 'truck' | 'book' | 'award' | 'dumbbell' | 'clock' | 'megaphone' | 'target'
  | 'home' | 'map' | 'cart' | 'smartphone' | 'search' | 'calendar' | 'sparkles' | 'leaf';

export type ArtKey = 'dashboard' | 'food' | 'product' | 'portrait' | 'book' | 'fitness' | 'coffee' | 'house' | 'megaphone';

export interface SectionItem {
  title: string;
  text?: string;
  meta?: string;
  icon?: IconKey;
  highlight?: boolean;
}

export interface SiteSection {
  id: string;
  type: SectionType;
  title?: string;
  subtitle?: string;
  cta?: string;
  cta2?: string;
  items?: SectionItem[];
  padding?: number; // vertical padding in px (virtual viewport)
  align?: 'left' | 'center';
  accent?: string; // optional per-section accent override
}

export interface SiteTheme {
  id: string;
  name: string;
  dark: boolean;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accent2: string;
  border: string;
  radius: number;
  font: string;
}

export interface SiteTemplate {
  id: string;
  name: string;
  brand: string;
  url: string;
  art: ArtKey;
  theme: SiteTheme;
  sections: SiteSection[];
}

const sans = 'Inter, system-ui, sans-serif';
const serif = 'Georgia, "Times New Roman", serif';

export const THEMES: Record<string, SiteTheme> = {
  midnight: { id: 'midnight', name: 'Midnight', dark: true, bg: '#0b1020', surface: '#141b2f', text: '#f8fafc', muted: '#94a3b8', accent: '#3b82f6', accent2: '#8b5cf6', border: '#243049', radius: 14, font: sans },
  light: { id: 'light', name: 'Clean Light', dark: false, bg: '#ffffff', surface: '#f4f6fb', text: '#0f172a', muted: '#64748b', accent: '#2563eb', accent2: '#0ea5e9', border: '#e2e8f0', radius: 12, font: sans },
  sunset: { id: 'sunset', name: 'Warm Sunset', dark: true, bg: '#1a0f0a', surface: '#2a1810', text: '#fff7ed', muted: '#fdba74', accent: '#f97316', accent2: '#facc15', border: '#4a2a18', radius: 18, font: serif },
  forest: { id: 'forest', name: 'Fresh Forest', dark: false, bg: '#f6fbf7', surface: '#e6f4ea', text: '#0f2e1d', muted: '#4b6b57', accent: '#16a34a', accent2: '#0d9488', border: '#cfe6d6', radius: 16, font: sans },
  neon: { id: 'neon', name: 'Neon Bold', dark: true, bg: '#0a0014', surface: '#1a0b2e', text: '#ffffff', muted: '#c4b5fd', accent: '#ec4899', accent2: '#a855f7', border: '#3b1d5e', radius: 20, font: sans },
  mono: { id: 'mono', name: 'Minimal Mono', dark: false, bg: '#fafafa', surface: '#f0f0f0', text: '#111111', muted: '#6b6b6b', accent: '#111111', accent2: '#525252', border: '#e5e5e5', radius: 4, font: sans },
};

let uid = 0;
export const newId = (type: string) => `${type}-${++uid}-${Math.random().toString(36).slice(2, 6)}`;

const nav = (brand: string, links: string[], cta: string): SiteSection => ({
  id: newId('navbar'), type: 'navbar', title: brand, cta, items: links.map((l) => ({ title: l })),
});

export const templates: Record<string, SiteTemplate> = {
  portfolio: {
    id: 'portfolio', name: 'Portfolio', brand: 'Nadia.design', url: 'nadia.design', art: 'portrait', theme: THEMES.midnight,
    sections: [
      nav('Nadia.design', ['Work', 'About', 'Process', 'Contact'], 'Hire me'),
      { id: newId('hero'), type: 'hero', title: 'I design calm, useful digital products.', subtitle: 'Product designer & frontend developer crafting interfaces for startups and nonprofits.', cta: 'View my work', cta2: 'Download CV' },
      { id: newId('cards'), type: 'cards', title: 'Selected Work', subtitle: 'Case studies from recent projects', items: [
        { title: 'Health Tracker App', text: 'Mobile UX for daily habits', meta: 'UI/UX', icon: 'heart' },
        { title: 'Bakery Website', text: 'Online ordering for a local shop', meta: 'Web', icon: 'coffee' },
        { title: 'Analytics Dashboard', text: 'Data clarity for a SaaS team', meta: 'Product', icon: 'chart' },
      ] },
      { id: newId('features'), type: 'features', title: 'What I Do', items: [
        { title: 'UI Design', text: 'Figma prototypes and design systems', icon: 'palette' },
        { title: 'Frontend Build', text: 'React, Tailwind and Next.js', icon: 'code' },
        { title: 'Accessibility', text: 'Inclusive, readable interfaces', icon: 'users' },
      ] },
      { id: newId('testimonials'), type: 'testimonials', title: 'Kind Words', items: [
        { title: 'Rafi, Startup Founder', text: 'Nadia turned a messy idea into a product our users love.' },
        { title: 'Mina, NGO Lead', text: 'Clear communication and beautiful, fast pages.' },
      ] },
      { id: newId('cta'), type: 'cta', title: 'Have a project in mind?', subtitle: 'Let\'s build something thoughtful together.', cta: 'Say hello' },
      { id: newId('footer'), type: 'footer', title: 'Nadia.design', subtitle: '© 2026 Nadia Karim. All rights reserved.', items: [{ title: 'Dribbble' }, { title: 'GitHub' }, { title: 'LinkedIn' }] },
    ],
  },
  agency: {
    id: 'agency', name: 'Agency', brand: 'PixelPulse', url: 'pixelpulse.agency', art: 'megaphone', theme: THEMES.neon,
    sections: [
      nav('PixelPulse', ['Services', 'Work', 'Results', 'Contact'], 'Book a call'),
      { id: newId('hero'), type: 'hero', title: 'Digital marketing that makes brands impossible to ignore.', subtitle: 'Strategy, content, ads and websites — one creative team for ambitious businesses.', cta: 'Get a free audit', cta2: 'See our work' },
      { id: newId('services'), type: 'services', title: 'Our Services', items: [
        { title: 'Social Media', text: 'Content calendars & community growth', icon: 'megaphone' },
        { title: 'Performance Ads', text: 'Campaigns measured by real outcomes', icon: 'target' },
        { title: 'SEO & Content', text: 'Be found when customers search', icon: 'search' },
        { title: 'Web Design', text: 'Fast landing pages that convert', icon: 'code' },
      ] },
      { id: newId('stats'), type: 'stats', title: 'How we work', items: [
        { title: 'Discover', meta: '01' }, { title: 'Plan', meta: '02' }, { title: 'Create', meta: '03' }, { title: 'Measure', meta: '04' },
      ] },
      { id: newId('testimonials'), type: 'testimonials', title: 'Client Stories', items: [
        { title: 'Owner, Urban Café', text: 'Our new campaign finally explained what makes us different.' },
        { title: 'CEO, Brightly', text: 'Creative, fast and always on brand.' },
      ] },
      { id: newId('cta'), type: 'cta', title: 'Ready to grow your brand?', subtitle: 'Book a 20-minute strategy call.', cta: 'Book a call' },
      { id: newId('footer'), type: 'footer', title: 'PixelPulse', subtitle: '© 2026 PixelPulse Agency', items: [{ title: 'Instagram' }, { title: 'LinkedIn' }, { title: 'Email' }] },
    ],
  },
  restaurant: {
    id: 'restaurant', name: 'Restaurant', brand: 'Spice Garden', url: 'spicegarden.menu', art: 'food', theme: THEMES.sunset,
    sections: [
      nav('Spice Garden', ['Menu', 'About', 'Reservations', 'Contact'], 'Order online'),
      { id: newId('hero'), type: 'hero', title: 'Slow-cooked flavours, served fresh every day.', subtitle: 'Traditional recipes, seasonal ingredients and a warm table waiting for you.', cta: 'View menu', cta2: 'Reserve a table' },
      { id: newId('cards'), type: 'cards', title: 'Chef\'s Specials', subtitle: 'Most loved dishes this week', items: [
        { title: 'Kacchi Biryani', text: 'Fragrant rice, tender mutton', meta: '৳ 450', icon: 'pizza' },
        { title: 'Grilled Fish', text: 'Lemon, herbs, mustard sauce', meta: '৳ 520', icon: 'leaf' },
        { title: 'Mango Lassi', text: 'Chilled, creamy, refreshing', meta: '৳ 160', icon: 'coffee' },
      ] },
      { id: newId('features'), type: 'features', title: 'Why guests come back', items: [
        { title: 'Fresh Daily', text: 'Ingredients from local markets', icon: 'leaf' },
        { title: 'Fast Delivery', text: 'Hot food at your door', icon: 'truck' },
        { title: 'Family Space', text: 'Comfortable seating for groups', icon: 'users' },
      ] },
      { id: newId('testimonials'), type: 'testimonials', title: 'Guest Reviews', items: [
        { title: 'Tania', text: 'The biryani tastes like home. Booking online was so easy!' },
        { title: 'Arif', text: 'Friendly staff and quick delivery every time.' },
      ] },
      { id: newId('footer'), type: 'footer', title: 'Spice Garden', subtitle: 'Open daily · 12pm – 11pm', items: [{ title: 'Facebook' }, { title: 'Instagram' }, { title: 'Call us' }] },
    ],
  },
  ecommerce: {
    id: 'ecommerce', name: 'E-commerce', brand: 'UrbanThread', url: 'urbanthread.shop', art: 'product', theme: THEMES.light,
    sections: [
      nav('UrbanThread', ['New', 'Men', 'Women', 'Sale'], 'Cart (2)'),
      { id: newId('hero'), type: 'hero', title: 'Everyday essentials, designed to last.', subtitle: 'Comfortable clothing made from responsible materials. Free returns within 14 days.', cta: 'Shop new arrivals', cta2: 'View lookbook' },
      { id: newId('cards'), type: 'cards', title: 'Trending Now', subtitle: 'Best sellers this week', items: [
        { title: 'Classic Hoodie', text: 'Organic cotton', meta: '$48', icon: 'heart' },
        { title: 'Canvas Sneakers', text: 'All-day comfort', meta: '$65', icon: 'star' },
        { title: 'Everyday Tote', text: 'Recycled fabric', meta: '$29', icon: 'cart' },
      ] },
      { id: newId('features'), type: 'features', title: 'Shop with confidence', items: [
        { title: 'Free Shipping', text: 'On orders over $50', icon: 'truck' },
        { title: 'Secure Payment', text: 'Protected checkout', icon: 'shield' },
        { title: 'Easy Returns', text: '14-day return window', icon: 'clock' },
      ] },
      { id: newId('cta'), type: 'cta', title: 'Join the club', subtitle: 'Early access to drops and members-only offers.', cta: 'Sign up' },
      { id: newId('footer'), type: 'footer', title: 'UrbanThread', subtitle: '© 2026 UrbanThread Store', items: [{ title: 'Help' }, { title: 'Shipping' }, { title: 'Returns' }] },
    ],
  },
  education: {
    id: 'education', name: 'Education', brand: 'LearnLab', url: 'learnlab.academy', art: 'book', theme: THEMES.forest,
    sections: [
      nav('LearnLab', ['Courses', 'Admissions', 'Teachers', 'Contact'], 'Apply now'),
      { id: newId('hero'), type: 'hero', title: 'A school where curiosity leads the way.', subtitle: 'Project-based learning, caring teachers and a modern campus. Admissions open for 2027.', cta: 'Start admission', cta2: 'Book a campus tour' },
      { id: newId('features'), type: 'features', title: 'Programs', items: [
        { title: 'Science & Coding', text: 'Hands-on labs from Grade 3', icon: 'code' },
        { title: 'Arts & Music', text: 'Creativity every week', icon: 'palette' },
        { title: 'Sports', text: 'Teamwork and wellbeing', icon: 'award' },
      ] },
      { id: newId('stats'), type: 'stats', title: 'Admission in 4 steps', items: [
        { title: 'Apply online', meta: '1' }, { title: 'Visit campus', meta: '2' }, { title: 'Meet teachers', meta: '3' }, { title: 'Join class', meta: '4' },
      ] },
      { id: newId('faq'), type: 'faq', title: 'Frequently Asked Questions', items: [
        { title: 'When do admissions close?', text: 'Applications are reviewed on a rolling basis until seats are filled.' },
        { title: 'Is there transport?', text: 'Yes, school buses cover major routes.' },
        { title: 'Can I visit before applying?', text: 'Absolutely — book a campus tour any weekday.' },
      ] },
      { id: newId('footer'), type: 'footer', title: 'LearnLab Academy', subtitle: '© 2026 LearnLab', items: [{ title: 'Calendar' }, { title: 'Parents' }, { title: 'Careers' }] },
    ],
  },
  saas: {
    id: 'saas', name: 'SaaS', brand: 'FlowMetrics', url: 'flowmetrics.app', art: 'dashboard', theme: THEMES.midnight,
    sections: [
      nav('FlowMetrics', ['Product', 'Pricing', 'Docs', 'Login'], 'Start free'),
      { id: newId('hero'), type: 'hero', title: 'Understand your product in one clear dashboard.', subtitle: 'Track signups, usage and revenue without spreadsheets. Set up in minutes.', cta: 'Start free trial', cta2: 'Watch demo' },
      { id: newId('features'), type: 'features', title: 'Everything your team needs', items: [
        { title: 'Live Analytics', text: 'Real-time charts and alerts', icon: 'chart' },
        { title: 'Team Workspaces', text: 'Share insights with everyone', icon: 'users' },
        { title: 'Secure by Default', text: 'Role-based access control', icon: 'shield' },
      ] },
      { id: newId('pricing'), type: 'pricing', title: 'Simple pricing', items: [
        { title: 'Starter', meta: '$0', text: '1 project · Basic charts' },
        { title: 'Pro', meta: '$29', text: 'Unlimited projects · Alerts', highlight: true },
        { title: 'Team', meta: '$79', text: 'Workspaces · Priority support' },
      ] },
      { id: newId('faq'), type: 'faq', title: 'Questions', items: [
        { title: 'Is there a free plan?', text: 'Yes, Starter is free forever.' },
        { title: 'Can I cancel anytime?', text: 'Yes, no contracts.' },
      ] },
      { id: newId('footer'), type: 'footer', title: 'FlowMetrics', subtitle: '© 2026 FlowMetrics Inc.', items: [{ title: 'Privacy' }, { title: 'Terms' }, { title: 'Status' }] },
    ],
  },
  fitness: {
    id: 'fitness', name: 'Fitness', brand: 'IRONPULSE', url: 'ironpulse.fit', art: 'fitness', theme: { ...THEMES.midnight, id: 'fitness', bg: '#07090d', surface: '#12161f', accent: '#a3e635', accent2: '#22d3ee', border: '#1f2633' },
    sections: [
      nav('IRONPULSE', ['Programs', 'Coaches', 'Pricing', 'Stories'], 'Join now'),
      { id: newId('hero'), type: 'hero', title: 'Train like it matters. Because it does.', subtitle: 'Premium coaching, smart programs and a community that keeps you moving.', cta: 'Start 7-day trial', cta2: 'View programs' },
      { id: newId('pricing'), type: 'pricing', title: 'Membership', items: [
        { title: 'Basic', meta: '$19', text: 'Gym access · App' },
        { title: 'Premium', meta: '$49', text: 'Coaching · Classes · App', highlight: true },
        { title: 'Elite', meta: '$99', text: '1:1 coach · Nutrition plan' },
      ] },
      { id: newId('testimonials'), type: 'testimonials', title: 'Member Stories', items: [
        { title: 'Sami', text: 'The coaches made training fun again.' },
        { title: 'Lina', text: 'Clear plans, real progress, great vibe.' },
      ] },
      { id: newId('footer'), type: 'footer', title: 'IRONPULSE', subtitle: '© 2026 IronPulse Fitness', items: [{ title: 'Instagram' }, { title: 'YouTube' }, { title: 'Contact' }] },
    ],
  },
  cafe: {
    id: 'cafe', name: 'Café', brand: 'Brew & Bloom', url: 'brewandbloom.cafe', art: 'coffee', theme: { ...THEMES.sunset, id: 'cafe', font: sans, bg: '#120c08', accent: '#f59e0b', accent2: '#f472b6' },
    sections: [
      nav('Brew & Bloom', ['Menu', 'Story', 'Visit'], 'Order'),
      { id: newId('hero'), type: 'hero', title: 'Coffee, flowers & slow mornings.', subtitle: 'Specialty coffee and fresh pastries in the heart of the city.', cta: 'Order ahead', cta2: 'See menu' },
      { id: newId('cards'), type: 'cards', title: 'Favourites', items: [
        { title: 'Iced Latte', meta: '$4.5', text: 'Double shot', icon: 'coffee' },
        { title: 'Croissant', meta: '$3', text: 'Baked daily', icon: 'star' },
        { title: 'Rose Tea', meta: '$3.5', text: 'House blend', icon: 'leaf' },
      ] },
      { id: newId('footer'), type: 'footer', title: 'Brew & Bloom', subtitle: 'Open 7am – 9pm', items: [{ title: 'Instagram' }, { title: 'Map' }] },
    ],
  },
  realestate: {
    id: 'realestate', name: 'Real Estate', brand: 'HomeNest', url: 'homenest.homes', art: 'house', theme: THEMES.light,
    sections: [
      nav('HomeNest', ['Buy', 'Rent', 'Sell', 'Agents'], 'List property'),
      { id: newId('hero'), type: 'hero', title: 'Find a home that fits your life.', subtitle: 'Verified listings, virtual tours and trusted local agents.', cta: 'Search homes', cta2: 'Talk to an agent' },
      { id: newId('cards'), type: 'cards', title: 'Featured Listings', items: [
        { title: '3-Bed Apartment', text: 'Gulshan · 1,650 sq ft', meta: 'For sale', icon: 'home' },
        { title: 'Lake View Flat', text: 'Dhanmondi · 1,200 sq ft', meta: 'For rent', icon: 'map' },
        { title: 'Family House', text: 'Uttara · 2,400 sq ft', meta: 'For sale', icon: 'home' },
      ] },
      { id: newId('footer'), type: 'footer', title: 'HomeNest', subtitle: '© 2026 HomeNest', items: [{ title: 'About' }, { title: 'Contact' }] },
    ],
  },
};

/** Deep-clone a template with fresh section ids so it can be edited safely. */
export function cloneTemplate(id: keyof typeof templates | string, themeId?: string): SiteTemplate {
  const t = templates[id] ?? templates.saas;
  return {
    ...t,
    theme: themeId && THEMES[themeId] ? THEMES[themeId] : t.theme,
    sections: t.sections.map((s) => ({ ...s, id: newId(s.type), items: s.items?.map((i) => ({ ...i })) })),
  };
}

/** Default content for sections added from the builder's component library. */
export function defaultSection(type: SectionType): SiteSection {
  const base = { id: newId(type), type };
  switch (type) {
    case 'navbar': return { ...nav('MyBrand', ['Home', 'Features', 'Pricing', 'Contact'], 'Get started'), id: base.id };
    case 'hero': return { ...base, title: 'Build something people love.', subtitle: 'A short, clear sentence that explains what you offer and why it matters.', cta: 'Get started', cta2: 'Learn more' };
    case 'features': return { ...base, title: 'Features', items: [
      { title: 'Fast', text: 'Loads quickly on every device', icon: 'zap' },
      { title: 'Secure', text: 'Built with best practices', icon: 'shield' },
      { title: 'Responsive', text: 'Looks great on mobile', icon: 'smartphone' },
    ] };
    case 'services': return { ...base, title: 'Services', items: [
      { title: 'Web Design', text: 'Modern, accessible layouts', icon: 'palette' },
      { title: 'Development', text: 'React & Next.js builds', icon: 'code' },
      { title: 'SEO', text: 'Help customers find you', icon: 'search' },
      { title: 'Support', text: 'Ongoing maintenance', icon: 'heart' },
    ] };
    case 'cards': return { ...base, title: 'Products', subtitle: 'One card component, reused with different data', items: [
      { title: 'Starter Kit', text: 'Everything to begin', meta: '$19', icon: 'rocket' },
      { title: 'Pro Pack', text: 'For growing teams', meta: '$49', icon: 'star' },
      { title: 'Studio', text: 'Advanced features', meta: '$99', icon: 'sparkles' },
    ] };
    case 'stats': return { ...base, title: 'How it works', items: [
      { title: 'Plan', meta: '01' }, { title: 'Design', meta: '02' }, { title: 'Build', meta: '03' }, { title: 'Launch', meta: '04' },
    ] };
    case 'testimonials': return { ...base, title: 'What people say', items: [
      { title: 'Ayaan, Founder', text: 'Clean design and a smooth experience.' },
      { title: 'Sara, Designer', text: 'Exactly what our customers needed.' },
    ] };
    case 'pricing': return { ...base, title: 'Pricing', items: [
      { title: 'Basic', meta: '$9', text: 'For individuals' },
      { title: 'Pro', meta: '$29', text: 'For professionals', highlight: true },
      { title: 'Team', meta: '$59', text: 'For teams' },
    ] };
    case 'faq': return { ...base, title: 'FAQ', items: [
      { title: 'How do I get started?', text: 'Click "Get started" and follow the steps.' },
      { title: 'Can I cancel anytime?', text: 'Yes, there are no long-term contracts.' },
    ] };
    case 'cta': return { ...base, title: 'Ready to start?', subtitle: 'Join today — it only takes a minute.', cta: 'Get started' };
    case 'gallery': return { ...base, title: 'Gallery', items: [{ title: 'One' }, { title: 'Two' }, { title: 'Three' }, { title: 'Four' }] };
    case 'footer': return { ...base, title: 'MyBrand', subtitle: '© 2026 MyBrand. All rights reserved.', items: [{ title: 'Privacy' }, { title: 'Terms' }, { title: 'Contact' }] };
  }
}

export const SECTION_LABELS: Record<SectionType, string> = {
  navbar: 'Navbar', hero: 'Hero', features: 'Features', services: 'Services', cards: 'Cards', stats: 'Steps / Stats',
  testimonials: 'Testimonials', pricing: 'Pricing', faq: 'FAQ', cta: 'Call to Action', footer: 'Footer', gallery: 'Gallery',
};
