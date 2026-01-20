import { Routes } from '@angular/router';
import { ResumeComponent } from './resume/resume.component';
import { BmiComponent } from './bmi/bmi.component';
import { LevelComponent } from './level/level.component';
import { FirstComponent } from './first/first.component';
import { SecondComponent } from './second/second.component';
import { WeatherComponent } from './weather/weather.component';
import { DialogComponent } from './@dialog/dialog/dialog.component';


export const routes: Routes = [
  // path 設定url的網址 component 要呈現哪個頁面的內容
  { path: 'resume', component: ResumeComponent},
  { path: 'bmi', component: BmiComponent},
  { path: 'level', component:LevelComponent},
  { path: 'first', component:FirstComponent},
  { path: 'second', component:SecondComponent},
  { path: 'weather', component: WeatherComponent },
  { path: 'dialog', component:DialogComponent },


  // 重新導向
  // { path: '/',redirectTo:'',pathMatch:'full'},

  // 錯誤頁面 path: '**' , component要呈現的畫面
  // 設定錯誤畫面要放在路由設定的最下方
  // { path:'**',component: FirstComponent}
];
