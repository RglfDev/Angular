import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-toggle-view',
  imports: [FormsModule, CommonModule],
  templateUrl: './toggle-view.html',
  styleUrl: './toggle-view.css',
})
export class ToggleViewComponent {

  showContent: boolean = true;

  toggleView() {
    this.showContent = !this.showContent;
  }

}
