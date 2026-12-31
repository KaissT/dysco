import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { Program } from '../../../models/program.model';
import { ProgramService } from '../../../services/program.service';
import { ChildService } from '../../../services/child.service';
import { Child } from '../../../models/child.model';
import { Router } from '@angular/router';



@Component({
  selector: 'app-programs-drawer-list',
  templateUrl: './programs-drawer-list.component.html',
  styleUrls: ['./programs-drawer-list.component.scss']
})
export class ProgramsDrawerListComponent implements OnInit {
  @Input() isOpen: boolean = false;
  _programs: Program[] = [];
  @Input() set programs(value: Program[]) {
    this._programs = value;
    this.selectedPrograms = [...value];
  }

  @Output() closeDrawer = new EventEmitter<void>();
  @Output() programsSelected = new EventEmitter<Program[]>();

  allPrograms: Program[] = [];
  selectedPrograms: Program[] = [];

  constructor(
    public programService: ProgramService,
    public childService: ChildService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.programService.programs$.subscribe((programs: Program[]) => {
      this.allPrograms = programs;
    })
  }

  onClose(): void {
    this.programsSelected.emit(this.selectedPrograms);
    this.closeDrawer.emit();
  }

  isSelected(program: Program): boolean {
    return this.selectedPrograms.some(p => p.id === program.id);
  }

  onSelected(program: Program): void {
    const index = this.selectedPrograms.findIndex(p => p.id === program.id);
    if (index === -1) this.selectedPrograms.push(program);
    else this.selectedPrograms.splice(index, 1);
    this.programsSelected.emit(this.selectedPrograms);
  }

  onAdd(): void {
    this.router.navigate(['program-edit', 'new']);
  }
}
