import { Component, OnInit } from '@angular/core';
import { FcmService } from './services/fcm';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
    standalone: true,
  imports: [RouterOutlet],
  template: `<h1>FCM Angular App</h1>
      <router-outlet></router-outlet>
`
})
export class App implements OnInit {

  constructor(private fcm: FcmService) {}

  ngOnInit() {
    this.fcm.requestPermission();
    this.fcm.listen();
  }
}
