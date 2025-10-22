import { Component, signal } from '@angular/core';
import { ToggleCasePipe } from '../../pipes/toggle-case-pipe';
import { heroes } from '../../data/heroes-d';
import { Hero } from '../../interfaces/hero-i';

@Component({
  selector: 'app-custom-p',
  imports: [ToggleCasePipe],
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
