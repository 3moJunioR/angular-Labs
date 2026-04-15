import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterArray',
  standalone: true
})
export class FilterPipe implements PipeTransform {
  transform(arr: string[], searchStr: string): string[] {
    if (!arr || !searchStr) return arr;
    return arr.filter(item => item.toLowerCase().includes(searchStr.toLowerCase()));
  }
}