import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [RouterLink],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {

  readonly itemList = signal(
    [
     {
       id:'formEvent',
       title:'From Event',
       path:'/from-event'
      },
     {
       id:'timer',
       title:'Timer & Interval',
       path:'/timer-interval'
      },

    ]
  )
}
