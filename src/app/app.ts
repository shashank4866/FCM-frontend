import { Component, OnInit } from '@angular/core';
import { FcmService } from './services/fcm';
import { RouterOutlet } from '@angular/router';
import { ToastContainer } from './components/toast-container';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
    standalone: true,
  imports: [RouterOutlet, ToastContainer],
  template: `<h1>FCM Angular App</h1>
  <button type="button" (click)="sendntf()">
    send notification
  </button>
      <app-toast-container></app-toast-container>
      <router-outlet></router-outlet>
`
})
export class App implements OnInit {

  constructor(private fcm: FcmService,private http:HttpClient) {}

  ngOnInit() {
    this.fcm.requestPermission();
    this.fcm.listen();
  }

  sendntf(){
    const token = localStorage.getItem('fcmToken');
    if (!token) {
      alert('FCM token not found. Please grant permission and reload.');
      return;
    }

    this.http.post('http://localhost:3000/send-notification', { token })
      .subscribe();
  }
}
