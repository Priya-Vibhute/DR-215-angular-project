import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../entities/Product';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {

  constructor(private httpClient :HttpClient) { }

  getProducts()
  {
     return this.httpClient.get<Product[]>("https://fakestoreapi.com/products")
  }

  getProductById(id:number)
  {
     return this.httpClient.get<Product>(`https://fakestoreapi.com/products/${id}`)
  }

  deleteProduct(id:number)
  {
       return this.httpClient.delete<Product>(`https://fakestoreapi.com/products/${id}`)
  }
  
  updateProduct(id:number,product:Product)
  {
       return this.httpClient.put<Product>(`https://fakestoreapi.com/products/${id}`,product)
  }

  addProduct(product:Product)
  {
     return this.httpClient.post("https://fakestoreapi.com/products",product)
  }



}
