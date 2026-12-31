import { Component, OnInit } from '@angular/core';
import { Router } from "@angular/router";
import { ChildService } from "../../services/child.service";
import { ProgramService } from "../../services/program.service";
import { GameResults, GameSessionService } from "../../services/game-session.service";
import { Child } from "../../models/child.model";
import { Program } from "../../models/program.model";
import { Movement } from "../../models/movement.model";
import {SessionService} from "../../services/session.service";
import {Observable} from "rxjs";

@Component({
  selector: 'app-game-score-screen',
  templateUrl: './game-score-screen.component.html',
  styleUrl: './game-score-screen.component.scss'
})

export class GameScoreScreenComponent implements OnInit {
  results: GameResults | null = null;
  child!: Child | undefined;
  childFirstName: string = '';
  program!: Program | undefined;
  programName: string = '';
  hasPhotos: boolean = false;
  photoMovementPairs: Array<{ photo: string; movementImage: string; movementId: number; score: number|undefined }> = [];
  feedback: string = '';
  user$!: Observable<string>;

  constructor(
    private router: Router,
    private sessionService:SessionService,
    private childService: ChildService,
    private programService: ProgramService,
    private gameSessionService: GameSessionService,
  ) { }

  ngOnInit(): void {
    this.results = this.gameSessionService.getResults();
    this.user$ = this.sessionService.user$;

    if (!this.results) {
      this.router.navigate(['']);
      return;
    }
    this.child = this.childService.getChildWithId(this.results.childId);
    this.program = this.programService.getProgramWithId(this.results.programId);

    this.childFirstName = this.child ? this.child.firstName : 'Aventurier';
    this.programName = this.program ? this.program.name : 'Programme';

    // Vérifier s'il y a des photos
    this.hasPhotos = this.results.cameraPics && this.results.cameraPics.length > 0;

    // Si il y a des photos, créer les paires photo + image du mouvement
    if (this.hasPhotos && this.results.movementHistory) {
      this.createPhotoMovementPairs();
    }


  }

  createPhotoMovementPairs(): void {
    this.photoMovementPairs = [];
    if (!this.results || !this.results.cameraPics || !this.results.movementHistory) return;

    // Utiliser l'ordre de l'historique des mouvements
    this.results.movementHistory.forEach((movementId, index) => {
      //console.log('movementId:', movementId, 'found movement:', this.programService.getMovements().find(m => m.id === movementId), 'all movements:', this.programService.getMovements());
      if (index < this.results!.cameraPics!.length) {
        // Récupérer l'image du mouvement
        const movement = this.programService.getMovements().find(m => m.id === movementId);
        const movementImage = movement?.image || `assets/exercices/mvt_${movementId}.jpg`;

        const resultForThisMovement = this.results?.movementScores?.find((mResult: any) => mResult.movement.id === movementId);

        this.photoMovementPairs.push({
          photo: this.results!.cameraPics![index],
          movementImage: movementImage,
          movementId: movementId,
          score: resultForThisMovement?.score,
        });
      }
    });
  }

  goHome(): void {
    this.updateFeedback();
    this.gameSessionService.clearSession();
    this.router.navigate(['choose-child']);
  }
  goProgramPage(): void {
    this.updateFeedback();
    this.gameSessionService.clearSession();
    this.router.navigate([`game-movement/${this.child?.id}/${this.program?.id}`]);
  }

  goSettingPage(): void {
    this.updateFeedback();
    this.gameSessionService.clearSession();
    this.router.navigate([`program-edit/${this.program?.id}`]);
  }

  updateFeedback(): void {
    console.log(this.feedback);
    this.gameSessionService.getGameResults(this.results?.gameId!).subscribe((result) => {
      console.log(result?.id);
      this.gameSessionService.saveFeedback(result?.id!, this.feedback);
    })
  }

  adjustHeight(event: any): void {
    const textarea = event.target;
    textarea.style.height = 'auto';
    const borderHeight = textarea.offsetHeight - textarea.clientHeight;
    textarea.style.height = (textarea.scrollHeight + borderHeight) + 'px';
  }
}
