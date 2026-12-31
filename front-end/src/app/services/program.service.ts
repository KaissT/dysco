import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Program } from '../models/program.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { Disorder } from '../models/disorder.model';
import { Movement } from '../models/movement.model';
import { PROGRAM_MOCKS } from '../mocks/program.mock';
import { env } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})

export class ProgramService {
  private movementsUrl = `${env.serverUrl}/api/movements`;
  private programsUrl = `${env.serverUrl}/api/programs`;

  //private programs: Program[] = [];
  private programs: Program[] = [];
  private _programs$: BehaviorSubject<Program[]> = new BehaviorSubject<Program[]>(this.programs);
  public programs$: Observable<Program[]> = this._programs$.asObservable();


  private movements: Movement[] = [];
  private _movements$: BehaviorSubject<Movement[]> = new BehaviorSubject<Movement[]>(this.movements);
  public movements$: Observable<Movement[]> = this._movements$.asObservable();

  constructor(private http: HttpClient) {
    this.retrievePrograms();
    this.loadMovements();
  }

  retrievePrograms(): void {
    this.http.get<Program[]>(this.programsUrl).subscribe({
      next: (programs) => {
        this.programs = programs;
        this._programs$.next(this.programs);
      },
      error: (err) => console.error('Erreur lors du chargement des programmes:', err)
    });
  }

  // [GET] / - Récup tous les Mouvements
  loadMovements() {
    this.http.get<Movement[]>(this.movementsUrl).subscribe({
      next: (data) => {
        this.movements = data;
        this._movements$.next(this.movements);
      },
      error: (err) => console.error('Erreur lors du chargement des mouvements:', err)
    });
  }

  // [POST] / - Ajouter un Mouvement
  addMovement(movement: Movement, onSuccess?: (created: Movement) => void) {
    this.http.post<Movement>(this.movementsUrl, movement).subscribe({
      next: (created) => {
        this.movements = [...this.movements, created];
        this._movements$.next(this.movements);
        if (onSuccess) onSuccess(created);
      },
      error: (err) => console.error('Erreur lors de la création:', err)
    });
  }

  // [DELETE] /:movementId - Supp un Mouvement
  deleteMovementBackend(movementId: number) {
    this.http.delete(`${this.movementsUrl}/${movementId}`).subscribe({
      next: () => {
        this.movements = this.movements.filter(m => m.id !== movementId);
        this._movements$.next([...this.movements]);
      },
      error: (err) => console.error('Erreur lors de la suppression:', err)
    });
  }

  // [PUT] /:movementId - Modif un Mouvement
  updateMovementBackend(movementId: number, changes: Partial<Movement>) {
    this.http.put<Movement>(`${this.movementsUrl}/${movementId}`, changes).subscribe({
      next: (updated) => {
        const index = this.movements.findIndex(m => m.id === movementId);
        if (index !== -1) {
          this.movements[index] = updated;
          this._movements$.next([...this.movements]);
        }
      },
      error: (err) => console.error('Erreur lors de la modification:', err)
    });
  }

  addProgram(pgm: Program, onSuccess?: (created: Program) => void) {
    this.http.post<Program>(this.programsUrl, pgm).subscribe({
      next: (created) => {
        this.retrievePrograms();
        if (onSuccess) onSuccess(created);
      },
      error: (err) => console.error('Erreur lors de la création du programme:', err)
    });
  }

  cloneProgram(programToClone: Program, ownerChildId: number): Observable<Program> {
    const cloned = {
      ...programToClone,
      id: 0,
      ownerChildId,
      name: `${programToClone.name} (copie)`,
      targets: [...(programToClone.targets ?? [])],
      movements: [...(programToClone.movements ?? [])],
    };
    return this.http.post<Program>(this.programsUrl, cloned);
  }

  updateProgram(pgm: Program) {
    this.http.put<Program>(`${this.programsUrl}/${pgm.id}`, pgm).subscribe({
      next: () => this.retrievePrograms(),
      error: (err) => console.error('Erreur lors de la mise à jour du programme:', err)
    });
  }

  deleteProgram(pgm: Program) {
    this.http.delete(`${this.programsUrl}/${pgm.id}`).subscribe({
      next: () => this.retrievePrograms(),
      error: (err) => console.error('Erreur lors de la suppression du programme:', err)
    });
  }

  getProgramWithId(id: number): Program | undefined {
    return this.programs.find(pgm => pgm.id === id);
  }

  getProgramWithMovements(id: number): Program | undefined {
    const program = this.programs.find(p => p.id === id);
    if (!program) return undefined;
    return {
      ...program,
      movements: (program.movements ?? [])
        .map((m: any) => typeof m === 'object' && m !== null ? m : this.movements.find(mv => mv.id === m))
        .filter((m: any): m is Movement => m !== undefined)
    };
  }

  getProgamTargets(id: number): Disorder[] | undefined {
    return this.getProgramWithId(id)?.targets;
  }

  getProgramsWithDisorders(disorders: number[], childId?: number): Program[] {
    if (!disorders?.length) return [];
    const wantedIds = new Set(disorders);
    //console.log('wantedIds:', wantedIds);
    //console.log('all programs:', this.programs.map(p => ({ id: p.id, name: p.name, targets: p.targets, ownerChildId: p.ownerChildId })));

    return this.programs
      .filter(program => program.ownerChildId == null || program.ownerChildId === childId)
      .filter(program =>
        program.targets?.some(target => {
          const id = typeof target === 'object' ? target.id : target;
          //console.log('checking target:', id, 'hidden:', (target as any)?.hidden, 'match:', wantedIds.has(id));
          return id === -1 || wantedIds.has(id);
        })
      );
  }

  getprogramMovements(id: number): Movement[] | undefined {
    return this.programs.find(p => p.id === id)?.movements;
  }

  getProgramDefaultTime(id: number): number | undefined {
    return this.getProgramWithId(id)?.defaultTime;
  }

  getMovements(): Movement[] {
    return this.movements;
  }
}
