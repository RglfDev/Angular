import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MessageComponent } from './messages/message.component/message.component';
import { TableComponent } from './core/table/table';
import { FormComponent } from './core/form/form';
import { CommonModule } from '@angular/common';
import { ProductCount } from './core/product-count/product-count';
import { NotFound } from './core/not-found/not-found';
import { CategoryCount } from './core/category-count/category-count';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MessageComponent,
     TableComponent, FormComponent,
      CommonModule,CategoryCount, ProductCount, NotFound],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exampleApp');
}
