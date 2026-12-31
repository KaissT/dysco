import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class SessionService {
  private _user$ = new BehaviorSubject<string>('User');
  public user$ = this._user$.asObservable();

  setUser(role: string) {
    this._user$.next(role);
  }
}