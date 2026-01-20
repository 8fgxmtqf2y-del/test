// 建立interface的指令
// ng g i @interface/檔案名稱
// 想在其他ts檔使用直接import這個檔案就好
// export 是給所有人使用的

// 告訴系統JsonData這個裡面的內容要寫的資料的類型

// export class AppComponent (implements) JsonData
// 在class指定interfaec時 就要將interface裡面的屬性和方法都加進class裡面
export interface User {
  userName:string,
  age:number,
  props:Array<any>
}

export interface Props{
  propsName:string,
  amount:number
}
