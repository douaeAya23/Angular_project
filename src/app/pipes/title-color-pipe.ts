import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleColor',
})
export class TitleColorPipe implements PipeTransform {

  transform(title: string): string {
    if(title.length >10){
      return 'purple';
    } else{
      return 'green';
    }
  }

}
