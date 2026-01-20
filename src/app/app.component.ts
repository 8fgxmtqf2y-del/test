
import { HttpClientService } from './@services/http-client.service';
import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";

// 天氣 Component
import { WeatherComponent } from './weather/weather.component';

// Mat-Table
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatTableModule} from '@angular/material/table';
import { CommonModule } from '@angular/common';

// dialog
import { DialogComponent } from './@dialog/dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';


// interface 的 JsonData
// import { JsonData } from './@interface/json-data';


// Mat-Icon
// import {ChangeDetectionStrategy} from '@angular/core';
// import {MatIconModule} from '@angular/material/icon';

// 這是元件的import
// import { ResumeComponent } from './resume/resume.component';

@Component({
  selector: 'app-root',
  standalone: true,

  // HTML 導航必須 import 這三個 RouterOutlet, RouterLink, RouterLinkActive
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CommonModule,
    FormsModule,
    // SendDataComponent,
    // FirstComponent,
    // SecondComponent
    WeatherComponent,
    // Mat-Table
    MatTableModule,
    MatPaginatorModule,
    // Mat-Icon
    // MatIconModule
    DialogComponent,

],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  // Mat-Icon
  // changeDetection: ChangeDetectionStrategy.OnPush,
})



// interface Prop {
//   propsName: string
//   ampont: number
// }

// interface User {
//   userName: string
//   lev: number
//   props: Prop[]
// }




export class AppComponent {




  title = 'demo';
  // 建構式
  constructor(
    private httpClientService:HttpClientService,
    private dialog:MatDialog
  ){

  }

  // Date 抓取時間
  // ngOnInit(): void {

  //   // 抓取當下時間
  //   let today = new Date();
  //   console.log(today);

  //   // 將你要設定的時間轉成時間格式
  //   today = new Date('2026-01-22');
  //   console.log(today);
  //   // 將你要設定的時間轉成時間格式 最多可設定到毫秒
  //   let stringData = '2019-11-12 02:05:34';
  //   let dateData = new Date(stringData);
  //   console.log(dateData);
  // }




  // userName !:string;
  // userEmail !:string;
  // userAddress !:string;

  // 切換頁面的指令
//   constructor(
//   private router: Router,
// ){

  // }

  // userArray = [
  //   {
  //     userName: '玩家A',
  //     lev: 10,
  //     props: [
  //       {
  //         propsName: '蘑菇',
  //         amout: 5
  //       },
  //       {
  //         propsName: '金幣',
  //         amout: 15
  //       }
  //     ]
  //   },
  //   {
  //     userName: '玩家B',
  //     lev: 15,
  //     props: [
  //       {
  //         propsName: '龜殼',
  //         amout: 1
  //       },
  //       {
  //         propsName: '砲彈',
  //         amout: 15
  //       }
  //     ]
  //   }
  // ];

  // addTodo(event:string){
  //   alert(event)
  // }

// ngOnInit(): void {
  // 呼叫Api的時候因為系統不會等待Api回應再繼續執行
  // 所以必須使用到訂閱(subscribe)來等Api回應內容再繼續執行
  // (res)是自己取名的區域變數 用來接收Api回應的內容

  // this.httpClientService.getApi('https://api.freeapi.app/api/v1/public/randomusers')
  // .subscribe((res) => {console.log(res)});

//   let postData = {
//     userName:'Allen',
//     userAge: 18
//   }

//   this.httpClientService
//   .postApi('https://api.freeapi.app/api/v1/kitchen-sink/http-methods/post', postData)
//   .subscribe((res:any) => console.log(res));


// }



// 資料排序
//   ELEMENT_DATA = [
//     { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
//     { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
//     { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
//     { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
//     { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
//     { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
//     { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
//     { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
//     { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
//     { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
//   ];

// this.dataSource.data.sort(function (a,b) {
//   if (a.postion < b.potion){
//     return -1;
//   }
//   if (a.position > b.position) {
//     return 1;
//   }
//   return 0;
// });

// ngOnInit(): void {

// }





// Mat-Table 和 即時搜尋

//   displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
//   dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
//   inputData!: string;

//   inputKeyup(){
//     console.log(this.inputData);
//     let tridyData = [];
//     for(let data of ELEMENT_DATA){
//       if(data.name.indexOf(this.inputData) != 1){
//         tridyData.push(data);
//       }
//     }
//       console.log(tridyData);
//       this.dataSource.data = tridyData;
//   }

//   @ViewChild(MatPaginator) paginator!: MatPaginator;

//   ngAfterViewInit() {
//     this.dataSource.paginator = this.paginator;
//   }

// }


// export interface PeriodicElement {
//   name: string;
//   position: number;
//   weight: number;
//   symbol: string;
// }

// const ELEMENT_DATA: PeriodicElement[] = [
//   {position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H'},
//   {position: 2, name: 'Helium', weight: 4.0026, symbol: 'He'},
//   {position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li'},
//   {position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be'},
//   {position: 5, name: 'Boron', weight: 10.811, symbol: 'B'},
//   {position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C'},
//   {position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N'},
//   {position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O'},
//   {position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F'},
//   {position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne'},
//   {position: 11, name: 'Sodium', weight: 22.9897, symbol: 'Na'},
//   {position: 12, name: 'Magnesium', weight: 24.305, symbol: 'Mg'},
//   {position: 13, name: 'Aluminum', weight: 26.9815, symbol: 'Al'},
//   {position: 14, name: 'Silicon', weight: 28.0855, symbol: 'Si'},
//   {position: 15, name: 'Phosphorus', weight: 30.9738, symbol: 'P'},
//   {position: 16, name: 'Sulfur', weight: 32.065, symbol: 'S'},
//   {position: 17, name: 'Chlorine', weight: 35.453, symbol: 'Cl'},
//   {position: 18, name: 'Argon', weight: 39.948, symbol: 'Ar'},
//   {position: 19, name: 'Potassium', weight: 39.0983, symbol: 'K'},
//   {position: 20, name: 'Calcium', weight: 40.078, symbol: 'Ca'},
// ];
// Mat-Table 和 即時搜尋




// datePicker 日期選擇器
// inputData!:string;
// ngOnInit(): void {
// let newData = '2026/01/14';
// }

// Mat-Icon
// export class IconOverviewExample {}

// interface 練習
// jsonData: JsonData(interface 後面的名稱)
// 這樣this.jsonData.(後面就會有name和age的欄位)

// 如果不確定屬性是否一定會有值就在名稱後面加上?
// ex: age ?: number
// jsonData:JsonData = {
//   name:'Allen',
//   age: 18
// }

// stringData = '123;'

// ngOnInit(): void {
//   console.log(this.jsonData);
// }

// name!:string;
// age!:number;
// getName(): string {
//     return'';
// };

// userArray:Array<any> = [
//   {
//   userName:'玩家A',
//   lev: 18,
//   props:[
//       {
//         propsName: '蘑菇',
//         amount: 5
//       },
//       {
//         propsName: '金幣',
//         amount: 15
//       },
//     ]
//   }
// ]



showDialog(){
  let dialogRef = this.dialog.open(DialogComponent,{
    data: 'Eric',
    width:'500px',
    height:'300px',
  });dialogRef.afterClosed().subscribe(res =>{
    console.log('Dialog 回傳:',res);
  });
}


// export class AppComponent
}
