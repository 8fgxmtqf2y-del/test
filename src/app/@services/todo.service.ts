import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  // 儲存所有待辦事項
  // todos: Todo[] = [];

  // 新增待辦
  addTodo(title: string) {
    this.todos.push({
      id: Date.now(),           // 用時間戳當 id
      title: title,             // 使用者輸入的內容
      completed: false,         // 預設未完成
      createdAt: new Date()     // 取得現在時間
    });
  }

  // 取得所有待辦
  getTodos() {
    return this.todos;
  }

  // 根據 id 取得單一待辦
  getTodoById(id: number) {
    return this.todos.find(todo => todo.id === id);
  }

  // 刪除待辦
  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }

  constructor() { }
}
