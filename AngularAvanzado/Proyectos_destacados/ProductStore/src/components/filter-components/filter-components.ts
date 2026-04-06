import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../pipes/filter-pipe-pipe';
import { RepositoryCategory } from '../../model/repository-category';

@Component({
  selector: 'app-filter-components',
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './filter-components.html',
  styleUrl: './filter-components.css',
})
export class FilterComponents {
 search: string = '';
  type: number | null = null;

  @Output() onFilter = new EventEmitter<{ search: string; type: number | null }>();

  constructor(public catModel: RepositoryCategory) {}

  emitFilters(): void {
    this.onFilter.emit({ search: this.search, type: this.type });
  }

  clearFilters(): void {
    this.search = '';
    this.type = null;
    this.emitFilters();
  }
}
