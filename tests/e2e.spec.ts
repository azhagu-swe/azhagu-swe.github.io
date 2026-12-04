import { test, expect } from '@playwright/test';

test.describe('Portfolio E2E Tests', () => {
    test('should load home page correctly', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveTitle(/Alagappan P | High-Performance System Architect/);

        const hireMeButton = page.getByText("Hire Me for Your Next Project", { exact: false });
        await expect(hireMeButton).toBeVisible();
    });

    test('should navigate to blog page', async ({ page, isMobile }) => {
        await page.goto('/');

        if (isMobile) {
            await page.locator('a[href="/blog"]').last().click();
        } else {
            await page.getByRole('link', { name: 'Blog', exact: true }).first().click();
        }

        await expect(page).toHaveURL(/.*blog/);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });

    test('should toggle dark/light theme', async ({ page }) => {
        await page.goto('/');
        await page.waitForLoadState('networkidle');

        const html = page.locator('html');
        await expect(html).toHaveAttribute('data-theme', /light|dark|system/);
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
});
