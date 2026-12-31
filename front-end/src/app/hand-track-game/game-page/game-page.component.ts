import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from "@angular/core";
import { ChildService } from "src/app/services/child.service";
import { Child } from "src/app/models/child.model";
import { Game } from "src/app/models/game.model";
import { PROGRAM_MOCKS } from "src/app/mocks/program.mock";
import { Program } from "src/app/models/program.model";
import { ActivatedRoute } from "@angular/router";
import { GameService } from "src/app/services/game.service";

@Component({
  selector: 'app-game-page',
  templateUrl: './game-page.component.html',
  styleUrls: ['./game-page.component.scss']
})
export class GamePageComponent implements OnInit, AfterViewInit, OnDestroy {
  score: number = 0;

  timeOptions: number[] = [15, 30, 45, 60, 120, 180, 300];
  timeLabels: string[] = ['15s', '30s', '45s', '1m', '2m', '3m', '5m'];
  selectedTimeIndex: number = 1;

  get selectedTime(): number {
    return this.timeOptions[this.selectedTimeIndex];
  }

  selectedFingers: number = 3;
  gameMode: 'classic' | 'bounce' = 'classic';
  bubbleRadius: number = 50;
  bubbleSpeed: number = 5;
  start: boolean = false;
  currentChild: Child | null = null;
  currentProgram: Program = PROGRAM_MOCKS[0];
  timer: number | null = null;
  timerInterval: any;

  nbBubbles: number = 0;

  @ViewChild('sizePreviewCanvas') sizePreviewCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('speedPreviewCanvas') speedPreviewCanvas!: ElementRef<HTMLCanvasElement>;

  private bubbleImg = new Image();
  private speedPreviewX = 0;
  private animationFrameId: number | null = null;

  constructor(public childService: ChildService, private route: ActivatedRoute, public gameService: GameService) {


    this.bubbleImg.src = 'assets/exercices/bulle.png';
  }

  ngOnInit(): void {
    const id: number = Number(this.route.snapshot.paramMap.get('childId'));
    this.childService.children$.subscribe(() => {
      this.currentChild = this.childService.getChildWithId(id) ?? null;
    });
  }

  ngAfterViewInit(): void {
    this.bubbleImg.onload = () => {
      setTimeout(() => this.drawSizePreview(), 50);
    };
    if (this.bubbleImg.complete) {
      setTimeout(() => this.drawSizePreview(), 50);
    }
    this.startSpeedPreviewLoop();
  }

  ngOnDestroy(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.stopGame();
  }

  getScore(score: number): void {
    this.score = score;
  }

  getNbBubbles(nbBubbles: number): void {
    this.nbBubbles = nbBubbles;
    if (!this.start && nbBubbles > 0) {
      this.endGame();
    }
  }

  public startingCounter: number = 5;
  public removeConfig: boolean = false;

  startGame(): void {
    if (this.selectedTime !== null) {
      this.removeConfig = true;
      const countdown = setInterval(() => {
        this.startingCounter--;
        if (this.startingCounter === 0) {
          clearInterval(countdown);
          this.start = true;
          this.score = 0;
          this.timer = this.selectedTime;
          this.startTimer();
        }
      }, 1000);
    } else {
      alert("Veuillez d'abord choisir un temps !");
    }
  }

  startTimer(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    this.timerInterval = setInterval(() => {
      if (this.timer !== null && this.timer > 0) {
        this.timer--;
        if (this.timer === 0) {
          clearInterval(this.timerInterval);
          this.timerInterval = null;
          this.start = false;
          this.startingCounter = 5;
          this.removeConfig = false;
        }
      }
    }, 1000);
  }

  stopGame(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.startingCounter = 5;
    this.removeConfig = false;
    this.start = false;
    this.timer = null;
  }

  endGame(): void {
    if (!this.currentChild) {
      console.error("Impossible de sauvegarder la partie : aucun enfant sélectionné.");
      return;
    }

    const partie: Game = {
      program: this.currentProgram,
      date: new Date(),
      score: this.score,
      scoreMax: this.nbBubbles * 10,
      timer: this.selectedTime ?? 0,
      movementResults: [],
    };

    const finalizeSave = (game: Game) => {
      if (!this.currentChild) return;
      this.currentChild.history = [...(this.currentChild.history ?? []), game];
      this.childService.updateChild(this.currentChild.id, this.currentChild);
    };

    this.gameService.addGame(partie, (created) => finalizeSave(created))
  }

  onRadiusChange(): void {
    this.drawSizePreview();
  }

  drawSizePreview(): void {
    if (!this.sizePreviewCanvas || !this.bubbleImg.complete) return;
    const canvas = this.sizePreviewCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (canvas.clientWidth > 0 && canvas.width !== canvas.clientWidth) {
      canvas.width = canvas.clientWidth;
    }
    if (canvas.clientHeight > 0 && canvas.height !== canvas.clientHeight) {
      canvas.height = canvas.clientHeight;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = this.bubbleRadius;

    ctx.drawImage(this.bubbleImg, cx - r, cy - r, r * 2, r * 2);
  }

  startSpeedPreviewLoop(): void {
    const loop = () => {
      if (!this.start) {
        this.drawSpeedPreview();
        this.drawSizePreview();
      }
      this.animationFrameId = requestAnimationFrame(loop);
    };
    this.animationFrameId = requestAnimationFrame(loop);
  }

  drawSpeedPreview(): void {
    if (!this.speedPreviewCanvas || !this.bubbleImg.complete) return;
    const canvas = this.speedPreviewCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (canvas.clientWidth > 0 && canvas.width !== canvas.clientWidth) {
      canvas.width = canvas.clientWidth;
    }
    if (canvas.clientHeight > 0 && canvas.height !== canvas.clientHeight) {
      canvas.height = canvas.clientHeight;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const r = 15;
    this.speedPreviewX += this.bubbleSpeed * 0.5; // Echelle pour que ce ne soit pas trop rapide visuellement
    if (this.speedPreviewX - r > canvas.width) {
      this.speedPreviewX = -r;
    }

    const cy = canvas.height / 2;
    ctx.drawImage(this.bubbleImg, this.speedPreviewX - r, cy - r, r * 2, r * 2);
  }
  public startingText: string = 'En attente de la caméra'
  onCameraLoaded() {
    this.startingText = 'Commencer le jeu'
  }
}
