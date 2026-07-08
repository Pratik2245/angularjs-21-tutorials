import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Login } from './login/login';
import { Profile } from './profile/profile';
import { Counter } from './counter/counter';
import { Forloop } from './forloop/forloop';
import { Signal1 } from "./signal/signal";
import { Effect } from "./effect/effect";
import { Todolist } from "./todolist/todolist";
import { DynamicStyling } from "./dynamic-styling/dynamic-styling";
import { Directives } from "./directives/directives";

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  // standalone: true,
  imports: [FormsModule, Effect, Todolist, DynamicStyling, Directives],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular js');
  name = "";
  email = "paithankarpratik3@gmail.com";
  showMessage() {
    alert("hello world");
  }
}
