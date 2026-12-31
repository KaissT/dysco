import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-card',
  templateUrl: './info-card.component.html',
  styleUrl: './info-card.component.scss'
})
export class InfoCardComponent {
  @Input() title: string = '';
  @Input() icon: string = '';
  @Input() color: 'coral' | 'sky' | 'teal' | 'yellow' = 'coral';
  @Input() align: 'left' | 'right' = 'left';
}
