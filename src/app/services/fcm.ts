import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root'
})
export class FcmService {

  constructor(private http: HttpClient) {
    initializeApp(environment.firebase);
  }

  requestPermission() {
    const messaging = getMessaging();
    getToken(messaging, {
      vapidKey: 'BOMfvHsjgttyDmOd2taRnZyCjQ3ae8WAuZX0O7olPM_P4UXGgqvnypQNXnjl2Kc3wR-B4bSrusMRhxzV38oOO6g'
    }).then(token => {
      if (token) {
        console.log('FCM Token:', token);
        this.sendTokenToBackend(token);
      }
    }).catch(err => console.error(err));
  }

  listen() {
    const messaging = getMessaging();
    onMessage(messaging, payload => {
      console.log('Foreground message:', payload);
    });
  }

  sendTokenToBackend(token: string) {
    this.http.post('http://localhost:3000/save-token', { token })
      .subscribe();
  }
}
