import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable, timer } from 'rxjs';
import { switchMap, map, takeWhile } from 'rxjs/operators';
import { Deadline } from '../deadline';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './countdown.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Countdown {
  secondsLeft$: Observable<number>;

  constructor(private readonly deadline: Deadline) {
    this.secondsLeft$ = this.deadline.getSecondsLeft().pipe(
      switchMap(res => {
        const initial = res.secondsLeft;

        console.log('Initial seconds left:', initial);

        return timer(0, 1000).pipe(
          map(elapsed => initial - elapsed),
          takeWhile(val => val >= 0)
        )
      })
    )
  }
}
