import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-basic-p',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-p.html',
  styleUrl: './basic-p.css'
})
export default class BasicP {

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


}
