import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-role-card',
  templateUrl: './role-card.component.html',
  styleUrl: './role-card.component.scss'
})
export class RoleCardComponent {
  @Input() title: string = '';
  @Input() icon: string = '';
  @Input() color: 'coral' | 'teal' = 'teal';
  
  @Output() clicked = new EventEmitter<void>();

  onClick() {
    this.clicked.emit();
  }
}
