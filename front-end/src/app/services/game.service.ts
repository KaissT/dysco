import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { Game } from '../models/game.model';
import { env } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class GameService {
  private url = `${env.serverUrl}/api/child`;
  private urlGames = `${env.serverUrl}/api/games`;

  private games: Game[] = [];
  private _games$: BehaviorSubject<Game[]> = new BehaviorSubject<Game[]>(this.games);
  public games$: Observable<Game[]> = this._games$.asObservable();

  constructor(private http: HttpClient) {
    this.retrieveGames();
  }

  retrieveGames(): void {
    this.http.get<Game[]>(this.urlGames).subscribe((games) => {
      this.games = games;
      this._games$.next(this.games);
    });
  }

  getGamesByChild(childId: number): Observable<Game[]> {
    console.log('getGamesByChild: starting request for childId', childId);
    return this.http.get<Game[]>(`${this.url}/${childId}/playedGames`).pipe(
      tap((games) => console.log('getGamesByChild: received games for childId', childId, games))
    );
  }

  addGame(game: Game, onSuccess?: (created: Game) => void): void {
    this.http.post<Game>(this.urlGames, game).subscribe({
      next: (created) => {
        this.retrieveGames();
        if (onSuccess) onSuccess(created);
      },
      error: (err) => {
        console.error('addGame: error', err);
      }
    });
  }
}
