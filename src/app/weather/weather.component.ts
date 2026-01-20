import { Component} from '@angular/core';
import { HttpClientService } from '../@services/http-client.service';
import { CommonModule } from '@angular/common';
import {
  Time, WeatherElement,Weather,
  Location,ElementName,
  ElementValue
} from '../@interface/weather-api';
import { WeatherApi } from '../models/weather-api';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.scss'
})



export class WeatherComponent {
  constructor(private httpClientService: HttpClientService) {}

  title!:string;
// 控制城市地區按鈕顯示 / 隱藏
  showAreaButtons: boolean = false;
  showCityButtons: boolean = false;

  city:string = '高雄市';
  cityArray = [
    { cityName: '高雄市', cityId: 'F-D0047-065'},
    { cityName: '臺北市', cityId: 'F-D0047-061'},
    { cityName: '臺南市', cityId: 'F-D0047-077'},
    { cityName: '臺中市', cityId: 'F-D0047-073'},
    { cityName: '臺東縣', cityId: 'F-D0047-037'},
    { cityName: '桃園市', cityId: 'F-D0047-005'},
  ];

  records!:WeatherApi;

  // 時間
  time!: Time;
  weatherArray!:Array<any>;
  weatherData: any = [];

  // 選擇區域
  areaArray!:Array<any>;
  chooseArea!:string;


  chooseWeather!: string;    // 選擇天氣
  chooseWeatherData!: string;
  timeData: any = [];

currentLocation!: Location;
weatherElements: WeatherElement[] = [];

temperature:string = '';
dewPoint:string = '';
relativeHumidity:string = '';
apparentTemperature:string = '';
comfortIndex:string = '';
weather:string = '';
windSpeed:string = '';
windDirection:string = '';
probabilityOfPrecipitation:string = '';

// 選擇的日期索引 (0 = 今天, 1 = 明天, 2 = 後天)
selectedDateIndex:number = 0;
// 日期選項
dateOptions: string[] = [];



  private weatherIconMap: Record<Weather, string> = {
  [Weather.晴]: '☀️',
  [Weather.多雲]: '⛅',
  [Weather.陰]: '☁️',
  [Weather.雨]: '🌧️',
  [Weather.雷陣雨]: '⛈️',
  [Weather.雪]: '❄️',
};


  ngOnInit(): void {
  this.getWeatherApi();
  this.initDateOptions();
  this.selectDate(0);
  }

// ${cityId}
// cityId:string = ''

// 呼叫Api
getWeatherApi(cityId:string = 'F-D0047-065'){
  this.httpClientService.getApi
  (`https://opendata.cwa.gov.tw/api/v1/rest/datastore/${cityId}?Authorization=CWA-76766426-3AC9-4048-8691-C54098FB44F6`)
  .subscribe((res:any) =>{
      console.log(res);
      this.records = res.records;
      this.title = res.records.Locations[0].DatasetDescription;
      this.city = res.records.Locations[0].LocationsName;
      this.areaArray = res.records.Locations[0].Location;
    });
  }

  // 選擇城市的按鈕
  chooseCity(city:any){
    this.getWeatherApi(city.cityId);
    this.city = city.cityName;
    this.chooseArea = '';
    this.chooseWeather = '';
    this.weatherData = [];
    this.chooseWeatherData = '';
    this.timeData = [];
  }

  // 選擇地區的按鈕
  chooseLocation(location: any) {

    this.chooseArea = location.LocationName;    // 目前選到的區
    this.weatherArray = location.WeatherElement;    // 天氣

    this.chooseWeather = '';
    this.weatherData = [];
    this.chooseWeatherData = '';
    this.timeData = [];
    this.currentLocation = location;
    this.weatherElements = location.WeatherElement;
    this.temperature = this.getValue(ElementName.溫度, 'Temperature');
    this.dewPoint = this.getValue(ElementName.露點溫度,'DewPoint');
    this.relativeHumidity = this.getValue(ElementName.相對濕度, 'RelativeHumidity')
    this.apparentTemperature = this.getValue(ElementName.體感溫度, 'ApparentTemperature');
    this.comfortIndex = this.getValue(ElementName.舒適度指數, 'ComfortIndex');
    this.weather = this.getValue(ElementName.天氣現象, 'Weather')
    this.windSpeed = this.getValue(ElementName.風速, 'WindSpeed');
    this.windDirection = this.getValue(ElementName.風向, 'WindDirection');
    this.probabilityOfPrecipitation = this.getValue(ElementName.The3小時降雨機率,'ProbabilityOfPrecipitation');

    this.selectedDateIndex = 0; // 預設今天
    this.initDateOptions(); //產生日期選項
    this.updateWeatherValues();
}

  chooseElement(weather:any){
    this.chooseWeather = weather.ElementName;
    this.weatherData = weather.Time;
    this.chooseWeatherData = '';
    this.timeData = [];
    // this.groupDataByDay();
  }

  // 天氣圖案
  getWeatherIcon(weather: Weather | string): string {
    return this.weatherIconMap[weather as Weather] ?? '❓';
}


  chooseDate(data:any){
    this.chooseWeatherData = data.date;
    this.timeData = data.list;
  }


selectDate(index: number) {
  this.selectedDateIndex = index;
  this.updateWeatherValues();
}

updateWeatherValues() {
  this.temperature = this.getValue(ElementName.溫度, 'Temperature');
  this.dewPoint = this.getValue(ElementName.露點溫度, 'DewPoint');
  this.relativeHumidity = this.getValue(ElementName.相對濕度, 'RelativeHumidity');
  this.apparentTemperature = this.getValue(ElementName.體感溫度, 'ApparentTemperature');
  this.comfortIndex = this.getValue(ElementName.舒適度指數, 'ComfortIndex');
  this.weather = this.getValue(ElementName.天氣現象, 'Weather');
  this.windSpeed = this.getValue(ElementName.風速, 'WindSpeed');
  this.windDirection = this.getValue(ElementName.風向, 'WindDirection');
  this.probabilityOfPrecipitation =
    this.getValue(ElementName.The3小時降雨機率, 'ProbabilityOfPrecipitation');
}




// 取得指定天氣項目值
getValue(
  elementName: ElementName,
  valueKey: keyof ElementValue
): string {

  const element = this.weatherElements.find(
    e => e.ElementName === elementName
  );
  if (!element) return '--';

  const time =
    element.Time[this.selectedDateIndex] ??
    element.Time[0];

  if (!time || !time.ElementValue?.[0]) return '--';

  return time.ElementValue[0][valueKey] ?? '--';
}






initDateOptions() {
  const today = new Date();

    this.dateOptions = Array.from({ length: 3 }, (_, i) => {
      const d = new Date(today);      // 每次都 new 新的 Date
      d.setDate(today.getDate() + i); // +0 +1 +2

      return this.formatDate(d);
    });
  }

formatDate(date: Date): string {
    const m = date.getMonth() + 1;
    const d = date.getDate();
    return `${m}/${d}`;
  }




}
