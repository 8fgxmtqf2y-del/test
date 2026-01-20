import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExampleService {

  // 送出資料的全域變數
  sendData !: string;
  userInfo:any;

  name!: string;
  email!: string;
  age!: number;
  constructor() {

  }
}
