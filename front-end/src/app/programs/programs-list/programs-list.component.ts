import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Program } from "src/app/models/program.model";
import { ProgramService } from "src/app/services/program.service";
import { ChildService } from "../../services/child.service";
import { Child } from "src/app/models/child.model";
import { Disorder } from "src/app/models/disorder.model";
import { SessionService } from "src/app/services/session.service";
import { Observable } from "rxjs";

@Component({
  selector: 'app-programs-list',
  templateUrl: './programs-list.component.html',
  styleUrls: ['./programs-list.component.scss']
})

export class ProgramsListComponent implements OnInit {
  programs: Program[] = [];
  currentChild?: Child;

  constructor(
    public programService: ProgramService,
    private router: Router,
    private childService: ChildService,
    private sessionService: SessionService,
    private route: ActivatedRoute

  ) { }
  user$: Observable<string> = this.sessionService.user$;

  ngOnInit(): void {
    const id: number = Number(this.route.snapshot.paramMap.get('id'));
    this.childService.children$.subscribe(() => {
      this.currentChild = this.childService.getChildWithId(id);
      this.programs = this.currentChild?.programs ?? [];
    });
  }

  onProgramSelected(program: Program) {
    if (program.id && this.currentChild?.id) {
      if (program.id === 1)
        this.router.navigate(['game-bulle', this.currentChild.id]);
      else
        this.router.navigate(['/game-movement', this.currentChild.id, program.id]);
    } else {
      console.error("Aucun enfant ou programme selectionné")
    }
  }

  onAddPgm(): void {
    this.router.navigate(['program-edit', 'new']);
  }

  onProgramRemoved(program: Program): void {
    this.programs = this.programs.filter(p => p.id !== program.id);
    if (this.currentChild) {
      this.childService.updateChild(this.currentChild.id, {
        ...this.currentChild,
        programs: this.programs
      });
    }
  }
}
