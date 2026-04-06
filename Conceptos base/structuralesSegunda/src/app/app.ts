import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarritoComponent } from '../carrito.component/carrito.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, CarritoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('structuralesSegunda');

  carrito = [
    { nombre: 'Producto 1', precio: 10 },
    { nombre: 'Producto 2', precio: 20 },
    { nombre: 'Producto 3', precio: 30 },
  ]

  agregar(){
    this.carrito.push({
      nombre: 'Corner Flag',
      precio: 32
    });
  }

  eliminar(){
    this.carrito.splice(0,1);
  }

  ordenar(){
    this.carrito.sort((a,b) => a.precio - b.precio);
  }


}
