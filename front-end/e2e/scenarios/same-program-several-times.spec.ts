import { testUrl } from "e2e/e2e.config";
import { test, expect } from "@playwright/test";
import { AppFixture } from 'src/app/app.fixture';


test.describe("same-program-several-times", () => {
  test("L'ergotherapeute fait jouer un enfant plusieurs fois sur un même programme", async ({ page }) => {
    test.setTimeout(240000);
    const appComponentFixture = new AppFixture(page);

    await page.goto(testUrl);


    const programName1 = "Coordination Moyen"
    const programName2 = "Dissociation Difficile"

    // Se déplacer vers la bonne page
    await appComponentFixture.getButton("Commencer").click();
    await appComponentFixture.getButton("Ergothérapeute").click();

    await page.getByRole('button').filter({ hasText: /^$/ }).nth(8).click();
    await expect(page.locator('.game-list .game')).toHaveCount(0);

    await page.locator('#go-back-arrow').click();


    await appComponentFixture.getButtonByDivAndButtonTitle("Test3", "Choisir").click();

    await appComponentFixture.getButtonByDivAndButtonTitle(programName1, "Sélectionner").click();

    await appComponentFixture.getButton("Démarrer").click();
    //On démarre la partie et on continue dès que tout est chargé donc Prendre une photo est visible
    for (let i = 0; i < 6; i++) {
      await appComponentFixture.getButton("Prendre une photo").click();
      await page.locator(".scoring-button-list").getByRole('button', { name: "5", exact: true }).click();
    }
    await appComponentFixture.getButton("Rejouer").click();
    await appComponentFixture.getButton("Démarrer").click();
    for (let i = 0; i < 6; i++) {
      await appComponentFixture.getButton("Prendre une photo").click();
      await page.locator(".scoring-button-list").getByRole('button', { name: "1", exact: true }).click();
    }

    await appComponentFixture.getButton("Retour à l'accueil").click();


    await appComponentFixture.getButtonByDivAndButtonTitle("Test3", "Choisir").click();

    await appComponentFixture.getButtonByDivAndButtonTitle(programName2, "Sélectionner").click();
    await appComponentFixture.getButton("Démarrer").click();
    for (let i = 0; i < 10; i++) {
      await appComponentFixture.getButton("Prendre une photo").click();
      await page.locator(".scoring-button-list").getByRole('button', { name: "3", exact: true }).click();
    }
    await appComponentFixture.getButton("Retour à l'accueil").click();


    await page.getByRole('button').filter({ hasText: /^$/ }).nth(8).click();
    await expect(page.locator('.game-list .game')).toHaveCount(1);
    await expect(page.locator('app-stats-program-item')).toHaveCount(2);

    const statsContainer = page.locator('.stats-container');

    await expect(statsContainer).toContainText('Programme : ' + programName2);
    await expect(statsContainer).toContainText('Nombre de parties : 1');
    await expect(statsContainer).toContainText('Précision moyenne: 60%');

    await page.locator('app-stats-program-item', { hasText: programName1 }).click();
    await expect(statsContainer).toContainText('Programme : ' + programName1);
    await expect(statsContainer).toContainText('Nombre de parties : 2');
    await expect(statsContainer).toContainText('Précision moyenne: 60%');

    await expect(page.locator('.game-list .game')).toHaveCount(2);
    await expect(page.locator('app-stats-program-item')).toHaveCount(2);




  })
});
