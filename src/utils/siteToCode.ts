import type { SiteTemplate } from '../data/websiteTemplates';

const pascal = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const esc = (s = '') => s.replace(/"/g, '\\"');

/** Produces readable, syntactically valid React code describing a generated site. */
export function siteToCode(site: SiteTemplate) {
  const comps = Array.from(new Set(site.sections.map((s) => pascal(s.type))));
  const lines: string[] = [];
  lines.push(`import { ${comps.join(', ')} } from "./components";`, '');
  lines.push('export default function HomePage() {');
  lines.push('  return (');
  lines.push(`    <main className="min-h-screen bg-[${site.theme.bg}] text-[${site.theme.text}]">`);
  site.sections.forEach((s) => {
    const name = pascal(s.type);
    const props: string[] = [];
    if (s.title) props.push(`title="${esc(s.title)}"`);
    if (s.cta) props.push(`cta="${esc(s.cta)}"`);
    if (s.items?.length) props.push(`items={${s.type}Items}`);
    lines.push(`      <${name} ${props.join(' ')} />`.replace(/ \/>$/, ' />'));
  });
  lines.push('    </main>');
  lines.push('  );');
  lines.push('}');
  return lines.join('\n');
}
