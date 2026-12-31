import { Component, Input, EventEmitter, Output, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { Program } from "../../models/program.model";
import { SessionService } from "src/app/services/session.service";
import { Observable } from "rxjs";
import { ProgramService } from "src/app/services/program.service";

@Component({
  selector: 'app-program',
  templateUrl: './programs.component.html',
  styleUrls: ['./programs.component.scss']
}) export class ProgramsComponent implements OnInit {
  @Input()
  program: Program | undefined

  @Input()
  childId?: number;

  @Output()
  childEdited: EventEmitter<Program> = new EventEmitter<Program>();
  @Output()
  programSelected: EventEmitter<Program> = new EventEmitter<Program>();
  @Output() 
  programRemoved: EventEmitter<Program> = new EventEmitter<Program>();

  constructor(
    private router: Router,
    private sessionService: SessionService,
    private programService: ProgramService,
  ) {}

  user$: Observable<string> = this.sessionService.user$;

  ngOnInit(): void {

  }

  editProgram(): void {
    if (this.program) {
      this.router.navigate(['program-edit', this.program.id]);
    }
  }

  selectProgram(): void {
    if (this.program) {
      this.programSelected.emit(this.program);
    }
  }

  cloneProgram(): void {
    if (!this.program || this.childId == null) return;
    this.programService.cloneProgram(this.program, this.childId).subscribe({
        next: (cloned) => {
            this.programService.retrievePrograms();
            this.router.navigate(['program-edit', cloned.id]);
        },
        error: (err) => console.error(err)
    });
  }

  deleteProgram(): void {
    if (!this.program) return;
    const confirmed = confirm(`Supprimer le programme "${this.program.name}" ? Cette action est irréversible.`);
    if (confirmed) this.programService.deleteProgram(this.program);
  }

  removeFromChild(): void {
    if (this.program) this.programRemoved.emit(this.program);
  }
}
