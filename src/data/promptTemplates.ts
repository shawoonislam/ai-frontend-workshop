export interface PromptTemplate {
  id: string;
  label: string;
  templateId: string;
  prompt: string;
  keywords: string[];
}

export const promptTemplates: PromptTemplate[] = [
  {
    id: 'portfolio', label: 'Portfolio', templateId: 'portfolio',
    prompt: 'Build a personal portfolio website for a product designer with selected work, services, testimonials and a contact call-to-action.',
    keywords: ['portfolio', 'personal', 'designer', 'resume', 'cv', 'freelancer'],
  },
  {
    id: 'agency', label: 'Agency', templateId: 'agency',
    prompt: 'Build a modern website for a digital marketing agency.',
    keywords: ['agency', 'marketing', 'studio', 'advertising', 'brand'],
  },
  {
    id: 'restaurant', label: 'Restaurant', templateId: 'restaurant',
    prompt: 'Build a warm, inviting website for a restaurant with a menu of chef specials, online ordering and reservations.',
    keywords: ['restaurant', 'food', 'menu', 'cafe', 'café', 'kitchen', 'biryani', 'bakery'],
  },
  {
    id: 'ecommerce', label: 'E-commerce', templateId: 'ecommerce',
    prompt: 'Build a clean e-commerce store for a clothing brand with trending products, trust badges and a newsletter signup.',
    keywords: ['shop', 'store', 'ecommerce', 'e-commerce', 'clothing', 'product', 'sell'],
  },
  {
    id: 'education', label: 'Education', templateId: 'education',
    prompt: 'Build a friendly school website with programs, a 4-step admission process and FAQs for parents.',
    keywords: ['school', 'education', 'course', 'academy', 'admission', 'university', 'learn'],
  },
  {
    id: 'saas', label: 'SaaS', templateId: 'saas',
    prompt: 'Build a SaaS landing page for an analytics product with features, pricing plans and FAQs.',
    keywords: ['saas', 'software', 'app', 'analytics', 'dashboard', 'startup', 'platform'],
  },
];

export const STYLE_OPTIONS = [
  { id: 'auto', label: 'Auto (best match)' },
  { id: 'midnight', label: 'Dark Premium' },
  { id: 'light', label: 'Clean Light' },
  { id: 'neon', label: 'Bold Neon' },
  { id: 'sunset', label: 'Warm Elegant' },
  { id: 'forest', label: 'Fresh & Friendly' },
  { id: 'mono', label: 'Minimal' },
];

/** Deterministic "understanding": keyword match, otherwise the selected category. */
export function detectTemplate(text: string, fallback: string) {
  const t = text.toLowerCase();
  let best: { id: string; score: number } = { id: fallback, score: 0 };
  for (const p of promptTemplates) {
    const score = p.keywords.reduce((n, k) => n + (t.includes(k) ? 1 : 0), 0);
    if (score > best.score) best = { id: p.templateId, score };
  }
  return best.id;
}

export const GENERATION_STAGES = [
  { id: 'understand', label: 'Understanding requirements' },
  { id: 'plan', label: 'Planning website sections' },
  { id: 'select', label: 'Selecting components' },
  { id: 'code', label: 'Generating code' },
  { id: 'style', label: 'Applying styles' },
  { id: 'responsive', label: 'Making it responsive' },
  { id: 'final', label: 'Final preview' },
];
