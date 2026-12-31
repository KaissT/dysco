import { Component, Input } from '@angular/core';
import { Program } from '../../../models/program.model';
import { Router } from '@angular/router';
import { ProgramService } from '../../../services/program.service';


@Component({
  selector: 'app-programs-drawer-item',
  templateUrl: './programs-drawer-item.component.html',
  styleUrls: ['./programs-drawer-item.component.scss']
})
export class ProgramsDrawerItemComponent {
  @Input() program: Program | undefined;
  @Input() selected: boolean = false;

  constructor(private router: Router, private programService: ProgramService) { }

  onEditProgram(event: MouseEvent, program: Program): void {
    event.stopPropagation();
    this.router.navigate(['program-edit', program.id]);
  }

  onDeleteProgram(event: MouseEvent, program: Program): void {
    event.stopPropagation(); // prevent toggling selection
    const confirmed = confirm(`Supprimer le programme "${program.name}" ? Cette action est irréversible.`);
    if (confirmed) this.programService.deleteProgram(program);
  }
}
