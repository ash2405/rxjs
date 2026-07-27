import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { fromEvent } from 'rxjs';
import { SignalsService } from '../../service/signals.service';

@Component({
  selector: 'app-fromevent',
  imports: [],
  templateUrl: './fromevent.component.html',
  styleUrl: './fromevent.component.scss',
})
export class FromeventComponent implements AfterViewInit {
  readonly addVideo = viewChild<ElementRef<HTMLButtonElement>>('addVideo');
  readonly service = inject(SignalsService);
  ngAfterViewInit(): void {
    const button = this.addVideo();

    if (!button) {
      return;
    }

    let count = 1;
    fromEvent(button.nativeElement, 'click')
    .subscribe((res) => {
      this.service.print(`video stram ${count++}`,'liCotainer');
    });
  }
}
