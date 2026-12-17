export interface Challenge {
  id: string;
  title: string;
  problem: string;
  hints: string[];
  solution: string[];
  solutionTitle: string;
}

export const challenges: Challenge[] = [
  {
    id: 'portfolio', title: 'Build a portfolio website',
    problem: 'A beginner designer needs a one-page portfolio to share with clients. What sections should it have, and what would you ask AI?',
    hints: ['Think about what a client wants to know in 10 seconds.', 'Who are you? What have you done? How can I contact you?', 'Proof matters: projects and testimonials build trust.'],
    solutionTitle: 'Suggested structure',
    solution: ['Navbar with name + “Hire me” button', 'Hero: one-line value statement + CTA', 'Selected work: 3 project cards', 'Skills / services', 'Testimonials', 'Contact call-to-action + footer'],
  },
  {
    id: 'bad-design', title: 'Improve a bad website design',
    problem: 'This landing page “works”, but nobody trusts it. Find at least four design problems.',
    hints: ['Look at the contrast between text and background.', 'How many different fonts and colors are used?', 'Is there one clear action for the visitor?'],
    solutionTitle: 'Fixes applied',
    solution: ['Readable contrast (dark text on light, or the reverse)', 'One font family, a clear size hierarchy', 'Limited palette: one accent color', 'One primary call-to-action', 'Consistent spacing and alignment'],
  },
  {
    id: 'responsive', title: 'Make a desktop website responsive',
    problem: 'This three-column layout breaks on a phone: text overflows and cards are tiny. How do you fix it?',
    hints: ['What happens to three columns on a 390px-wide screen?', 'Flexible grids can change the number of columns.', 'Media queries let CSS react to screen width.'],
    solutionTitle: 'Responsive fix',
    solution: ['Use a fluid grid instead of fixed pixel widths', 'Stack columns into one on small screens', 'Replace long nav links with a menu button', 'Scale headings down on mobile'],
  },
  {
    id: 'prompt', title: 'Write a better AI prompt',
    problem: 'Improve this prompt: “make a website for my shop”.',
    hints: ['What kind of shop? Who are the customers?', 'Which sections do you need?', 'Describe the style and say it must be responsive.'],
    solutionTitle: 'Improved prompt',
    solution: ['Create a responsive landing page for a handmade jewelry shop in Dhaka targeting young professionals.', 'Include: navbar, hero with “Shop now” button, featured products (6 cards with price), customer reviews, FAQ and footer with WhatsApp contact.', 'Style: elegant, light theme, gold accent, clean typography. Mobile-first. Use React + Tailwind CSS.'],
  },
  {
    id: 'bug', title: 'Find and fix a UI bug',
    problem: 'The “Subscribe” button is pushed outside its card on small screens. What is wrong?',
    hints: ['Look at the width of the input field.', 'Fixed pixel widths do not shrink.', 'Flexbox children can be allowed to shrink or wrap.'],
    solutionTitle: 'The fix',
    solution: ['The input has width: 420px, wider than the card on mobile', 'Change it to width: 100% (or flex: 1; min-width: 0)', 'Allow the row to wrap with flex-wrap: wrap', 'Re-test on mobile after the fix'],
  },
];
