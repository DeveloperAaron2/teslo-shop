
import { ProductCardComponent } from '@/products/components/product-card/product-card.component';
import { ProductsService } from '@/products/services/products.service';
import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
//import { ProductCardComponent } from "../../components/product-card/product-card.component";
import { ProductsResponse } from '../../../products/interfaces/product.interface';

@Component({
  selector: 'app-home-page',
  imports: [ProductCardComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {

  productsService = inject(ProductsService);
  products = signal<ProductsResponse[]>([]);
  productsResource = rxResource(
    {
      request : () => ({}),
      loader : ({ request }) => {
        return this.productsService.getProducts({
          
        });
      }
    }
  );


  
 }
