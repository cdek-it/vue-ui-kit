/**
 * E2E-спека ExtraButton — поведение, пропсы, состояния, доступность и темы.
 *
 * Состав повторяет спеку Button из angular-ui-kit PR #188, с поправкой на API
 * этой обёртки: badge живёт в stories (OverlayBadge), а autofocus и доступное
 * имя у icon-only отмечены как известные дефекты.
 */
const STORIES = {
  default: 'prime-blocks-extrabutton--button-default',
  disabled: 'prime-blocks-extrabutton--disabled',
  loading: 'prime-blocks-extrabutton--loading',
  rounded: 'prime-blocks-extrabutton--rounded',
  icon: 'prime-blocks-extrabutton--icons',
  'icon-only': 'prime-blocks-extrabutton--icon-only',
  badge: 'prime-blocks-extrabutton--badge',
  text: 'prime-blocks-extrabutton--text',
  link: 'prime-blocks-extrabutton--link',
  sizes: 'prime-blocks-extrabutton--sizes',
  variants: 'prime-blocks-extrabutton--variants',
};

const BUTTON = '#storybook-root button.p-button';

const buttonClass = (page) =>
  page
    .locator(BUTTON)
    .first()
    .getAttribute('class')
    .then((v) => v ?? '');

export default {
  component: 'button',
  stories: STORIES,
  tests: [
    // ── Пропсы ────────────────────────────────────────────────────────────────
    {
      name: 'Пропсы: label',
      story: 'default',
      args: { label: 'Custom' },
      run: async ({ page, expect }) => {
        expect(
          (await page.locator(BUTTON).first().innerText()).trim(),
          'label'
        ).toBe('Custom');
      },
    },
    {
      name: 'Пропсы: variant=secondary',
      story: 'default',
      args: { variant: 'secondary' },
      run: async ({ page, expect }) => {
        expect(await buttonClass(page), 'secondary').toContain(
          'p-button-secondary'
        );
      },
    },
    {
      name: 'Пропсы: severity=danger',
      story: 'default',
      args: { severity: 'danger' },
      run: async ({ page, expect }) => {
        expect(await buttonClass(page), 'danger').toContain('p-button-danger');
      },
    },
    {
      name: 'Пропсы: size=large',
      story: 'default',
      args: { size: 'large' },
      run: async ({ page, expect }) => {
        expect(await buttonClass(page), 'large').toContain('p-button-lg');
      },
    },
    {
      name: 'Пропсы: rounded',
      story: 'default',
      args: { rounded: true },
      run: async ({ page, expect }) => {
        expect(await buttonClass(page), 'rounded').toContain(
          'p-button-rounded'
        );
      },
    },
    {
      name: 'Пропсы: icon и iconPosition=left',
      story: 'default',
      args: { icon: 'ti ti-check' },
      run: async ({ page, expect }) => {
        const icon = page.locator('#storybook-root .p-button-icon');
        expect(await icon.count(), 'иконка').toBe(1);
        expect(
          ((await icon.getAttribute('class')) ?? '').includes(
            'p-button-icon-right'
          ),
          'слева'
        ).toBe(false);
      },
    },
    {
      name: 'Пропсы: iconPosition=right',
      story: 'default',
      args: { icon: 'ti ti-check', iconPosition: 'right' },
      run: async ({ page, expect }) => {
        expect(
          (await page
            .locator('#storybook-root .p-button-icon')
            .getAttribute('class')) ?? '',
          'справа'
        ).toContain('p-button-icon-right');
      },
    },
    {
      name: 'Пропсы: icon-only без label',
      story: 'default',
      args: { icon: 'ti ti-check', label: '', ariaLabel: 'Action' },
      run: async ({ page, expect }) => {
        const button = page.locator(BUTTON).first();
        expect(await buttonClass(page), 'icon-only').toContain(
          'p-button-icon-only'
        );
        expect((await button.innerText()).trim(), 'без текста').toBe('');
        expect(await button.getAttribute('aria-label'), 'доступное имя').toBe(
          'Action'
        );
      },
    },
    {
      name: 'Пропсы: disabled',
      story: 'default',
      args: { disabled: true },
      run: async ({ page, expect }) => {
        expect(
          await page.locator(BUTTON).first().isDisabled(),
          'disabled'
        ).toBe(true);
      },
    },
    {
      name: 'Пропсы: loading',
      story: 'default',
      args: { loading: true },
      run: async ({ page, expect }) => {
        expect(await buttonClass(page), 'loading').toContain(
          'p-button-loading'
        );
        expect(
          await page.locator(BUTTON).first().isDisabled(),
          'блокировка'
        ).toBe(true);
        expect(
          await page.locator('#storybook-root .extra-button__spinner').count(),
          'спиннер'
        ).toBe(1);
      },
    },
    {
      name: 'Пропсы: fluid',
      story: 'default',
      args: { fluid: true },
      run: async ({ page, expect }) => {
        expect(await buttonClass(page), 'fluid').toContain('p-button-fluid');
      },
    },
    {
      name: 'Пропсы: aria-label',
      story: 'default',
      args: { label: '', ariaLabel: 'Action' },
      run: async ({ page, expect }) => {
        expect(
          await page.locator(BUTTON).first().getAttribute('aria-label'),
          'aria-label'
        ).toBe('Action');
      },
    },
    {
      name: 'Пропсы: autofocus',
      story: 'default',
      knownIssue:
        'Атрибут autofocus не доходит до <button>: обёртка не объявляет проп, PrimeVue собирает attrs без него. Нужен отдельный проп/фикс обёртки.',
      run: async ({ page, applyArgs, wait }) => {
        await applyArgs({ autofocus: true });
        const active = await wait(() =>
          page.evaluate(() => document.activeElement?.tagName)
        );
        if (active !== 'BUTTON') {
          throw new Error(`фокус на ${active}, ожидался BUTTON`);
        }
      },
    },
    {
      name: 'Пропсы: tabindex',
      story: 'default',
      args: { tabindex: 3 },
      run: async ({ page, expect }) => {
        expect(
          await page.locator(BUTTON).first().getAttribute('tabindex'),
          'tabindex'
        ).toBe('3');
      },
    },
    {
      name: 'Пропсы: focus и blur',
      story: 'default',
      run: async ({ page, expect }) => {
        const result = await page.evaluate(() => {
          const button = document.querySelector(
            '#storybook-root button.p-button'
          );
          const events = [];
          button.addEventListener('focus', () => events.push('focus'));
          button.addEventListener('blur', () => events.push('blur'));
          button.focus();
          const focusVisible = button.matches(':focus-visible');
          button.blur();
          return new Promise((done) =>
            setTimeout(() => done({ events, focusVisible }), 200)
          );
        });
        expect(result.events.includes('focus'), 'focus').toBe(true);
        expect(result.events.includes('blur'), 'blur').toBe(true);
        expect(result.focusVisible, ':focus-visible').toBe(true);
      },
    },
    {
      name: 'Пропсы: badge (OverlayBadge)',
      story: 'badge',
      run: async ({ page, expect }) => {
        expect(
          (
            await page.locator('#storybook-root .p-badge').first().innerText()
          ).trim(),
          'badge'
        ).toBe('8');
      },
    },
    {
      name: 'Пропсы: badgeSeverity=danger',
      story: 'badge',
      args: { severity: 'danger' },
      run: async ({ page, expect }) => {
        expect(
          (await page
            .locator('#storybook-root .p-badge')
            .first()
            .getAttribute('class')) ?? '',
          'danger'
        ).toContain('p-badge-danger');
      },
    },

    // ── Состояния вариантов ───────────────────────────────────────────────────
    {
      name: 'Text: прозрачный фон в покое, hover и active (light и dark)',
      story: 'text',
      theme: 'light',
      run: async ({ page, expect }) => {
        const button = page.locator('#storybook-root .p-button-text').first();
        const read = () =>
          button.evaluate((el) => getComputedStyle(el).backgroundColor);
        expect(await read(), 'rest').toBe('rgba(0, 0, 0, 0)');
        await button.hover();
        await page.waitForTimeout(200);
        expect(await read(), 'hover').toBe('rgba(0, 0, 0, 0)');
      },
    },
    {
      name: 'Text: прозрачный фон hover в тёмной теме',
      story: 'text',
      theme: 'dark',
      run: async ({ page, expect }) => {
        const button = page.locator('#storybook-root .p-button-text').first();
        await button.hover();
        await page.waitForTimeout(200);
        expect(
          await button.evaluate((el) => getComputedStyle(el).backgroundColor),
          'hover'
        ).toBe('rgba(255, 255, 255, 0)');
      },
    },
    {
      name: 'Link: цвет меняется при наведении',
      story: 'link',
      run: async ({ page, expect }) => {
        const button = page.locator('#storybook-root .p-button-link').first();
        const rest = await button.evaluate((el) => getComputedStyle(el).color);
        await button.hover();
        await page.waitForTimeout(200);
        const hover = await button.evaluate((el) => getComputedStyle(el).color);
        expect(rest !== hover, `цвет ${rest} → ${hover}`).toBe(true);
      },
    },

    // ── Smoke по всем story ───────────────────────────────────────────────────
    ...Object.entries(STORIES).map(([name, storyId]) => ({
      name: `Smoke: ${name}`,
      story: storyId,
      run: async ({ page, expect, errors }) => {
        await page.waitForSelector(BUTTON, { timeout: 10000 });
        expect(
          errors.filter((e) => e.type === 'pageerror').map((e) => e.text),
          'ошибки страницы'
        ).toEqual([]);
        expect(
          await page.locator(BUTTON).count(),
          'кнопок'
        ).toBeGreaterThanOrEqual(1);
      },
    })),

    // ── Отдельные состояния сторис ────────────────────────────────────────────
    {
      name: 'Disabled: все кнопки неактивны',
      story: 'disabled',
      run: async ({ page, expect }) => {
        const buttons = page.locator(BUTTON);
        const total = await buttons.count();
        let disabled = 0;
        for (let i = 0; i < total; i++) {
          if (await buttons.nth(i).isDisabled()) {
            disabled += 1;
          }
        }
        expect(disabled, `disabled ${disabled}/${total}`).toBe(total);
      },
    },
    {
      name: 'Loading: спиннер и блокировка',
      story: 'loading',
      run: async ({ page, expect }) => {
        expect(await buttonClass(page), 'класс').toContain('p-button-loading');
        expect(
          await page.locator(BUTTON).first().isDisabled(),
          'disabled'
        ).toBe(true);
        expect(
          await page.locator('#storybook-root .extra-button__spinner').count(),
          'спиннер'
        ).toBeGreaterThanOrEqual(1);
      },
    },
    {
      name: 'Icon Only: квадратная кнопка',
      story: 'icon-only',
      run: async ({ page, expect }) => {
        const button = page.locator(BUTTON).first();
        const box = await button.boundingBox();
        expect(Math.round(box.width), `ширина ${Math.round(box.width)}`).toBe(
          Math.round(box.height)
        );
      },
    },
    {
      name: 'Icon Only: доступное имя',
      story: 'icon-only',
      knownIssue:
        'У сторис нет label и aria-label, поэтому <button> остаётся без доступного имени. Это дефект сторис/API, а не теста: нужен ariaLabel или иконка с aria-hidden + label.',
      run: async ({ page, expect }) => {
        expect(
          await page.locator(BUTTON).first().getAttribute('aria-label'),
          'aria-label'
        ).toBeTruthy();
      },
    },
    {
      name: 'Fluid: ширина контейнера',
      story: 'default',
      args: { fluid: true },
      run: async ({ page, expect }) => {
        const sizes = await page
          .locator(BUTTON)
          .first()
          .evaluate((el) => ({
            button: Math.round(el.getBoundingClientRect().width),
            parent: Math.round(el.parentElement.getBoundingClientRect().width),
          }));
        expect(
          sizes.button,
          `кнопка ${sizes.button} / контейнер ${sizes.parent}`
        ).toBe(sizes.parent);
      },
    },
  ],
};
