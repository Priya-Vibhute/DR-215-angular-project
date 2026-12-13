import { Injectable } from '@angular/core';


export interface Category
{
  id:number,
  name:string,
  image?:string
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  category:Category[]=[
      {id:101,name:"Electronics"},
      {id:102,name:"Clothes"},
      {id:3,name:"Jewellery"}
  ]

  constructor() { }

  



}
