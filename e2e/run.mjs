#!/usr/bin/env node
/* eslint-disable no-console -- CLI-раннер печатает прогресс и отчёт */
/**
 * E2E-раннер компонентов кита в Storybook через Playwright.
 *
 * Запуск:
 *   node e2e/run.mjs                       # все спеки из e2e/specs
 *   node e2e/run.mjs button                # одна спека
 *   node e2e/run.mjs button --theme=light,dark
 *   node e2e/run.mjs button --grep=disabled --headed
 *
 * Storybook должен быть запущен (по умолчанию http://localhost:6007).
 * Аргументы story применяются через канал Storybook — тот же путь, что Controls.
 */
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const SPECS_DIR = join(HERE, 'specs');
const REPORTS_DIR = join(HERE, 'reports');
const ARTIFACTS_DIR = join(HERE, 'artifacts');
const DARK_CLASS = 'theme-prime-dark';

const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const found = argv.find((a) => a.startsWith(`--${name}=`));
  return found ? found.slice(name.length + 3) : fallback;
};
const has = (name) => argv.includes(`--${name}`);

const URL_BASE = flag('url', 'http://localhost:6007').replace(/\/$/, '');
const THEMES = flag('theme', 'light')
  .split(',')
  .map((t) => t.trim())
  .filter(Boolean);
const GREP = flag('grep', '');
const HEADED = has('headed');
const TIMEOUT = Number(flag('timeout', '15000'));
const components = argv.filter((a) => !a.startsWith('--'));

const now = () => new Date().toISOString();
const slug = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-|-$/g, '');

const loadSpecs = async () => {
  const files = readdirSync(SPECS_DIR).filter((f) => f.endsWith('.e2e.mjs'));
  const wanted = components.length
    ? files.filter((f) => components.includes(f.replace('.e2e.mjs', '')))
    : files;
  if (!wanted.length) {
    throw new Error(
      `Не найдены спеки: ${components.join(', ') || 'любые'} в ${SPECS_DIR}`
    );
  }
  const specs = [];
  for (const file of wanted) {
    const mod = await import(pathToFileURL(join(SPECS_DIR, file)).href);
    specs.push({ file, ...mod.default });
  }
  return specs;
};

/** Ассерты: падают с понятным сообщением. */
const makeExpect =
  () =>
  (actual, label = 'значение') => {
    const fail = (expected, matcher) => {
      throw new Error(
        `${label}: ожидалось ${matcher} ${JSON.stringify(
          expected
        )}, получено ${JSON.stringify(actual)}`
      );
    };
    return {
      toBe: (expected) =>
        Object.is(actual, expected) ? undefined : fail(expected, '==='),
      toEqual: (expected) =>
        JSON.stringify(actual) === JSON.stringify(expected)
          ? undefined
          : fail(expected, 'deepEqual'),
      toContain: (expected) =>
        String(actual).includes(String(expected))
          ? undefined
          : fail(expected, 'содержит'),
      toMatch: (expected) =>
        new RegExp(expected).test(String(actual))
          ? undefined
          : fail(expected, 'соответствует'),
      toBeTruthy: () => (actual ? undefined : fail(true, 'truthy')),
      toBeFalsy: () => (actual ? fail(false, 'falsy') : undefined),
      toBeGreaterThan: (expected) =>
        actual > expected ? undefined : fail(expected, '>'),
      toBeGreaterThanOrEqual: (expected) =>
        actual >= expected ? undefined : fail(expected, '>='),
    };
  };

const poll = async (fn, { timeout = TIMEOUT, interval = 100 } = {}) => {
  const started = Date.now();
  let last;
  for (;;) {
    try {
      last = await fn();
      if (last) {
        return last;
      }
    } catch (error) {
      last = error.message;
    }
    if (Date.now() - started > timeout) {
      throw new Error(
        `wait(): не дождались за ${timeout} мс, последнее значение: ${JSON.stringify(
          last
        )}`
      );
    }
    await new Promise((r) => setTimeout(r, interval));
  }
};

const applyTheme = async (page, theme) => {
  await page.evaluate(
    ({ dark, darkClass }) => {
      document.documentElement.classList.toggle(darkClass, dark);
    },
    { dark: theme === 'dark', darkClass: DARK_CLASS }
  );
};

/** Применяет args так же, как это делают Controls. */
const applyArgs = async (page, storyId, args) => {
  await page.evaluate(
    ({ storyId, args }) => {
      window.__STORYBOOK_PREVIEW__?.channel.emit('updateStoryArgs', {
        storyId,
        updatedArgs: args,
      });
    },
    { storyId, args }
  );
  await page.waitForTimeout(150);
};

