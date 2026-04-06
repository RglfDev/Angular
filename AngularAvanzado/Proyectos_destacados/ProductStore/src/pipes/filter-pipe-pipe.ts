import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../model/product.model';

@Pipe({
  name: 'filterPipe',
})
export class FilterPipe implements PipeTransform {
  transform(items: Product[], searchText: string, typeFilter: number | null): Product[] {
    if (!items) return [];
    if (!searchText && !typeFilter) return items;

    return items.filter((item) => {
      const matchText = searchText
        ? item.name?.toLowerCase().includes(searchText.toLowerCase())
        : true;
      const matchType = typeFilter ? item.categoryId === typeFilter : true;

      return matchText && matchType;
    });
  }
}
