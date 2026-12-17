import type { Lang } from '../utils/highlight';

/** Progressive Navbar snapshots (slide 16). Each is valid TSX. */
export const navbarSteps: { label: string; code: string }[] = [
  {
    label: 'Create Navbar component',
    code: `export default function Navbar() {
  return (
    <nav className="navbar">
    </nav>
  );
}`,
  },
  {
    label: 'Add logo',
    code: `export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">Nova</a>
    </nav>
  );
}`,
  },
  {
    label: 'Add navigation links',
    code: `const links = ["Home", "Features", "Pricing", "Contact"];

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">Nova</a>
      <ul className="links">
        {links.map((link) => (
          <li key={link}><a href={"#" + link}>{link}</a></li>
        ))}
      </ul>
    </nav>
  );
}`,
  },
  {
    label: 'Add CTA button',
    code: `const links = ["Home", "Features", "Pricing", "Contact"];

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">Nova</a>
      <ul className="links">
        {links.map((link) => (
          <li key={link}><a href={"#" + link}>{link}</a></li>
        ))}
      </ul>
      <button className="cta">Get Started</button>
    </nav>
  );
}`,
  },
  {
    label: 'Add responsive menu',
    code: `import { useState } from "react";

const links = ["Home", "Features", "Pricing", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <a href="/" className="logo">Nova</a>
      <button
        className="menu-toggle"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >☰</button>
      <ul className={open ? "links open" : "links"}>
        {links.map((link) => (
          <li key={link}><a href={"#" + link}>{link}</a></li>
        ))}
      </ul>
      <button className="cta">Get Started</button>
    </nav>
  );
}`,
  },
  {
    label: 'Preview the result',
    code: `import { useState } from "react";

const links = ["Home", "Features", "Pricing", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <a href="/" className="logo">Nova</a>
      <button
        className="menu-toggle"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >☰</button>
      <ul className={open ? "links open" : "links"}>
        {links.map((link) => (
          <li key={link}><a href={"#" + link}>{link}</a></li>
        ))}
      </ul>
      <button className="cta">Get Started</button>
    </nav>
  );
}`,
  },
];

/** Lines that are new compared with the previous snapshot (1-based). */
export function newLines(prev: string, next: string) {
  const old = new Set(prev.split('\n').map((l) => l.trim()));
  return next.split('\n').map((l, i) => (!old.has(l.trim()) && l.trim() ? i + 1 : 0)).filter(Boolean);
}

export const NAVBAR_FINAL = navbarSteps[4].code;

export const NAVBAR_CSS = `.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 32px;
}

.menu-toggle { display: none; }

@media (max-width: 640px) {
  .menu-toggle { display: block; }
  .links { display: none; }
  .links.open { display: flex; flex-direction: column; }
}`;

export interface EditorFile {
  path: string;
  name: string;
  lang: Lang;
  code: string;
}

export const editorFiles: EditorFile[] = [
  {
    path: 'index.html', name: 'index.html', lang: 'html',
    code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nova — Landing Page</title>
    <link rel="stylesheet" href="/src/styles.css" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`,
  },
  { path: 'src/styles.css', name: 'styles.css', lang: 'css', code: NAVBAR_CSS },
  {
    path: 'src/App.tsx', name: 'App.tsx', lang: 'tsx',
    code: `import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
}`,
  },
  {
    path: 'src/components/Hero.tsx', name: 'Hero.tsx', lang: 'tsx',
    code: `export default function Hero() {
  return (
    <section className="hero">
      <h1>Build faster with AI</h1>
      <p>Turn ideas into interactive websites.</p>
      <a href="#start" className="cta">Start building</a>
    </section>
  );
}`,
  },
  { path: 'src/components/Navbar.tsx', name: 'Navbar.tsx', lang: 'tsx', code: NAVBAR_FINAL },
  {
    path: 'src/cart.js', name: 'cart.js', lang: 'js',
    code: `const button = document.querySelector("#add-to-cart");
const badge = document.querySelector("#cart-count");
const count = 0;

button.addEventListener("click", () => {
  count = count + 1;
  badge.textContent = count;
});`,
  },
];

export const CART_FIXED = `const button = document.querySelector("#add-to-cart");
const badge = document.querySelector("#cart-count");
let count = 0;

button.addEventListener("click", () => {
  count = count + 1;
  badge.textContent = count;
});`;

export const CART_ERROR = 'TypeError: Assignment to constant variable.  (cart.js:6)';
