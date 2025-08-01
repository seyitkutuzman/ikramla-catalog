    // src/app/prerender.interceptor.ts
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { isPlatformServer } from '@angular/common';

@Injectable()
export class PrerenderInterceptor implements HttpInterceptor {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (isPlatformServer(this.platformId)) {
      // SSR ortamında tüm GET isteklerine boş başarılı yanıt dön
      if (req.method === 'GET') {
        return of(new HttpResponse({ status: 200, body: {} }));
      }
    }
    return next.handle(req);
  }
}
