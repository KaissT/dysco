import { Component, EventEmitter, OnDestroy, OnInit, Output, Input } from '@angular/core';
import { FeedbackService } from "../../services/feedback.service";
import { ProgramService } from "../../services/program.service";
import { Program } from "../../models/program.model";
import { Router } from "@angular/router";
import { GameResults, GameSessionService } from "../../services/game-session.service";
import { ChildService } from "../../services/child.service";
import { MovementResult } from "../../models/movement-result.model";
import { Game } from "../../models/game.model";
import { GameService } from "../../services/game.service";
import { MovementResultService } from "../../services/movement-result.service";

@Component({
  selector: 'app-game-movement-scoring',
  templateUrl: './game-movement-scoring.component.html',
  styleUrl: './game-movement-scoring.component.scss'
})

export class GameMovementScoringComponent implements OnInit, OnDestroy {
  @Output() timerEnded = new EventEmitter<void>();
  @Output() nextMovementRequested = new EventEmitter<void>();
  @Output() photoRequested = new EventEmitter<void>();

  @Input() programId!: number;
  @Input() childId!: number;

  public score: number = 0;
  public numberOfExercisesCompleted: number = 0;
  public movementResults: MovementResult[] = [];

  program?: Program;
  public totalNumberOfMovementsToDo: number = 20;

  public TOTAL_MOVEMENTS: number = 42;    // Nombre total des exercices disponibles
  public movementPath!: string;
  public movementNumber!: number;

  public defaultTime!: number;
  public seconds!: number;
  public timerInterval: any;

  public isRoundFinished: boolean = false;

  // Historique et gestion des mouvements
  private movementHistory: number[] = [];
  private availableMovements: number[] = [];

  // Gestion de la photo
  public photoTaken: boolean = false;

  public isProgramStarted: boolean = false;

  ngOnInit() {
    this.defaultTime = this.childService.getChildTime(this.childId) || 15;
    this.program = this.programService.getProgramWithMovements(this.programId);
    this.seconds = this.defaultTime;
    this.gameSessionService.clearSession();

    this.totalNumberOfMovementsToDo = this.program?.movements?.length || this.totalNumberOfMovementsToDo;
    this.changeMovement();
  }
  ngOnDestroy() {
    this.stopTimer();
  }

  constructor(
    private feedbackService: FeedbackService,
    private childService: ChildService,
    private programService: ProgramService,
    private router: Router,
    private gameSessionService: GameSessionService,
    private gameService: GameService,
    private movementResultService: MovementResultService,
  ) {
  }

  // SCORE
  scoreMovement(points: number) {
    // Ne pas accepter la notation si la photo n'a pas été prise
    if (!this.photoTaken) {
      console.log(`Impossible de noter: la photo n'a pas été prise`);
      return;
    }

    this.score += points;
    this.numberOfExercisesCompleted++;

    const currentProgram = this.programService.getProgramWithId(this.programId);
    const movement = currentProgram?.movements?.find(m => m.id === this.movementNumber) || {
      id: this.movementNumber,
      name: `Mouvement ${this.movementNumber}`,
      image: this.movementPath
    };

    this.movementResults.push({
      movement: movement,
      score: points
    });

    if (points == 1) {

      console.log(`Ajout de ${points} point, bravo! Mouvement ${this.movementNumber} complété.`)
    } else {
      console.log(`Ajout de ${points} points, bravo! Mouvement ${this.movementNumber} complété.`)
    }

    // Vérifier si le nombre de mouvements requis est atteint
    if (this.numberOfExercisesCompleted >= this.totalNumberOfMovementsToDo) {
      console.log(`Nombre de mouvements atteint: ${this.numberOfExercisesCompleted}/${this.totalNumberOfMovementsToDo}`);
      this.endProgram();
      return;
    }

    this.nextAction(points);
  }

  // IMAGE
  changeMovement() {
    this.isRoundFinished = false;

    if (this.availableMovements.length === 0) {
      this.initializeAvailableMovements();
    }

    if (!this.availableMovements.length) return;

    const randomIndex = Math.floor(Math.random() * this.availableMovements.length);
    const nextId = this.availableMovements[randomIndex];
    this.availableMovements.splice(randomIndex, 1);
    this.movementHistory.push(nextId);
    this.movementNumber = nextId;

    const movement = this.programService.getMovements().find(m => m.id === nextId) || this.program?.movements?.find((m: any) => (typeof m === 'object' ? m.id : m) === nextId);
    this.movementPath = movement?.image || '';
    console.log(`Mouvement: ${movement?.name}, id: ${nextId}`);
  }

