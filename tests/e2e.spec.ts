import { test, expect } from '@playwright/test';

test.describe('Portfolio E2E Tests', () => {
    test('home page renders SEO metadata, JSON-LD, and survives blocked GitHub API', async ({ page }) => {
        const pageErrors: Error[] = [];
        page.on('pageerror', (err) => pageErrors.push(err));
        await page.route('**/api.github.com/**', (route) => route.abort());

        await page.goto('/');
        await expect(page).toHaveTitle(/Alagappan P \| Java Full Stack Developer/);
        await expect(page.getByText('Hire Me for Your Next Project', { exact: false })).toBeVisible();
        await expect(page.getByRole('heading', { name: 'Activity' })).toBeVisible();

        const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
        expect(canonical).toBe('https://azhagu-swe.github.io');

        const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
        expect(jsonLd).toContain('"Person"');
        expect(jsonLd).toContain('"WebSite"');
        expect(pageErrors).toHaveLength(0);
    });

    test('should cycle themes and persist selection across reload', async ({ page }) => {
        await page.goto('/');

        const themeButton = page.locator('button[aria-label^="Theme:"]').locator('visible=true').first();
        await expect(themeButton).toBeVisible();

        const html = page.locator('html');
        const seenThemes = new Set<string>();
        const initialTheme = await html.getAttribute('data-theme');
        if (initialTheme) seenThemes.add(initialTheme);

        for (let i = 0; i < 4; i++) {
            await themeButton.click();
            const current = await html.getAttribute('data-theme');
            expect(current).toMatch(/light|dark|abyss|paper/);
            if (current) seenThemes.add(current);

            if (current === 'abyss') {
                const bootOverlay = page.getByRole('status', { name: 'Abyss theme boot sequence' });
                await bootOverlay.waitFor({ state: 'visible', timeout: 2000 }).catch(() => {});
                if (await bootOverlay.isVisible()) {
                    await bootOverlay.click();
                    await expect(bootOverlay).toBeHidden();
                }
            }
        }

        expect(seenThemes.size).toBeGreaterThanOrEqual(4);
        const persistedTheme = await html.getAttribute('data-theme');
        await page.reload();
        await expect(html).toHaveAttribute('data-theme', persistedTheme!);
    });

    test('Cmd+K command palette lazy-loads search index and navigates', async ({ page, isMobile }) => {
        await page.goto('/');
        await expect(page.locator('button[aria-label^="Theme:"]').locator('visible=true').first()).toBeVisible();

        if (isMobile) {
            await page.getByRole('button', { name: /search commands and content/i }).click();
        } else {
            await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
        }

        const searchInput = page.getByPlaceholder('Type a command or search...');
        await expect(searchInput).toBeVisible({ timeout: 15000 });
        await expect(page.getByText('FarmConnect: E-Commerce Platform')).toBeVisible({ timeout: 15000 });
        await expect(page.getByText('Hello World')).toBeVisible({ timeout: 15000 });
        await expect(page.getByText('Getting Started with Next.js')).toBeVisible({ timeout: 15000 });

        await searchInput.fill('FarmConnect');
        await page.getByRole('option', { name: /FarmConnect: E-Commerce Platform/i }).click();
        await expect(page).toHaveURL(/\/projects\/farm-connect/, { timeout: 15000 });
    });

    test('blog archive search, empty state, and article detail load', async ({ page, isMobile }) => {
        await page.goto('/');

        if (isMobile) {
            await page.locator('a[href="/blog"]').last().click();
        } else {
            await page.getByRole('link', { name: 'Blog', exact: true }).first().click();
        }

        await expect(page).toHaveURL(/\/blog/, { timeout: 15000 });
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 15000 });

        const filterInput = page.getByLabel('Search posts and tutorials');
        await filterInput.fill('nonexistent-query-xyz');
        await expect(page.getByText('ERROR 404: NO_DATA_FOUND')).toBeVisible();

        await filterInput.fill('Hello');
        const postLink = page.locator('a[href="/blog/hello-world"]').first();
        await expect(postLink).toBeVisible();
        await postLink.click();

        await expect(page).toHaveURL(/\/blog\/hello-world/, { timeout: 15000 });
        await expect(page.getByRole('heading', { level: 1, name: 'Hello World' }).first()).toBeVisible({ timeout: 15000 });
        await expect(page.getByRole('heading', { name: 'Why MDX?' })).toBeVisible();

        const jsonLd = await page.locator('script[type="application/ld+json"]').last().textContent();
        expect(jsonLd).toContain('"BlogPosting"');
        await expect(page.locator('meta[property="og:type"][content="article"]')).toHaveCount(1);
    });

    test('resume print styling and Copy as Markdown', async ({ page }) => {
        await page.goto('/resume');

        const resumeWrapper = page.locator('.print\\:bg-white');
        await expect(resumeWrapper).toBeVisible();

        const header = page.getByRole('banner');
        await expect(header).toBeVisible();

        await expect(page.getByRole('button', { name: /copy as markdown/i })).toBeVisible();
    });

    test('project case study renders Copy as Markdown and SoftwareSourceCode JSON-LD', async ({ page }) => {
        await page.goto('/projects/farm-connect');

        await expect(page.getByRole('button', { name: /copy as markdown/i })).toBeVisible();

        const jsonLd = await page.locator('script[type="application/ld+json"]').last().textContent();
        expect(jsonLd).toContain('SoftwareSourceCode');
    });

    test('offline fallback, 404 page, and llms.txt feeds are served', async ({ page, request }) => {
        const llmsRes = await request.get('/llms.txt');
        expect(llmsRes.ok()).toBeTruthy();
        expect(await llmsRes.text()).toContain('Alagappan P');

        const llmsFullRes = await request.get('/llms-full.txt');
        expect(llmsFullRes.ok()).toBeTruthy();
        expect(await llmsFullRes.text()).toContain('Full Content Archive');

        await page.goto('/offline.html');
        await expect(page.locator('body')).not.toBeEmpty();

        await page.goto('/non-existent-route-404');
        await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Return Home' })).toBeVisible();
    });
});
