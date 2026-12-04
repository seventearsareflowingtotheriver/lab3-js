import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const started = Date.now();
  return next(req).pipe(
    tap(() => {
      const elapsed = Date.now() - started;
      console.log(`[HTTP] ${req.method} ${req.urlWithParams} (${elapsed} ms)`);
    }),
    catchError((err) => {
      console.error(`[HTTP Error] ${req.method} ${req.urlWithParams}`, err);
      return throwError(() => err);
    })
  );
};