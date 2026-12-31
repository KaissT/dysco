import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { MovementResult } from '../models/movement-result.model';
import { env } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MovementResultService {
  private movementResults: MovementResult[] = [];
  private _movementResults$: BehaviorSubject<MovementResult[]> = new BehaviorSubject<MovementResult[]>(this.movementResults);
  public movementResults$: Observable<MovementResult[]> = this._movementResults$.asObservable();

  private url = `${env.serverUrl}/api/movements/results`;

  constructor(private http: HttpClient) {
    this.retrieveMovementResults();
  }

  retrieveMovementResults(): void {
    this.http.get<MovementResult[]>(this.url).subscribe((results) => {
      this.movementResults = results;
      this._movementResults$.next(this.movementResults);
    });
  }

  addMovementResult(result: MovementResult[], onSuccess?: (created: MovementResult[]) => void): void {
    this.http.post<MovementResult[]>(this.url, result).subscribe({
      next: (created) => {
        this.retrieveMovementResults();
        if (onSuccess) onSuccess(created);
      },
      error: (err) => {
        console.error('addMovementResult: error', err);
      }
    });
  }
}
