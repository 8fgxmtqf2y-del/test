import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';



@Component({
  selector: 'app-level',
  // FormsModule 雙向繫結 [(ngModel)] 要import的
  imports: [FormsModule],
  templateUrl: './level.component.html',
  styleUrl: './level.component.scss'
})
export class LevelComponent {

  // 等級、攻擊力、防禦力
  lev: number = 1;
  att: number = 10;
  def: number = 10;
  inputData!: number;

  // 升級按鈕
levUp() {
  this.lev += 1;
  this.att += 3;
  this.def += 2;
}

// 降級按鈕
levelDown() {
  if (this.lev > 1) {
    this.lev -= 1;
    this.att -= 3;
    this.def -= 2;
  }
}


  // 修改等級按鈕
  updateLevel(){
    if (!this.inputData || this.inputData < 1) {
    return; // 不允許小於 1
  }
  this.lev = this.inputData;
  this.att = 10 + (this.lev - 1) * 3; // 假設等級1攻擊10，每升一等+3
  this.def = 10 + (this.lev - 1) * 2; // 假設等級1防禦10，每升一等+2
}

  // 重製按鈕
  reset(){
    this.lev = 1;
    this.att = 10;
    this.def = 10;
  }
}
