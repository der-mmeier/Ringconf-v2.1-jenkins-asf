import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const srcRoot = path.join(root, 'src');
const docsRoot = path.join(root, 'docs', 'frontend-modernization');
const jsonPath = path.join(docsRoot, 'baseline-audit.json');
const markdownPath = path.join(docsRoot, 'baseline-audit.md');
const sourceExtensions = new Set(['.scss', '.css', '.html']);
const bootstrapBreakpointsPx = new Set([576, 768, 992, 1200, 1400]);
const bootstrapBreakpointsRem = new Set([36, 48, 62, 75, 87.5]);
const voidHtmlTags = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link',
  'meta', 'param', 'source', 'track', 'wbr',
]);

function toRepoPath(file) {
  return path.relative(root, file).replaceAll(path.sep, '/');
}

async function pathExists(file) {
  try {
    await fs.access(file);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir, predicate = () => true) {
  const result = [];
  if (!(await pathExists(dir))) return result;
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', 'dist', '.angular', 'coverage', 'out-tsc'].includes(entry.name)) {
        result.push(...await walk(full, predicate));
      }
    } else if (predicate(full)) {
      result.push(full);
    }
  }
  return result;
}

function countMatches(text, regex) {
  return [...text.matchAll(regex)].length;
}

function sum(items, key) {
  return items.reduce((total, item) => total + (item[key] ?? 0), 0);
}

function max(items, key) {
  return items.reduce((current, item) => Math.max(current, item[key] ?? 0), 0);
}

function classifyFile(repoPath, extension) {
  if (repoPath === 'src/index2.html') return 'entry-html';
  if (['src/styles.scss', 'src/default.scss', 'src/flex.scss'].includes(repoPath)) return 'global-style';
  if (extension === '.html') return 'template';
  if (repoPath.endsWith('.component.scss')) return 'component-style';
  return extension === '.scss' || extension === '.css' ? 'other-style' : 'other';
}

function classStats(html) {
  const attributes = [...html.matchAll(/\bclass\s*=\s*["']([^"']*)["']/g)].map(match => match[1]);
  const counts = attributes.map(value => value.trim().split(/\s+/).filter(Boolean).length);
  const classTokens = attributes.flatMap(value => value.trim().split(/\s+/).filter(Boolean));
  const boundClasses = countMatches(html, /\[(?:class|ngClass|class\.[^\]]+)\]/g);
  return {
    classAttributes: counts.length,
    totalStaticClasses: counts.reduce((a, b) => a + b, 0),
    maxClassesOnElement: counts.length ? Math.max(...counts) : 0,
    elementsOverSixClasses: counts.filter(value => value > 6).length,
    boundClassAttributes: boundClasses,
    deviceNamedClasses: classTokens.filter(token => /(mobile|tablet|desktop|phone)/i.test(token)).length,
  };
}

function htmlDepthStats(html) {
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '');
  const tagRegex = /<\/?([a-zA-Z][\w:-]*)(?:\s[^<>]*)?>/g;
  let depth = 0;
  let maxDepth = 0;
  let elements = 0;
  let wrappers = 0;
  for (const match of cleaned.matchAll(tagRegex)) {
    const raw = match[0];
    const tag = match[1].toLowerCase();
    if (raw.startsWith('</')) {
      depth = Math.max(0, depth - 1);
      continue;
    }
    elements += 1;
    if (['div', 'span', 'section', 'aside'].includes(tag)) wrappers += 1;
    depth += 1;
    maxDepth = Math.max(maxDepth, depth);
    if (raw.endsWith('/>') || voidHtmlTags.has(tag)) {
      depth = Math.max(0, depth - 1);
    }
  }
  return { elements, wrapperCandidates: wrappers, maxDepth };
}

