import { Injectable, signal } from '@angular/core';

export type AvailableLocal = 'es' | 'fr' | 'en'


@Injectable({
  providedIn: 'root'
})
export class LocaleS {

  private curretLocale = signal<AvailableLocal>('fr')

  constructor() {
    this.curretLocale.set(
      localStorage.getItem('locale') as AvailableLocal ?? 'es'
    )
  }


  get getLocale(){
    return this.curretLocale()
  }

  changeLocal( locale: AvailableLocal ){
    localStorage.setItem('locale', locale)
    this.curretLocale.set(locale)
    window.location.reload()
  }
}
