import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-toggle-view',
  imports: [CommonModule, FormsModule],
  templateUrl: './toggle-view.html',
  styleUrl: './toggle-view.css',
})
export class ToggleView {

    @Input() label: string = 'contenido';
    showContent: boolean = true;

  toggleView() {
    this.showContent = !this.showContent;
  }

}
