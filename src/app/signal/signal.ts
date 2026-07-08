import { Component, computed, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class Signal1 {

  x = signal(10);
  y = signal(20);

  sum = computed(() => this.x() + this.y());

  increaseX() {
    this.x.update(value => value + 1);
  }

  decreaseX() {
    this.x.update(value => value - 1);
  }

  increaseY() {
    this.y.update(value => value + 1);
  }

  decreaseY() {
    this.y.update(value => value - 1);
  }

  reset() {
    this.x.set(10);
    this.y.set(20);
  }
}
