import { Injectable } from '@angular/core';
import {FrameworkVersions} from '../models/framework-versions';
import {delay, Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FormDataService {
  private frameworkVersions: FrameworkVersions = {
    angular: ['1.1.1', '1.2.1', '1.3.3'],
    react: ['2.1.2', '3.2.4', '4.3.1'],
    vue: ['3.3.1', '5.2.1', '5.1.3'],
  };

  getFrameworkVersions(framework: keyof FrameworkVersions): Observable<string[]> {
    // Імітація затримки
    return of(this.frameworkVersions[framework]).pipe(delay(200));
  }

  checkEmailExists(email: string): Observable<boolean> {
    const existingEmail = 'test@test.test';

    // Імітація затримки
    return of(email.toLowerCase() === existingEmail).pipe(delay(500));
  }
}
