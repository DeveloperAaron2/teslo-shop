import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product, ProductsResponse } from '../interfaces/product.interface';
import { map, Observable, of, switchMap, tap } from 'rxjs';
import { environment } from 'src/enviroments/enviroment';


const baseUrl = environment.baseUrl;

interface Options {
    limit?: number,
    offset?: number,
    gender?: string
}


@Injectable({providedIn: 'root'})
export class ProductsService {
    private http = inject(HttpClient);

    getProducts(options: Options): Observable<ProductsResponse>{
        const { limit =  9, offset = 0, gender = ''} = options
        console.log(gender)
        return this.http.get<ProductsResponse>(`${baseUrl}/products`, {
            params: {
                limit: limit,
                offset: offset,
                gender: gender
            }
        }).pipe(
            tap( resp=> console.log(resp))
        );
    }

    getProductByIdSlug(IdSlug: string): Observable<Product>{
        
        return this.http.get<Product>(`${baseUrl}/products/${IdSlug}`);
    
    }

    
}