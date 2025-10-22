import { Pipe, PipeTransform } from '@angular/core';
import { Color, ColorMap } from '../interfaces/hero-i';
import { HeroColorPipe } from './hero-color-pipe';

@Pipe({
  name: 'heroTextColor'
})
export class HeroTextColorPipe implements PipeTransform {

  transform(value: Color): string {

    return ColorMap[value];
  }

}
