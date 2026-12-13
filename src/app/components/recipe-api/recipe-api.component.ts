import { Component } from '@angular/core';
import { RecipeServiceService } from '../../services/recipe-service.service';
import { Recipe } from '../../entities/Recipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-api',
  imports: [CommonModule],
  templateUrl: './recipe-api.component.html',
  styleUrl: './recipe-api.component.css'
})
export class RecipeApiComponent {


   recipes:Recipe[]=[]
   constructor(private recipeService:RecipeServiceService)
   {

   }


   ngOnInit()
   {
         this.recipeService.getRecipes()
         .subscribe({
          next:(data)=>this.recipes=data.recipes
         })
   }

}
