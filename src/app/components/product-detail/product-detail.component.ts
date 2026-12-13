import { Component } from '@angular/core';
import { Product } from '../../entities/Product';
import { ProductApiService } from '../../services/product-api.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {

    product!:Product;

    ngOnInit()
    {
         this.activatedRoute.params
         .subscribe({
          next:(value)=>{
             this.getProduct(  value["productId"])
          }
         })


        
    }

    constructor(private productService:ProductApiService,
      private activatedRoute:ActivatedRoute)
    {
       
    }

    getProduct(id:number)
    {
        this.productService.getProductById(id)
        .subscribe({
          next:(data)=>this.product=data
        })  
    }


}
