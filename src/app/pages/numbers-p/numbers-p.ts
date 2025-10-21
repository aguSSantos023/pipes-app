import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-numbers-p',
  imports: [DecimalPipe, PercentPipe, CurrencyPipe],
  templateUrl: './numbers-p.html',
  styleUrl: './numbers-p.css'
})
export default class NumbersP {

  totalSells = signal(2_438_483.5567)
  percent = signal(0.4846)

}