const openStory = async (page, storyId, { theme, args, timeout = TIMEOUT }) => {
  await page.goto(`${URL_BASE}/iframe.html?id=${storyId}&viewMode=story`, {
    waitUntil: 'domcontentloaded',
  });
  await poll(
    () =>
      page.evaluate(() =>
        Boolean(document.querySelector('#storybook-root')?.children.length)
      ),
    { timeout }
  );
  await applyTheme(page, theme);
  await page.waitForTimeout(200);
  if (args && Object.keys(args).length) {
    await applyArgs(page, storyId, args);
  }
  await page.waitForTimeout(150);
};

const makeContext = (page, { storyId, theme, errors, test }) => ({
  page,
  url: `${URL_BASE}/iframe.html?id=${storyId}&viewMode=story`,
  theme,
  errors,
  test,
  storyId,
  expect: makeExpect(),
  wait: (fn, options) => poll(fn, options),
  applyArgs: (args) => applyArgs(page, storyId, args),
  focused: () =>
    page.evaluate(() => {
      const el = document.activeElement;
      return {
        tag: el?.tagName,
        className: typeof el?.className === 'string' ? el.className : '',
        id: el?.id,
        role: el?.getAttribute?.('role'),
        text: el?.textContent?.trim().slice(0, 60),
      };
    }),
});

const runTest = async (browser, spec, test, theme) => {
  const storyId = spec.stories?.[test.story] ?? test.story;
  const context = await browser.newContext({
    viewport: test.viewport ?? { width: 1280, height: 800 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) =>
    errors.push({ type: 'pageerror', text: String(e) })
  );
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push({ type: 'console', text: m.text().slice(0, 300) });
    }
  });

  const started = Date.now();
  try {
    await openStory(page, storyId, { theme, args: test.args });
    await test.run(makeContext(page, { storyId, theme, errors, test }));
    return {
      status: test.knownIssue ? 'known' : 'passed',
      durationMs: Date.now() - started,
    };
  } catch (error) {
    const dir = join(ARTIFACTS_DIR, spec.component);
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${slug(test.name)}-${theme}.png`);
    try {
      await page.screenshot({ path: file, fullPage: false });
    } catch {
      /* страница могла упасть до отрисовки */
    }
    return {
      status: test.knownIssue ? 'known' : 'failed',
      durationMs: Date.now() - started,
      error: error.message,
      screenshot: file.replace(ROOT + '/', ''),
    };
  } finally {
    await context.close();
  }
};

const main = async () => {
  const specs = await loadSpecs();
  let chromium;
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    throw new Error(
      'playwright не установлен: yarn add -D playwright && npx playwright install chromium'
    );
  }

  const health = await fetch(`${URL_BASE}/index.json`).catch(() => null);
  if (!health?.ok) {
    throw new Error(
      `Storybook недоступен на ${URL_BASE}. Запустите: yarn storybook -- --port 6007`
    );
  }

  const browser = await chromium.launch({ headless: !HEADED });
  mkdirSync(REPORTS_DIR, { recursive: true });
  let failed = 0;

  for (const spec of specs) {
    const tests = spec.tests.filter(
      (t) => !GREP || t.name.toLowerCase().includes(GREP.toLowerCase())
    );
    const report = {
      component: spec.component,
      url: URL_BASE,
      startedAt: now(),
      themes: THEMES,
      totals: {
        passed: 0,
        failed: 0,
        known: 0,
        skipped: spec.tests.length - tests.length,
      },
      results: [],
    };

    console.log(
      `\n▶ ${spec.component}: ${tests.length} тестов, темы: ${THEMES.join(
        ', '
      )}`
    );
    for (const test of tests) {
      for (const theme of test.theme ? [test.theme] : THEMES) {
        const outcome = await runTest(browser, spec, test, theme);
        report.totals[outcome.status] += 1;
        report.results.push({
          name: test.name,
          theme,
          story: test.story,
          storyId: spec.stories?.[test.story] ?? test.story,
          ...outcome,
        });
        const mark =
          outcome.status === 'passed'
            ? '✓'
            : outcome.status === 'known'
            ? '⚠'
            : '✗';
        const suffix =
          outcome.status === 'passed'
            ? ''
            : ` — ${outcome.error ?? test.knownIssue ?? ''}`;
        console.log(`  ${mark} [${theme}] ${test.name}${suffix}`);
        if (outcome.status === 'failed') {
          failed += 1;
        }
      }
    }

    report.finishedAt = now();
    const file = join(REPORTS_DIR, `${spec.component}-e2e.json`);
    writeFileSync(file, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
    console.log(
      `  итого: passed ${report.totals.passed}, failed ${
        report.totals.failed
      }, known ${report.totals.known}, skipped ${
        report.totals.skipped
      } → ${file.replace(ROOT + '/', '')}`
    );
  }

  await browser.close();
  if (failed) {
    console.error(`\n✗ Провалено тестов: ${failed}`);
    process.exit(1);
  }
  console.log('\n✓ Все e2e-тесты прошли');
};

main().catch((error) => {
  console.error(`\n✗ ${error.message}`);
  process.exit(1);
});
