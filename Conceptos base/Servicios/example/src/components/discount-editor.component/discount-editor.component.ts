import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DiscountService } from '../services/discount.service';

@Component({
  selector: 'app-discount-editor.component',
  imports: [FormsModule],
  templateUrl: './discount-editor.component.html',
  styleUrl: './discount-editor.component.css',
})
export class DiscountEditorComponent {

  constructor(public discounter: DiscountService){}
  
// @Input ("discounter")
// discounter?: DiscountService;

}
