import { Injectable } from '@angular/core';
import {Subject} from "rxjs";

/**
 * Pour afficher des messages d'encouragement quand l'enfant à executé un mouvement correctement
 */

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  constructor() { }

  private feedbackSubject = new Subject<string>();
  public feedback$ = this.feedbackSubject.asObservable();

  show(message: string, duration: number = 2000) {
    this.feedbackSubject.next(message);

    // On efface le message après le délai
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        this.feedbackSubject.next(''); // Efface le message
        resolve(); // Signale au composant que l'attente est terminée !
      }, duration);
    });
  }
}
