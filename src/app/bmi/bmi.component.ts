import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-bmi',
  imports: [FormsModule],
  templateUrl: './bmi.component.html',
  styleUrl: './bmi.component.scss'
})

export class BmiComponent {

  //宣告身高
  height!: number;
  // 宣告體重
  weight!: number;
  // 計算結果
  bmi: number = 0;
  bmiStatus: string = '尚未計算';

  // BMI 計算方法
  calculateBmi(): void{
    if (!this.height || !this.weight){
      return;
    }

    this.bmi = this.weight / ((this.height / 100) * (this.height / 100));
    this.bmi = Number(this.bmi.toFixed(2));

    if (this.bmi < 18.5){
      this.bmiStatus = '過輕';
    }else if (this.bmi < 24){
      this.bmiStatus = '標準';
    }else if(this.bmi <27){
      this.bmiStatus = '過重';
    }else{
      this.bmiStatus = '肥胖';
    }
  }
}


