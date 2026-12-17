export type SectionId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface SlideMeta {
  id: number;
  title: string;
  section: SectionId;
  /** Number of click-steps. The final step always reveals the audience question. */
  steps: number;
  question: string;
  notes: string;
  /** Optional Bangla talking point for the presenter. */
  notesBn?: string;
}

export const SECTIONS: Record<SectionId, { name: string; color: string }> = {
  A: { name: 'The Frontend Revolution', color: '#3b82f6' },
  B: { name: 'Understanding the Technology', color: '#8b5cf6' },
  C: { name: 'Prompt Engineering', color: '#22d3ee' },
  D: { name: 'Building a Website Step by Step', color: '#f472b6' },
  E: { name: 'Real-World Projects & Opportunities', color: '#34d399' },
};

export const slides: SlideMeta[] = [
  {
    id: 1, section: 'A', steps: 5, title: 'The Future Is Being Built Right Now',
    question: 'Who here thinks building a website requires years of coding experience?',
    notes: 'Start on the blank screen and let silence work for a moment. Click 1: an idea appears. Click 2: the idea becomes a prompt. Click 3: AI drafts a layout. Click 4: a finished responsive website. Then ask the room — hands up — before moving on. Point out that everything they see today runs locally in this browser.',
    notesBn: 'শুরুতে খালি স্ক্রিন — তারপর আইডিয়া থেকে ওয়েবসাইট। জিজ্ঞেস করুন: কতজন মনে করেন ওয়েবসাইট বানাতে বছরের পর বছর কোডিং শিখতে হয়?',
  },
  {
    id: 2, section: 'A', steps: 5, title: 'What Is Frontend Development?',
    question: 'Which part of a website do you interact with every day?',
    notes: 'Use the restaurant analogy. Step 1 highlights the frontend (dining area). Step 2 sends a request to the backend (kitchen). Step 3 reads from the database (storage room). Step 4 returns the result to the frontend. The "Place order" button in the mock site replays the whole round-trip — invite someone to click it.',
    notesBn: 'ফ্রন্টএন্ড = ডাইনিং এরিয়া, ব্যাকএন্ড = রান্নাঘর, ডাটাবেস = স্টোররুম। আমরা প্রতিদিন যেটা দেখি ও ক্লিক করি, সেটাই ফ্রন্টএন্ড।',
  },
  {
    id: 3, section: 'A', steps: 6, title: 'How Was a Website Traditionally Built?',
    question: 'Which step do you think takes the most time?',
    notes: 'Walk through the classic pipeline. Each click advances the pipeline and the simulated developer types the next layer: HTML gives structure, CSS gives style, JavaScript gives behaviour. The counter button in the preview really works after the JavaScript step. Stress: this knowledge is still valuable — AI speeds up parts of it, it does not erase it.',
  },
  {
    id: 4, section: 'A', steps: 5, title: 'The AI Revolution in Frontend Development',
    question: 'Would you rather start from a blank screen or an AI-generated first draft?',
    notes: 'Left column: traditional workflow. Right column: AI-assisted workflow. Click 3 runs an illustrative race to a first draft — it is not a benchmark, just a visual. Click 4 highlights the most important line: human review and refinement.',
  },
  {
    id: 5, section: 'A', steps: 6, title: 'Does AI Replace Frontend Developers?',
    question: 'Who will be more valuable: someone who only writes code or someone who can solve problems using code and AI?',
    notes: 'Myth-busting slide. Show the AI draft, then flag its problems (contrast, missing alt text, unlabeled input, no mobile layout). Then show the developer-reviewed version. The toggle lets you flip back and forth live. End on the core message banner.',
    notesBn: 'AI কোড লিখতে পারে, কিন্তু সিদ্ধান্ত নেওয়া, রিভিউ করা আর মান নিশ্চিত করা — এগুলো ডেভেলপারের কাজ।',
  },
  {
    id: 6, section: 'B', steps: 6, title: 'The Frontend Technology Stack',
    question: 'Which technology makes a button interactive?',
    notes: 'Each click adds a layer from the bottom: HTML, CSS, JavaScript, React, Next.js. Click any layer to see what it is responsible for — each layer has a tiny live example on the right. The JavaScript example button genuinely counts clicks: use it to answer the closing question.',
  },
  {
    id: 7, section: 'B', steps: 6, title: 'What Is a Component?',
    question: 'Why would developers reuse a component instead of creating the same design repeatedly?',
    notes: 'Components are like LEGO bricks. Steps add Navbar, Hero, three Product Cards (same component, different data) and Footer. You can also press "Add Component" or remove parts manually. Point at the code: one <ProductCard /> definition, used three times.',
    notesBn: 'একবার বানাও, বারবার ব্যবহার করো — এটাই কম্পোনেন্টের মূল ধারণা।',
  },
  {
    id: 8, section: 'B', steps: 5, title: 'How Does a Website Become Responsive?',
    question: 'Why should a website look good on mobile?',
    notes: 'The same website re-arranges itself for desktop, tablet and mobile. Steps switch devices automatically; the device buttons work at any time. Then reveal the four core ideas: responsive layouts, flexible grids, media queries and mobile-first design.',
    notesBn: 'মোবাইল, ট্যাবলেট, ডেস্কটপ — সব স্ক্রিনে সুন্দর দেখানোই রেসপন্সিভ ডিজাইন।',
  },
  {
    id: 9, section: 'B', steps: 5, title: 'Meet Your AI Development Team',
    question: 'Which AI tool would you like to try first?',
    notes: 'Each tool has a different job. Click a tool card to see what it does, where it fits and a small visual of how it is used. Make clear that these tools overlap but are not interchangeable — and that features change often, so check each product\'s current documentation.',
  },
  {
    id: 10, section: 'B', steps: 6, title: 'The New Developer Workflow',
    question: 'Where do you think human creativity matters the most?',
    notes: 'The modern loop: Idea → AI Assistant → Prompt → UI Generation → Code → Review → Test → Deploy. Click any node to see an explanation and a mini demo. Step 5 marks where humans are essential.',
  },
  {
    id: 11, section: 'C', steps: 6, title: 'The Power of a Good Prompt',
    question: 'Which prompt gives AI better instructions?',
    notes: 'Contrast a vague prompt with a specific one. The outputs are simulated to illustrate the idea: vague in, generic out. Highlighted words in the strong prompt show the decisions the AI no longer has to guess.',
    notesBn: 'যত পরিষ্কার নির্দেশনা, তত ভালো ফলাফল।',
  },
  {
    id: 12, section: 'C', steps: 4, title: 'Anatomy of a Perfect Frontend Prompt',
    question: 'What happens when you give AI unclear requirements?',
    notes: 'Eight building blocks of a strong frontend prompt. Click a block\'s options to change the example value, then press "Generate Example Prompt" to assemble the full prompt. Ask the audience to suggest values — e.g. a local bakery.',
  },
  {
    id: 13, section: 'C', steps: 6, title: 'From Screenshot to Website',
    question: 'Could you recreate a website by analyzing its design?',
    notes: 'A design or screenshot can guide development. The AI analysis identifies components, then code is drafted and previewed. Be honest: the reconstruction is a starting point that needs review — pixel-perfect conversion is not guaranteed.',
  },
  {
    id: 14, section: 'C', steps: 2, title: 'Build a Landing Page with AI',
    question: 'Which website would you like to generate?',
    notes: 'Live demo. Type an idea (or pick a category), choose a style, press Generate and narrate the stages. All layouts are local and deterministic — no external AI is called. Let the audience pick the next category.',
  },
  {
    id: 15, section: 'D', steps: 5, title: 'Meet Your AI Coding Assistant',
    question: 'Would you like AI to explain the code it generates?',
    notes: 'A Cursor/VS Code-style workspace simulation. Step 1: developer asks for a Navbar. Step 2: the simulated assistant writes the component. Step 3: live preview — the mobile menu works. Step 4: the assistant explains the code. You can click files, tabs and the preview toggle at any time.',
  },
  {
    id: 16, section: 'D', steps: 7, title: "Let's Build Our First Component",
    question: 'Which part would you customize first?',
    notes: 'Build the Navbar in six small steps. Each click (or the "Generate Component" button) adds new code lines — highlighted — and the preview updates. Use "Preview" to toggle the mobile view and test the hamburger menu.',
  },
  {
    id: 17, section: 'D', steps: 4, title: 'Build the Hero Section',
    question: 'How important is the first impression of a website?',
    notes: 'A prompt generates a hero section. Then edit the heading, description, button text and theme — the preview updates instantly. Ask an audience member for a new heading and type it in live.',
  },
  {
    id: 18, section: 'D', steps: 8, title: 'Add More Components',
    question: 'How many sections does a professional landing page need?',
    notes: 'Each click assembles one more reusable section: Features, Services, Statistics, Testimonials, Pricing, FAQ, Footer. The canvas scrolls to the newest section. "Open Website Builder" launches the full drag-and-drop builder.',
  },
  {
    id: 19, section: 'D', steps: 4, title: 'Make It Interactive with JavaScript',
    question: 'Which interaction do you see most frequently on websites?',
    notes: 'Every tile is a real working interaction: button click, mobile menu, modal, form validation, tabs and accordion. Invite people to tell you what to click.',
  },
  {
    id: 20, section: 'D', steps: 5, title: 'Connect a Website with an API',
    question: 'Where does a website get live information from?',
    notes: 'An API is like a waiter: it takes your order to the kitchen and brings back the food. Search a city in the weather demo: you will see loading, success and (try "Atlantis") an error. Data is local mock data.',
    notesBn: 'API হলো ওয়েটারের মতো — আপনার অর্ডার রান্নাঘরে নিয়ে যায়, খাবার নিয়ে আসে।',
  },
  {
    id: 21, section: 'D', steps: 4, title: 'Debugging with AI',
    question: 'Should developers blindly trust AI-generated code?',
    notes: 'Choose a bug, show the broken UI, then press "Ask AI to Fix" to step through analysis → suggested fix → updated code → working preview. Repeat the warning: every fix must be reviewed and tested.',
    notesBn: 'AI-এর কোড চোখ বন্ধ করে বিশ্বাস করবেন না — রিভিউ ও টেস্ট করুন।',
  },
  {
    id: 22, section: 'D', steps: 4, title: 'Responsive Design and Quality Testing',
    question: 'Would you publish a website without testing it on mobile?',
    notes: 'A simulated QA dashboard. Pick a viewport and press "Run checks" to step through layout, typography, accessibility, performance, navigation and form behaviour. Results are illustrative for this demo site.',
  },
  {
    id: 23, section: 'D', steps: 4, title: 'Deploy Your Website',
    question: 'Would you like to publish your own website online?',
    notes: 'Explain Git (save points), GitHub (online home for code) and hosting (a computer that serves your site). Press "Deploy" to run the simulated pipeline — no real service is contacted. Vercel and Netlify are common examples.',
  },
  {
    id: 24, section: 'E', steps: 3, title: 'Five Websites You Can Build with AI',
    question: 'Which project would you build first?',
    notes: 'Click each project to see its description, key features, suggested technologies and an example AI prompt. Encourage everyone to pick one and write it down.',
  },
  {
    id: 25, section: 'E', steps: 3, title: 'From Website to Real Business Solution',
    question: 'What problem could you solve for a local business?',
    notes: 'Clients do not buy HTML or React — they buy solutions. Click each business to walk Problem → Solution → Website → Business Value.',
  },
  {
    id: 26, section: 'E', steps: 4, title: 'Freelancing Opportunities',
    question: 'If you had one professional portfolio project, where would you showcase it?',
    notes: 'Platforms and services. Be explicit: there is no guaranteed income or guaranteed clients — results depend on skills, portfolio quality, communication and consistency.',
  },
  {
    id: 27, section: 'E', steps: 3, title: 'Career Opportunities',
    question: 'Which career path interests you most?',
    notes: 'Roles and a realistic progression from Beginner to Specialist/Entrepreneur. Click each stage. No salary numbers on purpose — they vary widely by country, company and experience.',
  },
  {
    id: 28, section: 'E', steps: 7, title: 'What Skills Should You Learn?',
    question: 'Which skill would you start learning today?',
    notes: 'Five levels, each revealed by a click. Click a level to see how AI tools can support learning at that stage. Key message: AI supports learning; it does not replace understanding.',
  },
  {
    id: 29, section: 'E', steps: 5, title: 'Your 30-Day Frontend Challenge',
    question: 'Are you ready to build your first website in the next 30 days?',
    notes: 'Four weekly milestones. Click a week to see its tasks; tasks can be ticked off live. Suggest the audience screenshot this slide.',
    notesBn: '৩০ দিনে আপনার প্রথম ওয়েবসাইট — প্রতিদিন একটু একটু করে।',
  },
  {
    id: 30, section: 'E', steps: 5, title: 'The Choice Is Yours',
    question: "What's the first website YOU want to build?",
    notes: 'Cinematic close. Path A: waiting. Path B: building. Reveal the final message and the call to action, then open the floor for questions.',
    notesBn: 'AI আপনাকে টুল দেয়। আপনার সৃজনশীলতা দেয় দিকনির্দেশনা। আপনার দক্ষতা আইডিয়াকে বাস্তবে রূপ দেয়।',
  },
];

export const TOTAL_SLIDES = slides.length;
