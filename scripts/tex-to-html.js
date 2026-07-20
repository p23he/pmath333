import fs from 'fs';
import path from 'path';
import katex from 'katex';

const root = path.resolve('c:\\Users\\Peter\\repos\\PMATH333');
const inputFile = path.join(root, 'pmath333.tex');
const outputFile = path.join(root, 'src', 'notes.html');

let content = fs.readFileSync(inputFile, 'utf8');

// Extract custom macro definitions before processing
// This regex handles definitions with up to one level of nested braces
const macroMatches = content.matchAll(/\\newcommand\s*\{\s*\\([a-zA-Z]+)\s*\}\s*\{\s*((?:[^{}]|\{[^{}]*\})*)\s*\}/g);
const macros = {};
for (const match of macroMatches) {
  macros[match[1]] = match[2].trim();
}

const beginDoc = content.indexOf('\\begin{document}');
if (beginDoc !== -1) {
  content = content.slice(beginDoc + '\\begin{document}'.length);
}

content = content.replace(/\\maketitle/g, '<h1>PMATH 333 Course Notes</h1>');
content = content.replace(/\\tableofcontents/g, '');
content = content.replace(/\\newpage/g, '');
content = content.replace(/\\begin\{document\}/g, '');
content = content.replace(/\\end\{document\}/g, '');

const envMappings = {
  definition: { label: 'Definition', class: 'definition' },
  theorem: { label: 'Theorem', class: 'definition' },
  corollary: { label: 'Corollary', class: 'definition' },
  lemma: { label: 'Lemma', class: 'definition' },
  remark: { label: 'Remark', class: 'remark' },
  prop: { label: 'Proposition', class: 'definition' },
  ex: { label: 'Example', class: 'example' },
};

content = content.replace(/\\lecturesection\{([^}]*)\}/g, '<h2 data-numbered="true">$1</h2>');
content = content.replace(/\\section\{([^}]*)\}/g, '<h2 data-numbered="true">$1</h2>');
content = content.replace(/\\section\*\{([^}]*)\}/g, '<h2 class="unnumbered">$1</h2>');

content = content.replace(/\\begin\{(definition|theorem|corollary|lemma|remark|prop|ex)\}(?:\[([^\]]*)\])?/g, (_, envName, envTitle = '') => {
  const envInfo = envMappings[envName];
  const safeTitle = envTitle.replace(/"/g, '&quot;');
  return `<div class="${envInfo.class} numbered" data-env-type="${envName}" data-env-title="${safeTitle}"><strong></strong>`;
});

const replacements = [
  [/\\subsection\*\{([^}]*)\}/g, '<h3>$1</h3>'],
  [/\\subsection\{([^}]*)\}/g, '<h3>$1</h3>'],
  [/\\begin\{notation\*\}/g, '<div class="notation"><strong>Notation.</strong>'],
  [/\\begin\{definition\*\}/g, '<div class="definition"><strong>Definition.</strong>'],
  [/\\begin\{terminology\*\}/g, '<div class="definition"><strong>Terminology.</strong>'],
  [/\\begin\{remark\*\}/g, '<div class="remark"><strong>Remark.</strong>'],
  [/\\begin\{problem\*\}/g, '<div class="definition"><strong>Problem.</strong>'],
  [/\\begin\{assignment\*\}/g, '<div class="definition"><strong>Assignment.</strong>'],
  [/\\begin\{proof\}/g, '<div class="proof"><strong>Proof.</strong>'],
  [/\\end\{notation\*\}|\\end\{definition\*\}|\\end\{terminology\*\}|\\end\{problem\*\}|\\end\{assignment\*\}|\\end\{definition\}|\\end\{prop\}|\\end\{theorem\}|\\end\{corollary\}|\\end\{lemma\}|\\end\{remark\*\}|\\end\{remark\}|\\end\{ex\}|\\end\{proof\}/g, '</div>'],
  [/\\begin\{itemize\}/g, '<ul>'],
  [/\\end\{itemize\}/g, '</ul>'],
  [/\\begin\{enumerate\}/g, '<ol>'],
  [/\\end\{enumerate\}/g, '</ol>'],
  [/\\item\s*\[([^\]]*)\]/g, '<li>$1 '],
  [/\\item/g, '<li>'],
  [/\\part\s*\{([^}]*)\}/g, '<li><strong>$1</strong> '],
  [/\\hrule/g, '<hr/>'],
  [/\\includegraphics\[[^\]]*\]\{([^}]*)\}/g, '<img src="$1" alt="$1" />'],
  [/\\includegraphics\{([^}]*)\}/g, '<img src="$1" alt="$1" />'],
  [/\\label\{([^}]*)\}/g, '<span id="$1"></span>'],
  [/\\ref\{[^}]*\}/g, ''],
  [/\\hyperref\[[^\]]*\]\{([^}]*)\}/g, '$1'],
  [/\\textbf\{([^}]*)\}/g, '<strong>$1</strong>'],
  [/\\emph\{([^}]*)\}/g, '<em>$1</em>'],
  [/\\underline\{([^}]*)\}/g, '<u>$1</u>'],
  [/\\ldots/g, '…'],
  [/\\\[/g, '\\['],
  [/\\\]/g, '\\]'],
  [/\\\(/g, '$'],
  [/\\\)/g, '$'],
  [/\\begin\{align\*\}/g, '\\[\\begin{aligned}'],
  [/\\end\{align\*\}/g, '\\end{aligned}\\]'],
  [/\\begin\{align\}/g, '\\[\\begin{aligned}'],
  [/\\end\{align\}/g, '\\end{aligned}\\]'],
  [/\\begin\{equation\*\}/g, '\\['],
  [/\\end\{equation\*\}/g, '\\]'],
  [/\\begin\{equation\}/g, '\\['],
  [/\\end\{equation\}/g, '\\]'],
  [/\\begin\{cases\}/g, '\\['],
  [/\\end\{cases\}/g, '\\]'],
  [/\\\$/g, '$'],
  [/\\%/g, '%'],
  [/\&/g, ''],
  [/#/g, '#'],
  [/\\{/g, '{'],
  [/\\}/g, '}'],
];

