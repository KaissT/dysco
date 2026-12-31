import { Component, ElementRef, OnInit, QueryList, ViewChildren } from "@angular/core";
import { ChartConfiguration } from 'chart.js';
import { ChildService } from "../services/child.service";
import { Child } from "../models/child.model";
import { ActivatedRoute } from "@angular/router";
import { Game } from "../models/game.model";
import { Program } from "../models/program.model";
import { Disorder } from "../models/disorder.model";
import { MovementResult } from "../models/movement-result.model";
import { Movement } from "../models/movement.model";
import { GameService } from "../services/game.service";
import { GameDetailComponent } from "./game-detail/game-detail-component";


@Component({
  selector: 'app-stats-page',
  templateUrl: './stats-page.component.html',
  styleUrls: ['./stats-page.component.scss'],
}) export class StatsPageComponent implements OnInit {

  @ViewChildren('gameItem') gameItems!: QueryList<ElementRef>;
  @ViewChildren(GameDetailComponent) gameDetailComponents!: QueryList<GameDetailComponent>;

  public scoresData!: ChartConfiguration['data'];
  child: Child | undefined;
  nbGamesPlayed: number = 0;

  allGames: Game[] = [];

  lastProgram: Program | undefined;

  lastProgramGames: Game[] = [];

  programsPlayed: Program[] = [];

  averageScore: number = 0;
  accuracy: number = 0;

  selectedGame: Game | undefined;


  constructor(public childService: ChildService, private route: ActivatedRoute, public gameService: GameService) {
  }
  ngOnInit(): void {
    const id: number = Number(this.route.snapshot.paramMap.get('id'));
    this.childService.children$.subscribe(() => {
      this.child = this.childService.getChildWithId(id);
      if (this.child) {
        console.log('StatsPageComponent: child found', this.child);
        this.allGames = this.child.history ?? [];
        this.putLastData();
      }
    })
  }

  putLastData(): void {
    const mostRecentGame = this.allGames.sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })[0];

    this.putDataForProgram(mostRecentGame?.program)

    this.programsPlayed = this.allGames
      .map(game => game.program)
      .filter((program): program is Program => !!program)
      .filter((program, index, self) => {
        return self.findIndex(p => p && p.id === program.id) === index;
      });
  }

  putDataForProgram(program: Program | undefined) {
    this.lastProgram = program;

    if (!program) {
      this.lastProgramGames = [];
      this.averageScore = 0;
      this.accuracy = 0;
      return;
    }

    this.lastProgramGames = this.allGames
      .filter(game => game.program && game.program.id === program.id)
      .sort((a, b) => {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });

    this.averageScore = this.lastProgramGames.length > 0
      ? this.lastProgramGames.reduce((acc, game) => acc + game.score, 0) / this.lastProgramGames.length
      : 0;

    this.accuracy = this.lastProgramGames.length > 0
      ? Math.round(this.lastProgramGames
          .map(game => game.score / game.scoreMax)
          .reduce((acc, score) => acc + score, 0) / this.lastProgramGames.length * 100)
      : 0;
  }

  onChangeProgram(program: Program): void {
    this.putDataForProgram(program);
  }

  onGameClicked(game: Game): void {
    this.selectedGame = game;

    const index = this.lastProgramGames.findIndex(g => g.id === game.id);

    if (index == -1) {
      return;
    }
    const target = this.gameItems.toArray()[index];
    target.nativeElement.scrollIntoView({ behavior: 'smooth' });
    
    const detailComp = this.gameDetailComponents.toArray()[index];
    if (detailComp) {
      detailComp.expanded = true;
    }
  }

}
