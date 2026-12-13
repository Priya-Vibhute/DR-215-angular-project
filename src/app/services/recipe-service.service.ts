import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Recipe } from '../entities/Recipe';

@Injectable({
  providedIn: 'root'
})
export class RecipeServiceService {

  constructor(private httpClient:HttpClient) { }

  getRecipes()
  {
      return this.httpClient.get<{recipes:Recipe[]}>("https://dummyjson.com/recipes")
  }
}
