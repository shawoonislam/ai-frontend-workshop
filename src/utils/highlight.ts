export type Lang = 'tsx' | 'js' | 'html' | 'css' | 'bash' | 'json' | 'text';

type Rule = [RegExp, string];

const JS_KW = /\b(?:import|from|export|default|const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|throw|class|extends|true|false|null|undefined|type|interface|useState|useEffect)\b/y;

const rules: Record<Lang, Rule[]> = {
  tsx: [
    [/\/\/[^\n]*/y, 'tok-com'],
    [/\{\/\*[\s\S]*?\*\/\}/y, 'tok-com'],
    [/(["'`])(?:\\.|(?!\1)[^\\\n])*\1/y, 'tok-str'],
    [/<\/?[A-Za-z][\w.]*/y, 'tok-tag'],
    [/\/?>/y, 'tok-tag'],
    [JS_KW, 'tok-kw'],
    [/\b\d+(?:\.\d+)?\b/y, 'tok-num'],
    [/\b[a-zA-Z_]\w*(?==)/y, 'tok-attr'],
    [/\b[a-zA-Z_]\w*(?=\()/y, 'tok-fn'],
    [/[{}()[\];,.=+\-*/!?:&|<>]/y, 'tok-punc'],
  ],
  js: [
    [/\/\/[^\n]*/y, 'tok-com'],
    [/(["'`])(?:\\.|(?!\1)[^\\\n])*\1/y, 'tok-str'],
    [JS_KW, 'tok-kw'],
    [/\b\d+(?:\.\d+)?\b/y, 'tok-num'],
    [/\b[a-zA-Z_]\w*(?=\()/y, 'tok-fn'],
    [/\.[a-zA-Z_]\w*/y, 'tok-prop'],
    [/[{}()[\];,.=+\-*/!?:&|<>]/y, 'tok-punc'],
  ],
  html: [
    [/<!--[\s\S]*?-->/y, 'tok-com'],
    [/<\/?[a-zA-Z][\w-]*/y, 'tok-tag'],
    [/\/?>/y, 'tok-tag'],
    [/\b[a-zA-Z-]+(?==)/y, 'tok-attr'],
    [/(["'])(?:\\.|(?!\1)[^\\\n])*\1/y, 'tok-str'],
  ],
  css: [
    [/\/\*[\s\S]*?\*\//y, 'tok-com'],
    [/@[a-z-]+/y, 'tok-kw'],
    [/[.#]?[a-zA-Z][\w-]*(?=\s*[{,])/y, 'tok-tag'],
    [/[a-z-]+(?=\s*:)/y, 'tok-prop'],
    [/#[0-9a-fA-F]{3,8}\b/y, 'tok-num'],
    [/\b\d+(?:\.\d+)?(?:px|rem|em|%|fr|vh|vw|s|ms)?\b/y, 'tok-num'],
    [/(["'])(?:\\.|(?!\1)[^\\\n])*\1/y, 'tok-str'],
    [/[{}();:,]/y, 'tok-punc'],
  ],
  bash: [
    [/#[^\n]*/y, 'tok-com'],
    [/^\$|(?<=\n)\$/y, 'tok-fn'],
    [/\b(?:git|npm|npx|cd|vercel|netlify)\b/y, 'tok-kw'],
    [/(["'])(?:\\.|(?!\1)[^\\\n])*\1/y, 'tok-str'],
    [/--?[a-zA-Z-]+/y, 'tok-attr'],
  ],
  json: [
    [/"(?:\\.|[^"\\])*"(?=\s*:)/y, 'tok-prop'],
    [/"(?:\\.|[^"\\])*"/y, 'tok-str'],
    [/\b(?:true|false|null)\b/y, 'tok-kw'],
    [/-?\b\d+(?:\.\d+)?\b/y, 'tok-num'],
    [/[{}[\],:]/y, 'tok-punc'],
  ],
  text: [],
};

export interface Token { text: string; cls?: string }

export function tokenize(code: string, lang: Lang): Token[] {
  const rs = rules[lang];
  const out: Token[] = [];
  let i = 0;
  let plain = '';
  while (i < code.length) {
    let matched = false;
    for (const [re, cls] of rs) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m.index === i && m[0].length > 0) {
        if (plain) { out.push({ text: plain }); plain = ''; }
        out.push({ text: m[0], cls });
        i += m[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      // consume a whole identifier at once so keywords are not matched mid-word
      const word = /[A-Za-z_$][\w$]*/y;
      word.lastIndex = i;
      const w = word.exec(code);
      if (w && w.index === i) { plain += w[0]; i += w[0].length; }
      else { plain += code[i]; i++; }
    }
  }
  if (plain) out.push({ text: plain });
  return out;
}

/** Split tokens into lines, keeping token classes. */
export function tokenLines(code: string, lang: Lang): Token[][] {
  const lines: Token[][] = [[]];
  for (const t of tokenize(code, lang)) {
    const parts = t.text.split('\n');
    parts.forEach((p, idx) => {
      if (idx > 0) lines.push([]);
      if (p) lines[lines.length - 1].push({ text: p, cls: t.cls });
    });
  }
  return lines;
}
