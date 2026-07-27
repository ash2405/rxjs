import { Component, inject } from '@angular/core';
import { SignalsService } from '../../service/signals.service';

@Component({
  selector: 'app-sig',
  imports: [],
  templateUrl: './sig.component.html',
  styleUrl: './sig.component.scss',
})
export class SigComponent {
  service = inject(SignalsService);

  getInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;

    console.log(value);
    this.service.inputValues.set(value);
  }
}
