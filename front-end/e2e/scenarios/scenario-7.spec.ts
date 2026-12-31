import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';

test.use({
  permissions: ['camera'], // Accorder automatiquement la permission de caméra
  launchOptions: {
    args: [
      '--use-fake-ui-for-media-stream',     // Bypasser le popup d'autorisation du navigateur
      '--use-fake-device-for-media-stream', // Fausse vid
    ],
  },
});
test.describe('child-program edit and play', () => {
  test("L'enfant joue sa partie et le système calcule correctement les scores", async ({ page }) => {
    await page.goto(testUrl);

    await page.addStyleTag({
      content: `
        video {
          transform: scaleX(1) !important;
        }
      `
    });

    // Se déplacer vers la bonne page
    await page.getByRole('button', {name: 'Commencer'}).click();
    await page.getByRole('button', {name: 'Enfant'}).click();

    await page.locator('app-profile-card').filter({ hasText: 'Test1@test1Choisir' }).getByRole('button').click();
    await page.locator('app-profile-card').filter({ hasText: 'Equilibre FacileSélectionner' }).getByRole('button').click();

    await page.getByRole('button', { name: 'Démarrer' }).click();

    const takePhotoBtn = page.getByText("Prendre une photo");
    const scoringList = page.locator(".scoring-button-list");
    const videoElement = page.locator('video');

    // Jouer la partie
    await expect(videoElement).toBeVisible();
    await takePhotoBtn.click();
    await scoringList.getByRole('button', { name: "2", exact: true }).click();

    await expect(videoElement).toBeVisible();
    await takePhotoBtn.click();
    await scoringList.getByRole('button', { name: "3", exact: true }).click();

    await expect(videoElement).toBeVisible();
    await takePhotoBtn.click();
    await scoringList.getByRole('button', { name: "4", exact: true }).click();

    await expect(videoElement).toBeVisible();
    await takePhotoBtn.click();
    await scoringList.getByRole('button', { name: "5", exact: true }).click();

    await expect(page).toHaveURL(/.*\/game-score-screen/);

    const textScore = page.locator('#points-score');
    await expect(textScore).toContainText('14'); // 2+3+4+5 = 14

    const textNbExercices = page.locator('#mvt-score');
    await expect(textNbExercices).toContainText('4 / 4');

    const photosGrid = page.locator('.photo-grid');
    await expect(photosGrid).toBeVisible();

    const capturedPhotos = photosGrid.locator('.photo-card img');
    await expect(capturedPhotos).toHaveCount(4);

    //TODO checker si les images sont non vides.
  });
});
