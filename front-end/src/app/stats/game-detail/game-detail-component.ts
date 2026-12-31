import { Component, Input, OnInit, ElementRef } from "@angular/core";
import { setThrowInvalidWriteToSignalError } from "@angular/core/primitives/signals";
import { Game } from "src/app/models/game.model";
import { GameSessionService } from "src/app/services/game-session.service";
import { GameResults } from "src/app/services/game-session.service";
import { ChildService } from "src/app/services/child.service";
import { Child } from "src/app/models/child.model";
import { MovementResult } from "src/app/models/movement-result.model";
import { env } from "src/environments/environment";


@Component({
  selector: "app-game-detail",
  templateUrl: "./game-detail-component.html",
  styleUrls: ["./game-detail-component.scss"],
})
export class GameDetailComponent implements OnInit {
  @Input() game: Game | undefined

  accuracy: number = 0
  date: string = ""
  time: string = ""
  expanded: boolean = false;

  result: GameResults | null = null
  showLightbox: boolean = false;
  selectedMovementName: string = '';
  selectedMovementScore: number = 0;
  selectedMovementModelImage: string = '';
  selectedMovementPhoto: string = '';

  @Input() child: Child | undefined

  constructor(public elementRef: ElementRef, public gameSessionService: GameSessionService, public childService: ChildService) { }

  ngOnInit() {
    if (this.game) {
      this.accuracy = Math.round((this.game.score / this.game.scoreMax) * 100)
      const gameDate = new Date(this.game.date);
      this.date = gameDate.toLocaleDateString('fr-FR');
      this.time = gameDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

      if (this.game.movementResults) {
        this.game.movementResults = this.game.movementResults.filter(
          (mr) => mr && mr.movement && mr.movement.name
        );
      }
      if (this.game!.program.movements?.length != 0) {
        this.gameSessionService.getGameResults(this.game!.id!).subscribe((results) => {
          this.result = results;
          console.log(this.result?.feedback);
        });
      }
      //console.log(this.game.program.movements);

    }
  }

  toggleExpand() {
    this.expanded = !this.expanded;
    if (!this.expanded) {
      this.showLightbox = false;
    }

  }

  openLightbox(mr: MovementResult, photoUrl: string) {
    this.selectedMovementName = mr?.movement?.name || '';
    this.selectedMovementScore = mr?.score || 0;
    this.selectedMovementModelImage = this.getMovementImage(mr);
    this.selectedMovementPhoto = photoUrl;
    this.showLightbox = true;
  }

  closeLightbox() {
    this.showLightbox = false;
  }

  setTimer(): number {
    return (this.game?.timer == 0 ? this.game.program.movements?.length! * this.child?.timePerExercice! : this.game?.timer!);
  }

  getPhotoUrl(photo: string): string {
    if (!photo) return '';
    if (photo.startsWith('data:image') || photo.startsWith('http://') || photo.startsWith('https://')) {
      return photo;
    }
    return `${env.serverUrl}${photo}`;
  }

  getMovementImage(mr: MovementResult): string {
    if (!mr || !mr.movement) return '';
    return mr.movement.image || `assets/exercices/mvt_${mr.movement.id}.jpg`;
  }
}
