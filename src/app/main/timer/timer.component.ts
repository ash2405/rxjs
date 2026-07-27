import { Component, inject } from '@angular/core';
import { interval, Subscription, timer } from 'rxjs';
import { SignalsService } from '../../service/signals.service';

@Component({
  selector: 'app-timer',
  imports: [],
  templateUrl: './timer.component.html',
  styleUrl: './timer.component.scss',
})
export class TimerComponent {
  private readonly signalService = inject(SignalsService);
  timerSub?: Subscription;

  startInterval(): void {
    let count = 1;
    this.timerSub = interval(1000).subscribe(() => {
      this.signalService.print(`Video Stream ${count++}`, 'liContainer');
    });
  }
  
  startTimer(): void {
    let count = 1;
    timer(4000).subscribe(() => {
      this.signalService.print(`Video Stream ${count++}`, 'liTimerContainer');
    });
  }
}