function extractWidthQueries(text) {
  const queries = [];
  const regex = /@(?:media|container)[^{]*(?:min|max)-width\s*:\s*([0-9.]+)(px|rem|em)/gi;
  for (const match of text.matchAll(regex)) {
    const value = Number(match[1]);
    const unit = match[2].toLowerCase();
    const normalizedPx = unit === 'px' ? value : value * 16;
    const isBootstrap = unit === 'px'
      ? bootstrapBreakpointsPx.has(value)
      : bootstrapBreakpointsRem.has(value);
    queries.push({
      value,
      unit,
      normalizedPx,
      isBootstrap,
      raw: match[0].trim().replace(/\s+/g, ' '),
    });
  }
  return queries;
}

function maxSassBlockDepth(text) {
  let depth = 0;
  let maxDepth = 0;
  for (const char of text.replace(/\/\*[\s\S]*?\*\//g, '')) {
    if (char === '{') {
      depth += 1;
      maxDepth = Math.max(maxDepth, depth);
    } else if (char === '}') {
      depth = Math.max(0, depth - 1);
    }
  }
  return maxDepth;
}

function maxSelectorSpecificity(text) {
  const selectorBlocks = [...text.matchAll(/([^{}]+)\{/g)].map(match => match[1].trim());
  let result = { id: 0, classLike: 0, element: 0, selector: '' };
  for (const selector of selectorBlocks) {
    if (!selector || selector.startsWith('@')) continue;
    for (const part of selector.split(',')) {
      const id = countMatches(part, /#[A-Za-z_][\w-]*/g);
      const classLike = countMatches(part, /(\.[A-Za-z_][\w-]*|\[[^\]]+\]|:{1,2}[A-Za-z-]+)/g);
      const element = countMatches(
        part.replace(/#[A-Za-z_][\w-]*/g, '').replace(/\.[A-Za-z_][\w-]*/g, ''),
        /(^|[\s>+~])([a-zA-Z][\w-]*)/g,
      );
      if (
        id > result.id
        || (id === result.id && classLike > result.classLike)
        || (id === result.id && classLike === result.classLike && element > result.element)
      ) {
        result = { id, classLike, element, selector: part.trim().replace(/\s+/g, ' ') };
      }
    }
  }
  return result;
}

function sourceMetrics(file, text) {
  const extension = path.extname(file);
  const repoPath = toRepoPath(file);
  const widthQueries = extractWidthQueries(text);
  const metric = {
    file: repoPath,
    kind: classifyFile(repoPath, extension),
    extension,
    bytes: Buffer.byteLength(text),
    lines: text.split(/\r?\n/).length,
    important: countMatches(text, /!important\b/g),
    ngDeep: countMatches(text, /::ng-deep\b/g),
    idSelectors: extension === '.scss' || extension === '.css'
      ? countMatches(text, /(^|[,{]\s*)#[A-Za-z_][\w-]*/gm)
      : 0,
    mediaQueries: countMatches(text, /@media\b/g),
    containerQueries: countMatches(text, /@container\b/g),
    widthQueries,
    customWidthQueries: widthQueries.filter(query => !query.isBootstrap).length,
    legacyFlexMixins: countMatches(text, /@include\s+(?:flexbox|inline-flex|flex-direction|flex-wrap|justify-content|align-items|align-content|align-self|flex-grow|flex-shrink|flex-basis|flex-order|flex)\b/g),
    inlineStyles: extension === '.html' ? countMatches(text, /\bstyle\s*=/g) : 0,
    boundStyles: extension === '.html' ? countMatches(text, /\[(?:style|ngStyle|style\.[^\]]+)\]/g) : 0,
    maxSassBlockDepth: extension === '.scss' || extension === '.css' ? maxSassBlockDepth(text) : 0,
    maxSelectorSpecificity: extension === '.scss' || extension === '.css'
      ? maxSelectorSpecificity(text)
      : { id: 0, classLike: 0, element: 0, selector: '' },
  };

  if (extension === '.html') {
    Object.assign(metric, classStats(text), htmlDepthStats(text));
  }

  return metric;
}

async function directorySize(dir) {
  const files = await walk(dir);
  let bytes = 0;
  const byExtension = {};
  const largestFiles = [];
  for (const file of files) {
    const stat = await fs.stat(file);
    bytes += stat.size;
    const extension = path.extname(file) || '[none]';
    byExtension[extension] = (byExtension[extension] ?? 0) + stat.size;
    largestFiles.push({ file: toRepoPath(file), bytes: stat.size });
  }
  largestFiles.sort((a, b) => b.bytes - a.bytes);
  return {
    path: toRepoPath(dir),
    exists: true,
    files: files.length,
    bytes,
    byExtension,
    largestFiles: largestFiles.slice(0, 20),
  };
}

async function collectBuildArtifacts() {
  const targets = [
    { name: 'development/production dist root', path: path.join(root, 'dist', 'ringconf-v2.1') },
    { name: 'woocommerce dist root', path: path.join(root, '_shop', 'woocommerce', 'OneRingconf', 'dist') },
    { name: 'woocommerce deploy package', path: path.join(root, '.deploy', 'woocommerce') },
  ];
  const artifacts = [];
  for (const target of targets) {
    if (await pathExists(target.path)) {
      artifacts.push({ name: target.name, ...await directorySize(target.path) });
    } else {
      artifacts.push({ name: target.name, path: toRepoPath(target.path), exists: false });
    }
  }
  return artifacts;
}

async function collectProjectSummary() {
  const packageJson = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
  const angularJson = JSON.parse(await fs.readFile(path.join(root, 'angular.json'), 'utf8'));
  const project = angularJson.projects?.['Ringconf-v2.1'];
  const buildOptions = project?.architect?.build?.options ?? {};
  const configurations = project?.architect?.build?.configurations ?? {};
  return {
    packageName: packageJson.name,
    version: packageJson.version,
    scripts: Object.keys(packageJson.scripts ?? {}).sort(),
    dependencies: packageJson.dependencies ?? {},
    devDependencies: packageJson.devDependencies ?? {},
    angularIndex: buildOptions.index,
    angularStyles: buildOptions.styles ?? [],
    angularScripts: buildOptions.scripts ?? [],
    angularConfigurations: Object.keys(configurations).sort(),
    wooCommerceOutputPath: configurations.woocommerce?.outputPath?.base ?? null,
  };
}

function buildReachabilityNotes(sourceFiles) {
  const configTemplate = sourceFiles.find(file => file.file === 'src/app/config/config.component.html');
  const appTemplate = sourceFiles.find(file => file.file === 'src/app/app.component.html');
  const reachableHashes = [];
  const codeOnlyHashes = [];
  if (configTemplate?.text) {
    const hashRegex = /navigation\.currentHash\s*==\s*['"]([^'"]+)['"]/g;
    for (const match of configTemplate.text.matchAll(hashRegex)) {
      const hash = match[1];
      if (['admin', 'diamond'].includes(hash)) codeOnlyHashes.push(hash);
      else reachableHashes.push(hash);
    }
  }
  return {
    primaryReachableAreas: [...new Set(reachableHashes)],
    codeOnlyOrDevelopmentAreas: [...new Set(codeOnlyHashes)],
    appShellSignals: {
      hasWebglRegion: Boolean(appTemplate?.text?.includes('<x-webgl')),
      hasConfiguratorPanel: Boolean(appTemplate?.text?.includes('<x-config')),
      hasToolsRegion: Boolean(appTemplate?.text?.includes('<x-tools')),
      hasDevelopmentDiagnostics: Boolean(appTemplate?.text?.includes('layout-diagnostics')),
    },
    trVrMrSeparation: [
      'The reachable configurator template exposes the main customer flow via navigation hashes profil, masse, material, fugen, steinbesatz, gravur and more.',
      'The visible configuration panels are bound to RingData.list[0] and RingData.list[1] tabs, labelled with the existing female/male ring names.',
      'Development/admin and diamond panels are present in code paths but are gated by state/navigation and are not counted as ordinary customer areas in this audit.',
      'Optional preset slot structures exist in TypeScript and AppData handling; this audit records them as code/data structures only. Visual and functional TR/VR/MR parity is deferred to Step 02.',
    ],
  };
}

function topBy(files, key, limit = 15) {
  return [...files]
    .filter(file => (file[key] ?? 0) > 0)
    .sort((a, b) => (b[key] ?? 0) - (a[key] ?? 0))
    .slice(0, limit)
    .map(file => ({ file: file.file, [key]: file[key] }));
}

function markdownTable(rows, columns) {
  if (rows.length === 0) return '_Keine Einträge._';
  const header = `| ${columns.map(column => column.label).join(' | ')} |`;
  const separator = `| ${columns.map(column => column.align === 'right' ? '---:' : '---').join(' | ')} |`;
  const body = rows.map(row => `| ${columns.map(column => String(column.value(row)).replaceAll('|', '\\|')).join(' | ')} |`);
  return [header, separator, ...body].join('\n');
}

function renderMarkdown(report) {
  const byKindRows = Object.entries(report.totals.byKind)
    .map(([kind, value]) => ({ kind, ...value }))
    .sort((a, b) => b.bytes - a.bytes);
  const largestFiles = [...report.files].sort((a, b) => b.bytes - a.bytes).slice(0, 30);
  const classHotspots = [...report.files]
    .filter(file => file.extension === '.html')
    .sort((a, b) => (b.maxClassesOnElement ?? 0) - (a.maxClassesOnElement ?? 0))
    .slice(0, 20);
  const nestingHotspots = [...report.files]
    .filter(file => file.maxSassBlockDepth > 0)
    .sort((a, b) => b.maxSassBlockDepth - a.maxSassBlockDepth)
    .slice(0, 20);
  const buildRows = report.buildArtifacts.map(artifact => ({
    name: artifact.name,
    path: artifact.path,
    exists: artifact.exists ? 'yes' : 'no',
    files: artifact.files ?? 0,
    bytes: artifact.bytes ?? 0,
  }));

  return [
    '# Step 01 Baseline Audit',
    '',
    `Generated: ${report.generatedAt}`,
    `Branch: ${report.git.branch}`,
    `Commit: ${report.git.commit}`,
    `Package version: ${report.project.version}`,
    '',
    '## Scope',
    '',
    'This is a technical inventory only. It does not approve visual parity, real-device behavior, WooCommerce behavior, or TR/VR/MR functional parity.',
    '',
    '## Totals',
    '',
    `- Source files scanned: ${report.totals.files}`,
    `- Source bytes scanned: ${report.totals.bytes}`,
    `- Global style bytes: ${report.totals.globalStyleBytes}`,
    `- Component style bytes: ${report.totals.componentStyleBytes}`,
    `- HTML/template bytes: ${report.totals.htmlBytes}`,
    `- !important: ${report.totals.important}`,
    `- ::ng-deep: ${report.totals.ngDeep}`,
    `- ID selectors: ${report.totals.idSelectors}`,
    `- Inline style attributes: ${report.totals.inlineStyles}`,
    `- Angular style bindings: ${report.totals.boundStyles}`,
    `- Media queries: ${report.totals.mediaQueries}`,
    `- Container queries: ${report.totals.containerQueries}`,
    `- Custom width queries: ${report.totals.customWidthQueries}`,
    `- Legacy flex mixins: ${report.totals.legacyFlexMixins}`,
    `- Static class attributes: ${report.totals.classAttributes}`,
    `- Static classes: ${report.totals.totalStaticClasses}`,
    `- Elements with more than six static classes: ${report.totals.elementsOverSixClasses}`,
    `- Maximum static classes on one element: ${report.totals.maxClassesOnElement}`,
    `- Maximum HTML depth: ${report.totals.maxHtmlDepth}`,
    `- Maximum Sass block depth: ${report.totals.maxSassBlockDepth}`,
    '',
    '## Files By Kind',
    '',
    markdownTable(byKindRows, [
      { label: 'Kind', value: row => row.kind },
      { label: 'Files', align: 'right', value: row => row.files },
      { label: 'Bytes', align: 'right', value: row => row.bytes },
    ]),
    '',
    '## Build Artifacts',
    '',
    markdownTable(buildRows, [
      { label: 'Target', value: row => row.name },
      { label: 'Path', value: row => row.path },
      { label: 'Exists', value: row => row.exists },
      { label: 'Files', align: 'right', value: row => row.files },
      { label: 'Bytes', align: 'right', value: row => row.bytes },
    ]),
    '',
    '## Reachable Product Areas',
    '',
    `- Primary customer hashes found in config template: ${report.reachability.primaryReachableAreas.join(', ') || 'none'}`,
    `- Code-only/development hashes found in config template: ${report.reachability.codeOnlyOrDevelopmentAreas.join(', ') || 'none'}`,
    `- App shell contains WebGL region: ${report.reachability.appShellSignals.hasWebglRegion}`,
    `- App shell contains configurator panel: ${report.reachability.appShellSignals.hasConfiguratorPanel}`,
    `- App shell contains tools region: ${report.reachability.appShellSignals.hasToolsRegion}`,
    `- App shell contains development diagnostics: ${report.reachability.appShellSignals.hasDevelopmentDiagnostics}`,
    '',
    ...report.reachability.trVrMrSeparation.map(line => `- ${line}`),
    '',
    '## Largest Source Files',
    '',
    markdownTable(largestFiles, [
      { label: 'File', value: row => row.file },
      { label: 'Kind', value: row => row.kind },
      { label: 'Bytes', align: 'right', value: row => row.bytes },
      { label: 'Lines', align: 'right', value: row => row.lines },
    ]),
    '',
    '## Class Hotspots',
    '',
    markdownTable(classHotspots, [
      { label: 'Template', value: row => row.file },
      { label: 'Class attrs', align: 'right', value: row => row.classAttributes ?? 0 },
      { label: 'Static classes', align: 'right', value: row => row.totalStaticClasses ?? 0 },
      { label: 'Max/element', align: 'right', value: row => row.maxClassesOnElement ?? 0 },
      { label: '>6', align: 'right', value: row => row.elementsOverSixClasses ?? 0 },
      { label: 'Depth', align: 'right', value: row => row.maxDepth ?? 0 },
    ]),
    '',
    '## Sass Nesting Hotspots',
    '',
    markdownTable(nestingHotspots, [
      { label: 'Style file', value: row => row.file },
      { label: 'Kind', value: row => row.kind },
      { label: 'Max block depth', align: 'right', value: row => row.maxSassBlockDepth },
      { label: 'Specificity', value: row => `(${row.maxSelectorSpecificity.id},${row.maxSelectorSpecificity.classLike},${row.maxSelectorSpecificity.element})` },
    ]),
    '',
    '## Legacy Exception Hotspots',
    '',
    '### !important',
    '',
    markdownTable(topBy(report.files, 'important'), [
      { label: 'File', value: row => row.file },
      { label: '!important', align: 'right', value: row => row.important },
    ]),
    '',
    '### ::ng-deep',
    '',
    markdownTable(topBy(report.files, 'ngDeep'), [
      { label: 'File', value: row => row.file },
      { label: '::ng-deep', align: 'right', value: row => row.ngDeep },
    ]),
    '',
    '### Legacy Flex Mixins',
    '',
    markdownTable(topBy(report.files, 'legacyFlexMixins'), [
      { label: 'File', value: row => row.file },
      { label: 'Mixins', align: 'right', value: row => row.legacyFlexMixins },
    ]),
    '',
    '### Inline Styles',
    '',
    markdownTable(topBy(report.files, 'inlineStyles'), [
      { label: 'File', value: row => row.file },
      { label: 'Inline styles', align: 'right', value: row => row.inlineStyles },
    ]),
    '',
    '## Follow-up',
    '',
    'Marcel reviews whether the inventory covers all visible main areas, known problem files, and the distinction between reachable customer areas and code/data-only TR/VR/MR structures.',
    '',
  ].join('\n');
}

async function gitValue(args) {
  const { execFile } = await import('node:child_process');
  return new Promise(resolve => {
    execFile('git', args, { cwd: root }, (error, stdout) => {
      resolve(error ? 'unknown' : stdout.trim());
    });
  });
}

const sourcePaths = await walk(srcRoot, file => sourceExtensions.has(path.extname(file)));
const sourceFilesWithText = [];
const files = [];
for (const file of sourcePaths.sort()) {
  const text = await fs.readFile(file, 'utf8');
  sourceFilesWithText.push({ file: toRepoPath(file), text });
  files.push(sourceMetrics(file, text));
}

const byKind = {};
for (const file of files) {
  byKind[file.kind] ??= { files: 0, bytes: 0 };
  byKind[file.kind].files += 1;
  byKind[file.kind].bytes += file.bytes;
}

const report = {
  generatedAt: new Date().toISOString(),
  git: {
    branch: await gitValue(['branch', '--show-current']),
    commit: await gitValue(['rev-parse', 'HEAD']),
  },
  project: await collectProjectSummary(),
  totals: {
    files: files.length,
    bytes: sum(files, 'bytes'),
    globalStyleBytes: files.filter(file => file.kind === 'global-style').reduce((total, file) => total + file.bytes, 0),
    componentStyleBytes: files.filter(file => file.kind === 'component-style').reduce((total, file) => total + file.bytes, 0),
    htmlBytes: files.filter(file => file.extension === '.html').reduce((total, file) => total + file.bytes, 0),
    important: sum(files, 'important'),
    ngDeep: sum(files, 'ngDeep'),
    idSelectors: sum(files, 'idSelectors'),
    mediaQueries: sum(files, 'mediaQueries'),
    containerQueries: sum(files, 'containerQueries'),
    customWidthQueries: sum(files, 'customWidthQueries'),
    legacyFlexMixins: sum(files, 'legacyFlexMixins'),
    inlineStyles: sum(files, 'inlineStyles'),
    boundStyles: sum(files, 'boundStyles'),
    classAttributes: sum(files, 'classAttributes'),
    totalStaticClasses: sum(files, 'totalStaticClasses'),
    elementsOverSixClasses: sum(files, 'elementsOverSixClasses'),
    maxClassesOnElement: max(files, 'maxClassesOnElement'),
    maxHtmlDepth: max(files, 'maxDepth'),
    maxSassBlockDepth: max(files, 'maxSassBlockDepth'),
    byKind,
  },
  reachability: buildReachabilityNotes(sourceFilesWithText),
  buildArtifacts: await collectBuildArtifacts(),
  files: files.map(file => {
    const { widthQueries, ...rest } = file;
    return {
      ...rest,
      widthQueries: widthQueries.slice(0, 20),
    };
  }),
};

await fs.mkdir(docsRoot, { recursive: true });
await fs.writeFile(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
await fs.writeFile(markdownPath, renderMarkdown(report));
console.log(JSON.stringify(report.totals, null, 2));
