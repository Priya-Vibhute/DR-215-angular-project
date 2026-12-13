import { Component } from '@angular/core';
import { ProductApiService } from '../../services/product-api.service';
import { Product } from '../../entities/Product';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-api',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-api.component.html',
  styleUrl: './product-api.component.css'
})
export class ProductApiComponent {

   products:Product[]=[]

   constructor(private productService:ProductApiService,
    private activatedRoute:ActivatedRoute)
   {
      
   }

   ngOnInit()
   {
       

        this.activatedRoute.queryParams
         .subscribe(
          { next:(value)=>{
            console.log(value['category'])
            this.getProducts(value['category'])
          }}
         )
   }


   getProducts(f:string)
   {
       this.productService.getProducts()
       .subscribe({
        next:(data)=>{
            if(f)
                this.products=data.filter(p=>p.category==f)
            else
                this.products=data
        }
       })
   }
   

}
