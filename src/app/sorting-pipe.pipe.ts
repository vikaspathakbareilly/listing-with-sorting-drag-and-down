import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sortingPipe',
  standalone: true
})
export class SortingPipePipe  implements PipeTransform {
  transform(array: any[]): any[] {
    return [...array].sort((a, b) => a.name.localeCompare(b.name));
  }
}
