import { Component, signal } from '@angular/core';
import { CardC } from "../../components/card-c/card-c";
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'Paco',
  gender: 'male',
  age: 34,
  address: 'Ciudad de Mexico, Mexico'
}

const client2 = {
  name: 'Maria',
  gender: 'female',
  age: 33,
  address: 'Lisboa, Portugal'
}


@Component({
  selector: 'app-uncommon-p',
  imports: [
    CardC,
    I18nSelectPipe,
    I18nPluralPipe,
    SlicePipe,
    JsonPipe,
    UpperCasePipe,
    KeyValuePipe,
    TitleCasePipe,
    AsyncPipe
  ],
  templateUrl: './uncommon-p.html',
  styleUrl: './uncommon-p.css'
})
export default class UncommonP {

  // i18n Select
  client = signal(client1)

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla'
  }


  changeClient(){

    if (this.client() === client1) {

      this.client.set(client2)

    } else {

      this.client.set(client1)

    }

  }




  // i18n Plural
clientsMap = signal({
  '=0': 'no tenemos ningún cliente esperando',
  '=1': 'tenemos un cliente esperando',
  other: 'tenemos # clientes esperando'

})

  clients = signal([
    'Maria',
    'Joseluis',
    'Antonio',
    'Roberto',
    'Carlos',
    'Noe',
    'Natalia',
    'Andrea'
  ])

  deleteClient(){
    this.clients.update( prev => prev.slice(1) )
  }


  // KeyValue Pipe
  profile = {
    name: 'Raul',
    gender: 'male',
    age: 24,
    address: 'Ciudad de Mexico, Mexico'
  }


  // Async Pipe
  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Tenemos data en la promesa.')
      console.log('Promesa finalizada');
    }, 3500);
  })


  myObservableTimer = interval(2000).pipe(
    map( value => value + 1),
    tap( value => console.log('tap', value))
  )

}
