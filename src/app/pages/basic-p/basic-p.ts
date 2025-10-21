import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { AvailableLocal, LocaleS } from '../../services/locale-s';

@Component({
  selector: 'app-basic-p',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-p.html',
  styleUrl: './basic-p.css'
})
export default class BasicP {

  localeService = inject(LocaleS)

  nameLower = signal<string>('agustin')
  nameUpper = signal<string>('AGUSTIN')
  fullName = signal<string>('AguStiN De LOs saNtoS')

  customDate = signal( new Date() )

  tickingDateEffect = effect(onCleanup => {

    const interval = setInterval(() => {
      this.customDate.set(new Date())
    }, 1000)

    onCleanup(() => clearInterval(interval))
  })


  changeLocale(locale: AvailableLocal): void{
    console.log(locale);

    this.localeService.changeLocal(locale)
  }

}
