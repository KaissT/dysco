import { Component } from '@angular/core';
import {FeedbackService} from "../../services/feedback.service";

@Component({
  selector: 'app-game-feedback',
  templateUrl: './game-feedback.component.html',
  styleUrl: './game-feedback.component.scss'
})
export class GameFeedbackComponent {
  public message: string = '';

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbackService.feedback$.subscribe((nouveauMessage) => {
      this.message = nouveauMessage;
    });
  }
}
