import { Component ,inject} from '@angular/core';
import { Product, ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { Category, CategoryService } from '../../services/category.service';
import { LoggerService } from '../../services/logger.service';

@Component({
  selector: 'app-service',
  imports: [CommonModule],
  templateUrl: './service.component.html',
  styleUrl: './service.component.css',
  providers:[LoggerService]
})
export class ServiceComponent {


       products:Product[]=[]
//  field level injection
       categoryService=inject(CategoryService);

       categories:Category[]=[]
  // Constructor injection
       constructor(private productService : ProductService, 
             private loggerService:LoggerService
       )
       {
         this.products=this.productService.products;
       }

       getCategories()
       {
          this.categories=this.categoryService.category;
          console.log(this.categories)
          this.loggerService.printWarning("Data leakage ....")
       }

      
}
