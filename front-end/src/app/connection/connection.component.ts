import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '../services/session.service';
@Component({
  selector: 'app-connection',
  templateUrl: './connection.component.html',
  styleUrls: ['./connection.component.scss']
})
export class ConnectionComponent implements OnInit {
  constructor(private router: Router,private sessionService:SessionService) {

  }

  ngOnInit(): void {

  }
  connectErgo(): void {
    this.sessionService.setUser('Ergo');
    this.router.navigate(['choose-child']);
  }
  connectEnfant(): void {
    this.sessionService.setUser('Enfant');
    this.router.navigate(['choose-child']);
  }
}
