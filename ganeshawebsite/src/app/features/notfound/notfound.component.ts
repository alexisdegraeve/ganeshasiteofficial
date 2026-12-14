import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-notfound',
  imports: [RouterModule],
  templateUrl: './notfound.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './notfound.component.scss'
})
export class NotfoundComponent {

}
