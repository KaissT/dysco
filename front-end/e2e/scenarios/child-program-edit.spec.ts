import { test, expect } from '@playwright/test';
import { testUrl } from 'e2e/e2e.config';

test.describe('child-program edit and play', () => {
  test("L'ergothérapeute crée un enfant, un programme et vérifie les informations en jeu", async ({ page }) => {
    await page.goto(testUrl);

    const nom_programme = 'Coordination Power Rangers'

    // Se déplacer vers la bonne page
    await page.getByRole('button', {name: 'Commencer'}).click();
    await page.getByRole('button', {name: 'Ergothérapeute'}).click();

    const childCardsLocator = page.locator('.child-item');

    // Récupération du nombre initial d'enfants
    await page.waitForLoadState('networkidle');
    const nbChildInitial = await childCardsLocator.count();
    console.log(`There's ${nbChildInitial} children in list`)

    await page.getByText('Ajouter').click();

    const newMovementButton = page.locator('app-profile-card[title="Ajouter"]');
    await newMovementButton.click();

    // Montrer les erreurs d'oubli d'input des caractéristiques des enfants
    const errorName = page.getByText("Veuillez renseigner le Prénom !");
    await expect(errorName).toBeVisible();
    const errorPseudo = page.getByText("Veuillez renseigner le Pseudo !");
    await expect(errorPseudo).toBeVisible();

    // Remplissage du formulaire
    await page.locator('#fName').fill('Timeo');
    await page.locator('#pseudo').fill('titidu75');

    // Mettre une photo de profile pour l'enfant
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Changer photo' }).click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles('src/assets/portraits/van_gogh.png');

    // Ajouter un temps restant au timer
    await page.locator('#time').fill('1200');

    await page.getByText('Enregistrer').click();

    // Checker d'avoir n+1 enfants
    await expect(childCardsLocator).toHaveCount(nbChildInitial + 1);
    console.log("New child added");

    await page.locator("#go-back-arrow").click();

    await newMovementButton.click();

    await page.locator('.btn-add').click();

    // Input le nom du programme
    await page.locator('#input-program-name').fill('Coordination Power Rangers');

    // Mettre une photo au programme
    const fileChooserPromise2 = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: "Changer l'image" }).click();
    const fileChooser2 = await fileChooserPromise2;
    await fileChooser2.setFiles('src/assets/portraits/van_gogh.png');

    // --- Ajouter 3 mouvements au programme ---
    const programCards = page.locator(".library-card-wrapper .library-card");
    await programCards.first().waitFor();

    const selectedMovements = [];
    for (let i=0; i<3 ; i++) {
      const carte = programCards.nth(i);

      const sourceImage = await carte.locator('img').getAttribute('src');
      selectedMovements.push(sourceImage);

      await carte.click();
    }
    console.log('Memorized movements :', selectedMovements);

    // Compter le nombre de programmes
    const sequenceItems = page.locator('#sequence-list .movement-item');
    await expect(sequenceItems).toHaveCount(3);

    await page.getByText('Enregistrer').click();

    // Jouer au nouveau programme
    const programCard = page.locator('.pgm-card').filter({hasText:nom_programme});
    await programCard.getByRole('button', {name:'Sélectionner'}).click();

    const titleProgram = page.locator('app-title');
    await expect(titleProgram).toHaveText(nom_programme);
    await expect(page).toHaveURL(/.*\/game-movement.*/);

    // Démarrer et attendre la fin du compteur
    const startProgramText = page.getByText("Commencer le programme");
    await expect(startProgramText).toBeVisible();
    await page.getByText('Démarrer').click();
    const boutonPhoto = page.getByText("Prendre une photo");
    await expect(boutonPhoto).toBeVisible();

    // --- Checker si les images et le temps assigné sont cohérents, que le score s'incrémente correctement et passer au mouvement suivant ---
    const timer = page.locator('.timer');
    expect(timer).toContainText('1200s');

    let currentImage = page.locator('img[alt="no image model"]');
    let currentSrc = await currentImage.getAttribute('src');
    expect(selectedMovements).toContain(currentSrc);
    await page.getByText("Prendre une photo").click();
    await page.locator(".scoring-button-list").getByRole('button',{name:"3", exact: true}).click();

    currentImage = page.locator('img[alt="no image model"]');
    currentSrc = await currentImage.getAttribute('src');
    expect(selectedMovements).toContain(currentSrc);
    await page.getByText("Prendre une photo").click();
    await page.locator(".scoring-button-list").getByRole('button',{name:"4", exact: true}).click();

    currentImage = page.locator('img[alt="no image model"]');
    currentSrc = await currentImage.getAttribute('src');
    expect(selectedMovements).toContain(currentSrc);
    await page.getByText("Prendre une photo").click();
    await page.locator(".scoring-button-list").getByRole('button',{name:"5", exact: true}).click();


    // Vérifier que les informations de la page de résultats soient cohérents
    await page.getByRole('heading', { name: 'Temps restants : 7s' })
    const descProgram = page.locator('.program-title');
    await expect(descProgram).toContainText(nom_programme);

    const textNbExercices = page.locator('#mvt-score');
    await expect(textNbExercices).toContainText('3 / 3');

    const textScore = page.locator('#points-score');
    await expect(textScore).toContainText('12');

    await expect(page).toHaveURL(/.*\/game-score-screen/);

    await page.locator('.feedback textarea').fill('blah blah blah\nblah blah');

    await page.getByText("Retour à l'accueil").click();
  });
});
