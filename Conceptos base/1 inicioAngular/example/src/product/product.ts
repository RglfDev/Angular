import { Component } from '@angular/core';
import { Model } from '../repository/repositorymodel';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent {
  model = new Model();


  getClasses(key: number): string {
    let product = this.model.getProduct(key);
    return "p-2" + (product.price && product.price < 50 ? " bg-info" : " bg-warning");
    // return this.model.getProducts().length == 5 ? "bg-success" : "bg-warning";
  }

  getClassMap(key: number): Object {
    let product = this.model.getProduct(key);
    return {
      "text-center bg-danger": product.name == "Kayak",
      "bg-info": product.price && product.price < 50,
    };
  }

  public fontSizeWhithUnits: string = "30px";
  public fontSizeWithoutUnits: string = "30";

    getStyles(key: number): Object{
    let product = this.model.getProduct(key);
    return {
      fontSize: "30px",
      'margin.px' : 100,
      color: product?.seatCapacity>10 ? "red" : "green"
      }
  }

  
}