import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '../services/session.service';
import { Observable } from 'rxjs';
import { Location } from '@angular/common';
import {GameSessionService} from "../services/game-session.service";
import {BackStackService} from "../services/backstack.service";
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  @Input({ required: true })
  title!: string;

  user$!: Observable<string>;

  constructor(
    private location:Location ,
    private router: Router,
    private sessionService:SessionService,
    private backstackService : BackStackService
    ) {
  }

  ngOnInit() {
    this.user$ = this.sessionService.user$;
  }

  canGoBack(): boolean {
    return this.backstackService.canGoBack();
  }

  goBack() {
    this.backstackService.back()
  }

}
