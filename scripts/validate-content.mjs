import fs from 'fs/promises';
import path from 'path';

const sectionsDir = path.resolve('src/content/sections');
const tocFile = path.resolve('src/content/toc.ts');
const statementPattern = /<(Definition|Theorem|Lemma|Proposition|Corollary|Example|Remark|Axiom|Problem)(?:\.Substatement\.Item)?(?!\.)\b([^>]*)>/g;
const previewLinkPattern = /<PreviewLink\b([^>]*)>/g;
const forbiddenPreviewAttributes = /\b(?:href|label|reference|number)\s*=/;

function findAttributes(rawAttributes) {
  return [...rawAttributes.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map((match) => match[1]);
}

async function validate() {
  const ids = new Map();
  const errors = [];
  const files = await fs.readdir(sectionsDir);
  const sources = [];
  const sectionFiles = new Set(files.filter((filename) => filename.endsWith('.mdx')).map((filename) => filename.slice(0, -4)));
  const tocSource = await fs.readFile(tocFile, 'utf8');
  const tocSlugs = [...tocSource.matchAll(/\bslug:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);

  for (const slug of tocSlugs) {
    if (!sectionFiles.has(slug)) {
      errors.push(`src/content/toc.ts: section slug "${slug}" has no matching MDX file`);
    }
  }

  for (const filename of files) {
    if (!filename.endsWith('.mdx')) continue;

    const filepath = path.join(sectionsDir, filename);
    const source = await fs.readFile(filepath, 'utf8');
    sources.push({ filename, source });

    for (const match of source.matchAll(statementPattern)) {
      const attributes = match[2];
      const line = source.slice(0, match.index).split(/\r?\n/).length;
      const statementIds = findAttributes(attributes);

      if (statementIds.length !== 1) {
        errors.push(`${filename}:${line}: statements must have exactly one id attribute`);
        continue;
      }

      const [id] = statementIds;
      const previous = ids.get(id);
      if (previous) {
        errors.push(`${filename}:${line}: duplicate id "${id}" (already used at ${previous})`);
      } else {
        ids.set(id, `${filename}:${line}`);
      }
    }

  }

  for (const { filename, source } of sources) {
    for (const match of source.matchAll(previewLinkPattern)) {
      const attributes = match[1];
      const line = source.slice(0, match.index).split(/\r?\n/).length;
      const targetIds = findAttributes(attributes);

      if (forbiddenPreviewAttributes.test(attributes)) {
        errors.push(`${filename}:${line}: PreviewLink must use id instead of href, label, or reference`);
        continue;
      }

      if (targetIds.length !== 1) {
        errors.push(`${filename}:${line}: PreviewLink must have exactly one id attribute`);
        continue;
      }

      const [targetId] = targetIds;
      if (!ids.has(targetId)) {
        errors.push(`${filename}:${line}: PreviewLink target "${targetId}" does not exist`);
      }
    }
  }

  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
    return;
  }

  console.log(`Validated ${ids.size} content IDs.`);
}

validate().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
