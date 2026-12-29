import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-prudact',
  imports: [RouterLink],
  templateUrl: './prudact.html',
  styleUrl: './prudact.css',
})
export class Prudact {
  private route = inject(ActivatedRoute);

  paramMapSignal = toSignal(this.route.paramMap);

  id = computed(() => this.paramMapSignal()?.get('id'));

  queryParamMapSignal = toSignal(this.route.queryParamMap);

  search = computed(() => this.queryParamMapSignal()?.get('search'));
}