for (const [regex, replacement] of replacements) {
  content = content.replace(regex, replacement);
}

// Protect math blocks from & removal by replacing & with a placeholder
const mathBlockPlaceholders = {};
let mathBlockCounter = 0;

const protectMathBlocks = (text) => {
  // Match display math: \[...\] and $$...$$
  text = text.replace(/\\\[([\s\S]+?)\\\]/g, (match) => {
    const placeholder = `__MATH_BLOCK_${mathBlockCounter}__`;
    mathBlockPlaceholders[placeholder] = match;
    mathBlockCounter++;
    return placeholder;
  });
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (match) => {
    const placeholder = `__MATH_BLOCK_${mathBlockCounter}__`;
    mathBlockPlaceholders[placeholder] = match;
    mathBlockCounter++;
    return placeholder;
  });
  // Match inline math: $...$
  text = text.replace(/(^|[^\\])\$([^\$\n][\s\S]*?)\$/g, (match, prefix, tex) => {
    const placeholder = `__MATH_BLOCK_${mathBlockCounter}__`;
    mathBlockPlaceholders[placeholder] = match;
    mathBlockCounter++;
    return placeholder;
  });
  return text;
};

content = protectMathBlocks(content);

// Now remove & from non-math content
content = content.replace(/\&/g, '');

// Restore math blocks
content = Object.entries(mathBlockPlaceholders).reduce((text, [placeholder, original]) => {
  return text.replace(placeholder, original);
}, content);

const renderMathBlocks = (text) => {
  const render = (tex, displayMode) => {
    // Expand custom macros
    let expandedTex = tex;
    for (const [macro, definition] of Object.entries(macros)) {
      expandedTex = expandedTex.replace(new RegExp(`\\\\${macro.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g'), definition);
    }
    try {
      return katex.renderToString(expandedTex.trim(), { throwOnError: false, displayMode });
    } catch {
      return `<span class="katex-error">${tex}</span>`;
    }
  };

  text = text.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => render(tex, true));
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => render(tex, true));
  text = text.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => render(tex, false));
  text = text.replace(/(^|[^\\])\$([^\$\n][\s\S]*?)\$/g, (_, prefix, tex) => `${prefix}${render(tex, false)}`);
  return text;
};

content = renderMathBlocks(content);

// Remove leftover LaTeX commands that are not part of math.
content = content.replace(/\\(begin|end|item|section|subsection|label|ref|cite|quad|qquad|hfill|left|right|tag|nonumber)\b/g, '');

// Turn paragraph breaks with blank lines into <p> tags.
const blocks = content.split(/\n{2,}/g).map((block) => block.trim()).filter(Boolean);
const htmlBlocks = blocks.map((block) => {
  if (block.startsWith('<h1') || block.startsWith('<h2') || block.startsWith('<h3') || block.startsWith('<div') || block.startsWith('<ul') || block.startsWith('<ol') || block.startsWith('<hr') || block.startsWith('<img')) {
    return block;
  }
  return `<p>${block}</p>`;
});

let result = htmlBlocks.join('\n\n');

const labelMap = {
  definition: 'Definition',
  theorem: 'Theorem',
  corollary: 'Corollary',
  lemma: 'Lemma',
  remark: 'Remark',
  prop: 'Proposition',
  ex: 'Example',
};

let currentSection = 0;
let currentStatement = 0;

// First pass: number sections and mark where resets should happen
const lines = result.split('\n');
const processedLines = [];
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (/<h2([^>]*)>([\s\S]*?)<\/h2>/.test(line)) {
    const match = line.match(/<h2([^>]*)>([\s\S]*?)<\/h2>/);
    const attrs = match[1];
    const title = match[2];
    if (!attrs.includes('class="unnumbered"') && attrs.includes('data-numbered="true"')) {
      currentSection += 1;
      currentStatement = 0;
      processedLines.push(line.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/, `<h2${attrs}>${currentSection}. ${title}</h2>`));
    } else {
      processedLines.push(line);
    }
  } else if (/<div class="([^"]*?) numbered"/.test(line)) {
    currentStatement += 1;
    const envMatch = line.match(/<div class="([^"]*?) numbered" data-env-type="([^"]+)"([^>]*)><strong><\/strong>/);
    if (envMatch) {
      const classes = envMatch[1];
      const envType = envMatch[2];
      const otherAttrs = envMatch[3];
      const label = labelMap[envType] || envType;
      const titleMatch = otherAttrs.match(/data-env-title="([^"]*)"/);
      const titleText = titleMatch && titleMatch[1] ? ` (${titleMatch[1]})` : '';
      processedLines.push(line.replace(/<strong><\/strong>/, `<strong>${label} ${currentSection}.${currentStatement}${titleText}</strong>`));
    } else {
      processedLines.push(line);
    }
  } else {
    processedLines.push(line);
  }
}
result = processedLines.join('\n');

fs.writeFileSync(outputFile, result, 'utf8');
console.log(`Generated notes HTML in ${outputFile}`);
