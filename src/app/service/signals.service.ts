import { Injectable, signal } from '@angular/core';
import { single } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SignalsService {
  constructor() {}

  readonly inputValues = signal('');

  setValue(val: string): void {
    console.log('val---', val);
    this.inputValues.set(val);
  }

  print(count: string, id: string) {
    const child = document.createElement('li');
    child.innerText = count;

    document.getElementById(id)?.appendChild(child);
  }
}
