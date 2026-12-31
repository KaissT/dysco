import { Component, EventEmitter, Input, Output } from "@angular/core";
@Component({
  selector: 'app-disorder',
  templateUrl: './disorder.component.html',
  styleUrls: ['./disorder.component.scss']
})
export class DisorderComponent {
  @Input({required:true})
  disorder!:string;
  @Input() selected = false;
  @Output() toggled = new EventEmitter<void>();

  toggleSelected(): void {
    this.selected = !this.selected;
    this.toggled.emit();
  }

}
