import { Injectable } from '@angular/core';
import { Disorder } from '../models/disorder.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators'
import { HttpClient } from '@angular/common/http';
import { env } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DisorderService {
  constructor(private http: HttpClient) {
    this.retrieveDisorders();
  }

  private disorders: Disorder[] = [];
  private _disorders$: BehaviorSubject<Disorder[]> = new BehaviorSubject(this.disorders);
  public disorders$: Observable<Disorder[]> = this._disorders$.asObservable();
  private disorderUrl = `${env.serverUrl}/api/disorders`;

  public visibleDisorders$: Observable<Disorder[]> = this._disorders$.pipe(
    map(disorders => disorders.filter(d => !d.hidden))
  );

  retrieveDisorders(): void {
    this.http.get<Disorder[]>(this.disorderUrl).subscribe({
        next: (disorders) => {
            this.disorders = disorders;
            this._disorders$.next(this.disorders);
        },
        error: (err) => console.error('Erreur lors du chargement des désordres:', err)
    });
  }

  addDisorder(name: string) {
    const alreadyExists = this.disorders.some(d => d.name === name);
    if (alreadyExists) return;
    
    this.http.post<Disorder>(this.disorderUrl, { name }).subscribe({
        next: () => this.retrieveDisorders(),
        error: (err) => console.error('Erreur lors de l\'ajout du désordre:', err)
    });
}

  removeDisorder(disorderId: number) {
    const pathWithId = `${this.disorderUrl}/${disorderId}`;
    this.http.delete(pathWithId).subscribe({
        next: () => this.retrieveDisorders(),
        error: (err) => console.error('Erreur lors de la suppression du désordre:', err)
    });
  }


}
