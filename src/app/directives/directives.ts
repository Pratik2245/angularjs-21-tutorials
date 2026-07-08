import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  imports: [NgFor],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  users: any[] = [
    { name: 'John', age: 25 },
    { name: 'Jane', age: 30 },
    { name: 'Bob', age: 35 },
  ];
}
