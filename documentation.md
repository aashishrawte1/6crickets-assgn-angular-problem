### 1. Project objective

Build a production-ready Angular countdown component that reads:

- API endpoint: `GET /api/deadline` → `{ secondsLeft: number }`
- UI text: `Seconds left to deadline: X`
- Timer updates every second:
  - `X` decrements automatically
  - stops at `0`

Plus:
- portable for larger projects (placeholder standalone component + root provider)
- server-side rendering (SSR) friendly
- performance optimized
- robust error handling commended as next step

---

### 2. What’s included

- `src/app/deadline.ts`  
  - `Deadline` service
  - typed `HttpClient.get<{secondsLeft:number}>`
  - endpoint config: `http://localhost:3000/api/deadline`
- `src/app/countdown/countdown.ts`  
  - `Countdown` standalone component
  - `OnPush` change detection
  - RxJS clock stream: `timer(0, 1000)` -> `map` -> `takeWhile`
- `src/app/countdown/countdown.html`  
  - `@if (secondsLeft$ | async; as seconds)` modern Angular control-flow
- `src/app/app.config.ts`  
  - `provideHttpClient(withFetch())` for SSR
  - router + hydration providers

---

### 3. Why this architecture

- **Service separation**: API contract in a reusable service (`Deadline`)
- **Single-responsibility**: component only handles display + countdown (not network logic)
- **Reactive/immutable**:
  - `secondsLeft$` stream drives UI.
  - Avoids interval + manual `setState`.
- **OnPush**:
  - classic perf booster with one source of truth
  - reduces change detection cost

---

### 4. Implementation details

### Service

- `Deadline.getSecondsLeft()`: returns `Observable<{ secondsLeft: number }>`
- leverages DI `HttpClient`
- future safe: add `catchError` for fault tolerance.

### Component

- `this.deadline.getSecondsLeft().pipe(
    switchMap(res => timer(0,1000).pipe(
      map(elapsed => res.secondsLeft - elapsed),
      takeWhile(val => val >= 0)
    ))
  )`
- `switchMap`: ensures only live countdown from newest API value
- `takeWhile(val >= 0)`: cleans up automatically.

### Template

- `@if` Yarn (Angular 21+)
  - no need for `NgIf` import
- `AsyncPipe` for subscription lifecycle and async rendering

---

### 5. Key issues faced and solutions

1. **NG8103 `NgIf` missing in standalone imports**
   - Issue: earlier structural directive with *ngIf in standalone component
   - Solution: Migrate to built-in `@if` and drop `NgIf` import

2. **SSR warning NG02801 (`HttpClient` fetch)**
   - Issue: `HttpClient` used on server, default adapter slower / incompatible
   - Solution: `provideHttpClient(withFetch())` in app.config.ts

3. **Missing file error**
   - Issue: `styleUrl: './countdown.scss'` not existing
   - Solution: create empty/placeholder stylesheet

4. **Deprecation warning from Node**
   - Node warning from dependency chain uses `url.parse`  
   - Not an app bug; noted as runtime dependency warning

---

### 6. Validation & tests done

- `ng build` executed cleanly
- SSR and client bundles created
- No NG8103 / NG02801 warnings after fix

---

### 7. How to run locally

1. start backend:
   - `cd backend && npm install && node server.js` (port 3000)
2. serve Angular:
   - `cd countdown-app && npm install && npm run dev` (or `ng serve`)
3. Verify:
   - `localhost:4200` shows `Seconds left to deadline: N`
   - decrement each second to `0 + stops`
4. Build prod:
   - `cd countdown-app && ng build`

---

### 8. Why this is interview-solid

- Covers architecture, end-to-end service + UI link
- Uses modern Angular 21 features (`@if`, standalone component)
- Adheres to best-practice: reactive stream, OnPush, SSR-friendly fetch
- Easily extensible (error UI, fallback, caching, auto refresh endpoint)
- Demonstrates debugging large feature constraints + environment issues

---

End