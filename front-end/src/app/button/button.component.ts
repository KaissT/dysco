import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  @Input() label: string = '';
  @Input() icon: string = '';
  @Input() color: 'coral' | 'teal' | 'cream' | 'sky' | 'white' = 'coral';
  @Input() route?: string;
  @Input() fullWidth: boolean = false;
  @Input() small: boolean = false;
  
  @Output() clicked = new EventEmitter<void>();

  onClick() {
    this.clicked.emit();
  }
}
