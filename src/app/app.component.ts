import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SigComponent } from './sig/sig/sig.component';
import { NalComponent } from './sig/nal/nal.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,SigComponent,NalComponent,RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Rxjs';

  readonly itemList = signal(
    [
     {
       id:'promise',
       title:'Promise',
       path:'/promise'
      }

    ]
  )
}
