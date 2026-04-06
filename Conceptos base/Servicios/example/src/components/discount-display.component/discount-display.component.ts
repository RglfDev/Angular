import { Component, Input } from '@angular/core';
import { DiscountService } from '../services/discount.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-discount-display.component',
  imports: [FormsModule],
  templateUrl: './discount-display.component.html',
  styleUrl: './discount-display.component.css',
})
export class DiscountDisplayComponent {

  constructor(public discounter: DiscountService){}


  
  // @Input("discounter")
  // discounter?: DiscountService;

}
