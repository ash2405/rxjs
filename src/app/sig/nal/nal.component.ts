import { Component, inject } from '@angular/core';
import { SignalsService } from '../../service/signals.service';

@Component({
  selector: 'app-nal',
  imports: [],
  templateUrl: './nal.component.html',
  styleUrl: './nal.component.scss'
})
export class NalComponent {
readonly service = inject(SignalsService)


}
