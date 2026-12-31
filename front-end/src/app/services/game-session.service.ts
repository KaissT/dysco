import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovementResult } from '../models/movement-result.model';
import { env } from 'src/environments/environment';



export interface GameResults {
  score: number;
  movementsCompleted: number;
  totalMovements: number;
  cameraPics: string[];
  movementPics: string[]
  childId: number;
  programId: number;
  movementHistory?: number[];
  movementScores?: MovementResult[];
  gameId?: number;
  movementPicsId?: number[];
  feedback?: string;
  id?: number;
}

@Injectable({
  providedIn: 'root'
})

export class GameSessionService {
  private currentCameraPics: string[] = [];
  private currentMovementPics: string[] = [];
  private finalResults: GameResults | null = null;

  private gameId: number | undefined;

  private url = `${env.serverUrl}/api/game-session-result`

  constructor(private http: HttpClient) { }

  addPhoto(photoBase64: string) {
    this.currentCameraPics.push(photoBase64);
  }
  addMovement(photoBase64: string) {
    this.currentMovementPics.push(photoBase64);
  }

  saveResults(results: GameResults, gameId: number | undefined) {
    this.finalResults = {
      ...results,
      gameId: gameId,
      movementPicsId: results.movementHistory,
      cameraPics: [...this.currentCameraPics],
      movementPics: [...this.currentMovementPics]
    };
    this.gameId = gameId;
    console.log(this.finalResults, this.gameId);
    this.http.post<GameResults>(this.url, this.finalResults).subscribe();
  }

  getResults(): GameResults | null {
    return this.finalResults;
  }

  clearSession() {
    this.currentCameraPics = [];
    this.currentMovementPics = [];
    this.finalResults = null;
  }

  getGameId(): number | undefined {
    return this.gameId;
  }

  getGameResults(gameId: number): Observable<GameResults | null> {
    return this.http.get<GameResults | null>(`${this.url}/${gameId}`);
  }

  saveFeedback(id: number, feedback: string) {
    this.http.put(`${this.url}/${id}`, { feedback }).subscribe();
  }

}
