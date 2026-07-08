import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effect',
  imports: [],
  templateUrl: './effect.html',
  styleUrl: './effect.css',
})
export class Effect {
  userName = signal("Anil");
  constructor() {
    effect(() => {
      console.log(this.userName())
    })
  }
}
