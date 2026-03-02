import { Component, OnInit } from '@angular/core';
import { ProductServiceService } from '../../service/product-service.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products: any;

  constructor(private productService: ProductServiceService) { }

  ngOnInit(): void {
    this.productService.GetProducts().subscribe(res => {
      this.products = res;
    });
  }

}
