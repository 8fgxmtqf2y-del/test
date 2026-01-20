import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SecondComponent } from '../second/second.component';

@Component({
  selector: 'app-first',
  imports: [
    FormsModule,
    SecondComponent,
  ],
  templateUrl: './first.component.html',
  styleUrl: './first.component.scss'
})
export class FirstComponent {

  userName !:string;
  userEmail !:string;
  userAddress !:string;

  test(event:string){
    alert(event)
  }
}