  // Initialiser la liste des mouvements disponibles de manière aléatoire
  private initializeAvailableMovements() {
    this.availableMovements = [];

    if (this.program?.movements?.length) {
      this.program.movements.forEach((m: any) => {
        const id = typeof m === 'object' ? m.id : m;
        if (id) this.availableMovements.push(id);
      });
    }

    // shuffle
    for (let i = this.availableMovements.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.availableMovements[i], this.availableMovements[j]] = [this.availableMovements[j], this.availableMovements[i]];
    }
    console.log(`Mouvements disponibles: ${this.availableMovements.length} - ${this.availableMovements.join(', ')}`);
  }

  // TIMER
  startTimer() {
    this.timerInterval = setInterval(() => {
      if (this.seconds > 0) this.seconds--;
      if (this.seconds === 0 && !this.photoTaken) {
        // Le temps est écoulé et aucune photo n'a été prise
        this.isRoundFinished = true;
        this.stopTimer();
        console.log("Le temps est écoulé pour le mouvement " + this.movementNumber.toString() + " !");
        this.timerEnded.emit(); // Envoie un message "le temps ezt écoulé"
        this.photoTaken = true; // Empêche de prendre une photo après la fin du temps
      }
    }, 1000);

  }
  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }
  resetTimer() {
    this.seconds = this.defaultTime;
    this.stopTimer();
    this.startTimer();
  }
  setNullTimer() {
    this.seconds = 0;
  }

  // ACTIONS
  takePhoto() {
    // Arrêter le timer
    this.stopTimer();
    this.isRoundFinished = true;
    this.photoTaken = true;
    console.log(`Photo prise pour le mouvement ${this.movementNumber}`);
    // Émettre l'événement pour que la caméra prenne une photo
    this.photoRequested.emit();
  }

  async nextAction(points: number = 0) {
    this.isRoundFinished = false;
    this.photoTaken = false;

    let messages: string[] = [];
    if (points >= 5) {
      messages = [
        "Parfait ! Quel talent !",
        "Incroyable ! Tu es un champion !",
        "Magnifique ! Rien à dire !",
        "Excellente exécution !"
      ];
    } else if (points === 4) {
      messages = [
        "Super ! Continue comme ça !",
        "Très bien ! Tu es sur la bonne voie !",
        "Bravo ! C'est presque parfait !",
        "Génial ! Mouvement très bien maîtrisé !"
      ];
    } else if (points === 3) {
      messages = [
        "Bien joué ! C'est un bon mouvement !",
        "C'est un bon début ! On continue !",
        "Pas mal du tout !",
        "Tu as la bonne technique !"
      ];
    } else if (points === 2) {
      messages = [
        "Il y a de l'idée ! On s'accroche !",
        "C'est pas mal, encore un petit effort !",
        "Tu t'améliores, continue !",
        "Courage ! Tu vas y arriver !"
      ];
    } else {
      messages = [
        "Dommage... Essaie encore !",
        "Ce n'est pas grave, on recommence !",
        "Ne te décourage pas, la prochaine sera la bonne !",
        "Allez, on se concentre et on réessaie !"
      ];
    }

    const message = messages[Math.floor(Math.random() * messages.length)];

    await this.feedbackService.show(message);
    this.nextMovementRequested.emit(); // Signal pour relancer la caméra
    this.changeMovement();
    this.resetTimer();
  }
  endExercise() {
    if (!this.isRoundFinished) {
      this.isRoundFinished = true;
      this.stopTimer();
      this.setNullTimer();
      this.timerEnded.emit();
    }
  }
  endProgram() {
    this.stopTimer();
    this.setNullTimer();

    const finalData: GameResults = {
      score: this.score,
      movementsCompleted: this.numberOfExercisesCompleted,
      totalMovements: this.totalNumberOfMovementsToDo,
      cameraPics: [],
      movementPics: [],
      childId: this.childId,
      programId: this.programId,
      movementHistory: this.movementHistory,
      movementScores: this.movementResults,
    };



    const currentChild = this.childService.getChildWithId(this.childId);
    const currentProgram = this.programService.getProgramWithId(this.programId);


    if (currentChild && currentProgram) {
      const game: Game = {
        id: 0,
        program: currentProgram,
        date: new Date(),
        score: this.score,
        scoreMax: this.totalNumberOfMovementsToDo * 5,
        timer: 0,
        movementResults: []
      };
      this.movementResultService.addMovementResult(this.movementResults, (createdMovementResults) => {
        game.movementResults = createdMovementResults;
        this.gameService.addGame(game, (createdGame) => {
          if (!currentChild) return;
          const newHistory = [...(currentChild.history ?? [])];
          if (!newHistory.some(h => h.id === createdGame.id)) {
            newHistory.push(createdGame);
          }
          currentChild.history = newHistory;

          this.childService.updateChild(currentChild.id, currentChild);
          this.gameSessionService.saveResults(finalData, createdGame.id);
          this.router.navigate(['game-score-screen']);
        });
      });
    } else {
      this.gameSessionService.saveResults(finalData, undefined);
      this.router.navigate(['game-score-screen']);
    }
  }
  public startingCounter: number = 3;
  public startingText : string = 'Démarrer';

  startProgram() {
    this.startingText = `${this.startingCounter}s`;
    const countdown = setInterval(() => {
      this.startingCounter--;
      this.startingText = `${this.startingCounter}s`;

      if (this.startingCounter === 0) {
        clearInterval(countdown);
        this.isProgramStarted = true;
        this.startTimer();
      }
    }, 1000);
  }
}
