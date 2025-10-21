import { Component } from '@angular/core';
import { routes } from '../../app.routes';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-navbar-c',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar-c.html',
  styleUrl: './navbar-c.css'
})
export class NavbarC {

  routes = routes.map( route => ({
    title: route.title ?? '',
    path: route.path ?? ''
  }))



}
