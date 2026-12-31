import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-profile-card',
  templateUrl: './profile-card.component.html',
  styleUrls: ['./profile-card.component.scss']
})
export class ProfileCardComponent {
  @Input() isAddMode: boolean = false;
  @Input() imageMode: boolean = false;
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() avatarSrc?: string;
}
