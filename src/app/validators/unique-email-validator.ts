import {AbstractControl, AsyncValidatorFn, ValidationErrors} from '@angular/forms';
import {map, Observable, of} from 'rxjs';
import {FormDataService} from '../services/form-data.service';

export function uniqueEmailValidator(formDataService: FormDataService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) {
      return of(null);
    }

    return formDataService.checkEmailExists(control.value).pipe(
      map(exists => {
        return exists ? { emailExists: true } : null;
      })
    );
  };
}
