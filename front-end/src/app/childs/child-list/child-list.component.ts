import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import { Child } from "../../models/child.model"
import { ChildService } from "src/app/services/child.service";
import { Router } from "@angular/router";
import { SessionService } from "src/app/services/session.service";
import { Observable } from "rxjs";

@Component({
  selector: 'app-child-list',
  templateUrl: './child-list.component.html',
  styleUrls: ['./child-list.component.scss']
}) export class ChildListComponent implements OnInit {
  children: Child[] = [];
  constructor(public childService: ChildService, private router: Router,private sessionService : SessionService) {}
  user$: Observable<string> = this.sessionService.user$;

  ngOnInit(): void {
    this.childService.children$.subscribe((children) => {
      this.children = children;
    })
  }

  onAddChild() : void{
    this.router.navigate(['child-edit','new']);
  }

  onChildEdited(child: Child): void {
    this.router.navigate(['child-edit', child.id]);
  }

  onChildSelected(child: Child): void {
    this.childService.setActiveChild(child);
    this.router.navigate(['program-select', child.id]);
  }
  onChildStat(child: Child): void {
    this.router.navigate(['child-stat', child.id]);
  }
}
