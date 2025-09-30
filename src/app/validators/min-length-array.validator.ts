import {AbstractControl, FormArray, ValidationErrors, ValidatorFn} from '@angular/forms';

export function minLengthArrayValidator(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!(control instanceof FormArray)) {
      return { minLengthArray: { required: true, isArray: false } };
    }
    return control.length >= min ? null : { minLengthArray: { required: true, actualLength: control.length } };
  };
}
