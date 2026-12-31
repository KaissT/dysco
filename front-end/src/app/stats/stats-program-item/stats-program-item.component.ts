import { Component, Input } from "@angular/core";
import { Program } from "../../models/program.model";


@Component({
  selector: 'app-stats-program-item',
  templateUrl: './stats-program-item.component.html',
  styleUrls: ['./stats-program-item.component.scss']
}) export class StatsProgramItemComponent {
  @Input() program: Program | undefined;
  @Input() isSelected: boolean = false;
}
