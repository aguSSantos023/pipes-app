import { Component, signal } from '@angular/core';
import { ToggleCasePipe } from '../../pipes/toggle-case-pipe';
import { heroes } from '../../data/heroes-d';
import { Hero } from '../../interfaces/hero-i';
import { CanFlyPipe } from '../../pipes/can-fly-pipe';
import { HeroColorPipe } from '../../pipes/hero-color-pipe';
import { HeroTextColorPipe } from '../../pipes/hero-text-color-pipe';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';
import { HeroCreatorPipe } from '../../pipes/hero-creator-pipe';

@Component({
  selector: 'app-custom-p',
  imports: [
    ToggleCasePipe,
     CanFlyPipe,
    HeroColorPipe,
    HeroTextColorPipe,
    TitleCasePipe,
    HeroCreatorPipe,
    UpperCasePipe
  ],
  templateUrl: './custom-p.html',
  styleUrl: './custom-p.css'
})
export default class CustomP {

  name = signal<string>('Agustin')
  isUpperCase = signal<boolean>(true)

  heroes = signal<Hero[]>(heroes)

  setIsUpperCase(){
    this.isUpperCase.set(!this.isUpperCase())
  }
}
