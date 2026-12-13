import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

  @Input()   title="Product Name"
  @Input()   description=" this product ................................."
  @Input()   price=0
  @Input()   imageUrl="abc.png"

}
