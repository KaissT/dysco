import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { Observable } from "rxjs";
import { Child } from "src/app/models/child.model";
import { SessionService } from "src/app/services/session.service";
import { ChildService } from "src/app/services/child.service";

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.scss'],
}) export class ChildComponent implements OnInit {
  @Input()
  child: Child | undefined;

  @Output()
  childEdited: EventEmitter<Child> = new EventEmitter<Child>();
  @Output()
  childSelected: EventEmitter<Child> = new EventEmitter<Child>();
  @Output()
  childStat: EventEmitter<Child> = new EventEmitter<Child>();

  constructor(private sessionService : SessionService, private childService : ChildService){}

  user$: Observable<string> = this.sessionService.user$;

  ngOnInit(): void {}

  editChild(): void {
    if (this.child) {
      this.childEdited.emit(this.child);
    }
  }

  statChild(): void {
    if (this.child) {
      this.childStat.emit(this.child);
    }
  }
  
  selectChild(): void {
    if (this.child) {
      this.childSelected.emit(this.child);
    }
  }

  deleteChild(): void {
    if (!this.child) return;
    const confirmed = confirm(`Supprimer le profil de ${this.child.firstName} ? Cette action est irréversible.`);
    if (confirmed) this.childService.deleteChild(this.child);
  }
}
