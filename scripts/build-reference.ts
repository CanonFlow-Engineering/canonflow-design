import { copyFileSync, cpSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CssVarsEmitterHandler, lint, serializeCssVars } from '@google/design.md/linter';
import { buildSync } from 'esbuild';
import { escapeHtmlText } from '../src/html-text.js';

const designSource = readFileSync('DESIGN.md', 'utf8');
const { designSystem, summary } = lint(designSource);
if (summary.errors > 0) throw new Error('Resolve the DESIGN.md lint errors before building the reference.');

const cssTokens = new CssVarsEmitterHandler().execute(designSystem);
if (!cssTokens.success) throw new Error(cssTokens.error.message);

const declarations = [...cssTokens.data.declarations];
for (const [role, typography] of designSystem.typography) {
  const { fontFamily, fontSize, fontWeight, lineHeight } = typography;
  if (fontFamily === undefined || fontSize === undefined || fontWeight === undefined || lineHeight === undefined) {
    throw new Error(`The ${role} type role needs a font family, size, weight, and line height.`);
  }
  const name = `type-${role}`;
  declarations.push(
    { name: `${name}-family`, value: JSON.stringify(fontFamily) },
    { name: `${name}-size`, value: `${fontSize.value}${fontSize.unit}` },
    { name: `${name}-weight`, value: String(fontWeight) },
    { name: `${name}-line-height`, value: `${lineHeight.value}${lineHeight.unit}` },
  );
}

const preview = join('.build', 'reference');
const staging = mkdtempSync(join('.build', 'reference-'));
try {
  cpSync('reference', staging, { recursive: true });
  const tokens = serializeCssVars(declarations);
  writeFileSync(join(staging, 'tokens.css'), tokens);
  buildSamples(staging, tokens, designSource);
  copyFileSync(join('.build', 'src', 'browser-theme.js'), join(staging, 'browser-theme.js'));
  copyFileSync(join('.build', 'src', 'theme.js'), join(staging, 'theme.js'));
  rmSync(preview, { recursive: true, force: true });
  renameSync(staging, preview);
} finally {
  rmSync(staging, { recursive: true, force: true });
}

function buildSamples(staging: string, tokens: string, designSource: string): void {
  const samples = join(staging, 'samples');
  cpSync(join(staging, 'fonts'), join(samples, 'fonts'), { recursive: true });
  writeFileSync(join(samples, 'tokens.css'), tokens);

  const index = join(samples, 'index.html');
  const markup = readFileSync(index, 'utf8').replace('<!-- design-md-source -->', () => escapeHtmlText(designSource));
  const links = '  <link rel="stylesheet" href="tokens.css">\n  <link rel="stylesheet" href="samples.css">';
  const script = '  <script type="module" src="gallery-a2ui.js"></script>';
  if (!markup.includes(links) || !markup.includes(script)) throw new Error('The sample page needs its stylesheet and renderer links.');

  const [renderer] = buildSync({
    entryPoints: [join('.build', 'src', 'gallery-a2ui.js')],
    bundle: true,
    platform: 'browser',
    format: 'esm',
    target: 'es2022',
    minifySyntax: true,
    minifyWhitespace: true,
    // Preserve SDK symbols so the inline bundle can be inspected directly.
    minifyIdentifiers: false,
    legalComments: 'eof',
    write: false,
  }).outputFiles;
  if (renderer === undefined) throw new Error('The A2UI renderer bundle is missing.');
  writeFileSync(join(samples, 'gallery-a2ui.js'), renderer.text);
  writeFileSync(index, markup);

  const styles = readFileSync(join(samples, 'samples.css'), 'utf8').replace(
    /url\("(fonts\/[a-z-]+\.woff2)"\)/g,
    (_url, font: string) => `url("data:font/woff2;base64,${readFileSync(join(samples, font)).toString('base64')}")`,
  );
  const interLicense = readFileSync(join(samples, 'fonts', 'OFL-Inter.txt'), 'utf8');
  const plexLicense = readFileSync(join(samples, 'fonts', 'OFL-IBM-Plex-Mono.txt'), 'utf8');
  const embedded = `  <style>\n${tokens}\n${styles}</style>\n  <!--\n${interLicense}\n${plexLicense}\n  -->`;
  const inlineRenderer = renderer.text.replace(/<\/script/giu, '<\\/script');
  const standalone = markup
    .replace('</title>', ' · Offline</title>')
    .replace(links, () => embedded)
    .replace(script, () => `  <script type="module">\n${inlineRenderer}\n  </script>`);
  writeFileSync(join(staging, 'canonflow-form-factors.html'), standalone);
}
