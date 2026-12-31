import { test, expect } from '@playwright/test';
import { testUrl } from '../e2e.config';

test.describe('test game score screen and stats', () => {
  test('enfant joue, regarde score screen et stat', async ({ page }, testInfo) => {
        test.skip(testInfo.project.name === 'docker', 'Skipped in Docker');
        await page.goto(`${testUrl}/choose-child`);
        await expect(page.locator('div').filter({ hasText: 'Test2@test2Choisir' }).nth(3)).toBeVisible();
        await page.getByRole('button', { name: 'Choisir' }).nth(1).click();
        await expect(page.locator('div').filter({ hasText: 'Equilibre MoyenSélectionner' }).nth(5)).toBeVisible();
        await page.getByRole('button', { name: 'Sélectionner' }).nth(1).click();
        await expect(page.getByRole('button', { name: 'Démarrer' })).toBeVisible();
        await page.getByRole('button', { name: 'Démarrer' }).click();
        await expect(page.locator('app-game-movement-scoring')).toContainText('Score : 0');

        const cameraImg = page.locator('app-game-movement-camera img.mirrored-image');

        // Movement 1 — grade 1
        await expect(page.getByRole('button', { name: 'Prendre une photo' })).toBeVisible();
        await expect(page.getByRole('button', { name: '1' })).toBeDisabled();
        await page.getByRole('button', { name: 'Prendre une photo' }).click();
        await expect(cameraImg).toBeVisible();
        await expect(page.getByRole('button', { name: 'Prendre une photo' })).not.toBeVisible();
        await page.getByRole('button', { name: '1' }).click();
        await expect(page.locator('app-game-movement-scoring')).toContainText('Score : 1');

        // Movement 2 — grade 2
        await page.getByRole('button', { name: 'Prendre une photo' }).click();
        await expect(cameraImg).toBeVisible();
        await page.getByRole('button', { name: '2' }).click();
        await expect(page.locator('app-game-movement-scoring')).toContainText('Score : 3');
        await expect(page.getByRole('heading', { name: 'Exercices complétés' })).toContainText(' Exercices complétés : 2/6 ');

        // Movement 3 — grade 3
        await page.getByRole('button', { name: 'Prendre une photo' }).click();
        await expect(cameraImg).toBeVisible();
        await page.getByRole('button', { name: '3' }).click();
        await expect(page.getByRole('heading', { name: 'Exercices complétés' })).toContainText(' Exercices complétés : 3/6 ');
        await expect(page.locator('app-game-movement-scoring')).toContainText('Score : 6');

        // Movement 4 — grade 4
        await page.getByRole('button', { name: 'Prendre une photo' }).click();
        await expect(cameraImg).toBeVisible();
        await page.getByRole('button', { name: '4' }).click();
        await expect(page.locator('app-game-movement-scoring')).toContainText('Score : 10');
        await expect(page.getByRole('heading', { name: 'Exercices complétés' })).toContainText(' Exercices complétés : 4/6 ');

        // Movement 5 — grade 5
        await page.getByRole('button', { name: 'Prendre une photo' }).click();
        await expect(cameraImg).toBeVisible();
        await page.getByRole('button', { name: '5' }).click();
        await expect(page.locator('app-game-movement-scoring')).toContainText('Score : 15');
        await expect(page.getByRole('heading', { name: 'Exercices complétés' })).toContainText(' Exercices complétés : 5/6 ');

        await page.getByRole('button', { name: 'Finir le programme' }).click();

        // ── Score screen — verify all 5 photos are present ───────────────────────
        await expect(page.locator('app-game-score-screen')).toContainText('5 / 6');
        await expect(page.locator('app-game-score-screen')).toContainText('15');

        const photoCards = page.locator('.photo-pair .photo-card');
        await expect(photoCards).toHaveCount(5);

        for (let i = 0; i < 5; i++) {
        const img = photoCards.nth(i).locator('img.mirrored-result');
        await expect(img).toBeVisible();
        const src = await img.getAttribute('src');
        expect(src).toBeTruthy();                   // src must exist
        expect(src).toContain('data:image');        // must be real captured data, not empty
        }

        await page.getByRole('textbox', { name: 'Écris ton bilan de la partie' }).click();
        await page.getByRole('textbox', { name: 'Écris ton bilan de la partie' }).fill('J\'ai adoré! C\'était trop bien');
        await page.getByRole('button', { name: 'Retour à l\'accueil' }).click();

        // ── Navigate to stats ─────────────────────────────────────────────────────
        await page.getByRole('button').filter({ hasText: /^$/ }).nth(5).click();

        const lastGame = page.locator('.game-list .game').last();

        await expect(lastGame).toContainText('Précision');
        await expect(lastGame).toContainText('50%');
        await expect(lastGame).toContainText('15');
        await expect(lastGame).toContainText('30');
        await expect(lastGame).toContainText('90s');
        await expect(lastGame).toContainText('5/6');

        await lastGame.locator('.expand-chevron').click();

        await expect(lastGame).toContainText('J\'ai adoré! C\'était trop bien');
        

        // ── Stats — verify each movement has a visible photos-indicator ───────────
        for (let i = 0; i < 5; i++) {
            const movement = lastGame.locator('.movement-list > div').nth(i);
            await expect(movement).toContainText(`Score : ${i+1} / 5`);
            await expect(movement.locator('.photos-indicator')).toBeVisible();   // photo was saved
        }
    });
});