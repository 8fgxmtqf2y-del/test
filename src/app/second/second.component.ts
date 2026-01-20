import { Component,Input, output } from '@angular/core';

@Component({
  selector: 'app-second',
  imports: [],
  templateUrl: './second.component.html',
  styleUrl: './second.component.scss'
})
export class SecondComponent {
//
  @Input()  userName2 !:string;
  @Input() userEmail2 !:string;
  @Input() userAddress2 !:string;

  // 讓全域變數 outputEmit 等於 output 的函式 並且要丟出去的內容格式為 string
  outputEmit = output<string>();

  // 用來傳遞資料和切換頁面
  sendData() {

    // 觸發 outputEmit 這個函式中的 emit 函式 並且()內要寫要丟出去的內容
    this.outputEmit.emit("Allen");
    }


  }

