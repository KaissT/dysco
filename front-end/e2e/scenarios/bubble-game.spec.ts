import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';
import { AppFixture } from 'src/app/app.fixture';

// https://playwright.dev/docs/locators
test.describe('Bubble Game Test', () => {

  test('Camera, Hand tracking & Bubble Pop test', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'docker', 'Skipped in Docker');

    const appComponentFixture = new AppFixture(page);
    await appComponentFixture.imposeRandom();
    await appComponentFixture.setupFakeCamera();
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(testUrl);

    await expect(appComponentFixture.getButton("Commencer")).toBeVisible();
    await  appComponentFixture.getButton("Commencer").click();

    await expect(appComponentFixture.getButton("Ergothérapeute")).toBeVisible();
    await  appComponentFixture.getButton("Ergothérapeute").click();

    await expect(appComponentFixture.getButtonByDivAndButtonTitle("Test2","Choisir")).toBeVisible();
    await appComponentFixture.getButtonByDivAndButtonTitle("Test2","Choisir").click();

    await expect(appComponentFixture.getButtonByDivAndButtonTitle("Mini-jeux : Bulles","Sélectionner")).toBeVisible();
    await appComponentFixture.getButtonByDivAndButtonTitle("Mini-jeux : Bulles","Sélectionner").click();

    await expect(appComponentFixture.getButton("Commencer le jeu")).toBeVisible();
    await appComponentFixture.getButton("Commencer le jeu").click();


    const bubbleZone = { x: 145, y: 180, width: 100, height: 150 };
    const scoreBefore = await page.locator('.score span').textContent();
    const firstBubbleX = await page.waitForFunction(
      ({ targetX, targetY, tolerance }) => {
        const canvas = document.querySelector('canvas');
        const bubbles = JSON.parse(canvas?.getAttribute('data-bubbles') || '[]');
        const bubble = bubbles[0];
        if (!bubble) return false;
        if (Math.abs(bubble.x - targetX) < tolerance && Math.abs(bubble.y - targetY) < tolerance) {
          return bubble.x;
        }
        return false;
      },
      { targetX: 1038, targetY: 480, tolerance: 10 }
    );
    await expect(page).toHaveScreenshot('before.png', { clip: bubbleZone, maxDiffPixelRatio: 0.4 });
    const before = await page.screenshot({ clip: bubbleZone });

    await page.waitForFunction((targetX) => {
      const canvas = document.querySelector('canvas');
      const bubbles = JSON.parse(canvas?.getAttribute('data-bubbles') || '[]');
      return !bubbles.some((b: any) => Math.abs(b.x - targetX) < 5);
    }, await firstBubbleX.jsonValue());

    await expect(page).toHaveScreenshot('after.png', { clip: bubbleZone,maxDiffPixelRatio: 0.4 });
    const after = await page.screenshot({ clip: bubbleZone });
    const scoreAfter = await page.locator('.score span').textContent();


    expect(Number(scoreAfter)).toBeGreaterThan(Number(scoreBefore));
    expect(before).not.toEqual(after);


  });
});
