import { Injectable } from '@angular/core';
import { Child } from '../models/child.model';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { Disorder } from '../models/disorder.model';
import { Game } from '../models/game.model';
import { HttpClient } from '@angular/common/http';
import { ProgramService } from './program.service';
import { GameService } from './game.service';
import { MovementResultService } from './movement-result.service';
import { env } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ChildService {
  private children: Child[] = [];

  private _children$: BehaviorSubject<Child[]> = new BehaviorSubject(this.children);
  public children$: Observable<Child[]> = this._children$.asObservable();
  public activeChild$: BehaviorSubject<Child | null> = new BehaviorSubject<Child | null>(null);
  private childUrl = `${env.serverUrl}/api/child`
  private historyPath = "playedGames"

  maxId: number = this.children.length > 0 ? this.children[this.children.length - 1].id : 0;

  constructor(
    private http: HttpClient,
    public programService: ProgramService,
    public gameService: GameService,
    public movementResultService: MovementResultService
  ) {
    this.retrieveChildren();
  }

  retrieveChildren(): void {
    console.log(this.childUrl);
    combineLatest([
      this.http.get<Child[]>(this.childUrl),
      this.programService.programs$,
      this.gameService.games$,
      this.movementResultService.movementResults$,
      this.programService.movements$
    ]).subscribe({
      next: ([children, programs, games, movementResults, movements]) => {
        this.children = children.map(child => ({
          ...child,
          programs: (child.programs || [])
            .map((p: any) => typeof p === 'object' ? p : programs.find(prog => prog.id === p))
            .filter((p: any) => p !== undefined),
          history: (child.history || [])
            .map((gameRef: any) => {
              let game = typeof gameRef === 'object' ? gameRef : games.find(g => g.id === gameRef);
              if (!game) return undefined;
              return {
                ...game,
                program: typeof game.program === 'object' ? game.program : programs.find(p => p.id === (game as any).programId),
                movementResults: (game.movementResults || [])
                  .map((resId: any) => {
                    const res = typeof resId === 'object' ? resId : movementResults.find(r => r.id === resId);
                    if (!res) return undefined;
                    const mvt = typeof res.movement === 'object' ? res.movement : movements.find(m => m.id === res.movementId);
                    return {
                      ...res,
                      movement: mvt
                    };
                  })
                  .filter((r: any) => r !== undefined && r.movement !== undefined)
              };
            })
            .filter((g: any) => g !== undefined),
        }));

        this._children$.next(this.children);
      },
      error: (err) => {
        console.error('Error retrieving children:', err);
      }
    });
  }

  addChild(child: Child, callback?: (created: Child) => void): void {
    this.http.post<Child>(this.childUrl, this.convertChildToPayload(child))
      .subscribe(created => {
        callback?.(created);
        this.retrieveChildren();
      });
  }


  deleteChild(child: Child) {
    const urlWithId = this.childUrl + '/' + child.id;
    this.http.delete<Child>(urlWithId).subscribe(() => this.retrieveChildren());
  }

  getChildWithId(id: number): Child | undefined {
    //console.log('get child by id front', id)
    return this.children.find(child => child.id === id);
  }
  getChildrenWithName(pseudo: string, fName?: string): Child[] {
    if (fName == null) return this.children.filter(child => child.pseudo === pseudo);
    return this.children.filter(child => child.pseudo === pseudo && child.firstName === fName);
  }

  getChildDisorders(id: number): number[] | undefined {
    return this.getChildWithId(id)?.disorders;
  }

  updateChild(id: number, child: Child) {
    const urlWithId = this.childUrl + '/' + id;
    this.http.put(urlWithId, this.convertChildToPayload(child)).subscribe(() => this.retrieveChildren());
  }

  private convertChildToPayload(child: Child): any {
    return {
      ...child,
      programs: (child.programs || []).map(p => typeof p === 'object' ? p.id : p),
      history: (child.history || []).map(g => typeof g === 'object' ? g.id : g)
    };
  }

  setActiveChild(child: Child | null): void {
    this.activeChild$.next(child);
  }

  getActiveChild(): Child | null {
    return this.activeChild$.getValue();
  }

  getChildPhoto(id: number): string {
    const tmpChild = this.getChildWithId(id);
    if (tmpChild == undefined || tmpChild.photo == null) return '../assets/portraits/default.png';
    return tmpChild.photo;
  }

  getChildTime(id: number): number | undefined {
    return this.getChildWithId(id)?.timePerExercice;
  }
}
