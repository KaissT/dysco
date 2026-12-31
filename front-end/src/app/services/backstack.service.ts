import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ChildService } from './child.service';

@Injectable({ providedIn: 'root' })
export class BackStackService {
  private stack: string[] = JSON.parse(sessionStorage.getItem('backstack') ?? '[]');

  constructor(private router: Router, private childService: ChildService) {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.push(e.urlAfterRedirects));
  }

  private persist() {
    sessionStorage.setItem('backstack', JSON.stringify(this.stack));
  }

  private isIgnored(url: string) {
    return url?.startsWith('/game-movement/');
  }

  canGoBack() {
    return this.stack.length > 1;
  }

  push(url: string) {
    if (url && !this.isIgnored(url) && this.stack.at(-1) !== url) {
      this.stack.push(url);
      this.persist();
    }
  }
  
  private resolveUrl(url: string): string {
    if (url === '/child-edit/new') {
      const activeChild = this.childService.getActiveChild();
      if (activeChild?.id) {
        return `/child-edit/${activeChild.id}`;
      }
    }
    return url;
  }

  back(defaultUrl = '/') {
    this.stack.pop();
    const prev = this.stack.pop();
    this.persist();
    this.router.navigateByUrl(this.resolveUrl(prev ?? defaultUrl));
  }

  clear() {
    this.stack = [];
    this.persist();
  }
}