import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todolist',
  imports: [FormsModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist {
  task: string = "";
  todos: { id: number, task: string }[] = [];

  addTodo() {
    if (this.task.trim() !== "") {
      const newTodo = {
        id: this.todos.length + 1,
        task: this.task
      }
      this.todos.push(newTodo);
      this.task = "";
    }
  }
  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);

  }

}
