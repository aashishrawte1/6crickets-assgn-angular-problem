import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Deadline {
  private readonly apiUrl = 'http://localhost:3000/api/deadline';

  constructor(private readonly http: HttpClient) {}

  getSecondsLeft(): Observable<{secondsLeft: number}> {
    return this.http.get<{secondsLeft: number}>(this.apiUrl);
  }
}
