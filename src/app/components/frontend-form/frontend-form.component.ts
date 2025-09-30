import {Component, inject, OnInit} from '@angular/core';
import {
  FormArray,
  FormBuilder, FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {CommonModule, DatePipe} from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MatNativeDateModule,
  NativeDateAdapter
} from '@angular/material/core';
import {MatSelectModule} from '@angular/material/select';
import {MatIconModule} from '@angular/material/icon';
import {FrontendModel} from '../../models/frontend-model';
import {uniqueEmailValidator} from '../../validators/unique-email-validator';
import {FormDataService} from '../../services/form-data.service';
import {HobbyInputComponent} from '../hobby-input/hobby-input.component';
import {MatProgressSpinner} from '@angular/material/progress-spinner';

export const CUSTOM_DATE_FORMAT = {
  parse: {
    dateInput: 'DD-MM-YYYY',
  },
  display: {
    dateInput: 'DD-MM-YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'app-frontend-form',
  providers: [
    DatePipe,
    { provide: MAT_DATE_FORMATS, useValue: CUSTOM_DATE_FORMAT },
    { provide: MAT_DATE_LOCALE, useValue: 'uk-UA' },
    { provide: DateAdapter, useClass: NativeDateAdapter, deps: [MAT_DATE_LOCALE] },
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatIconModule,
    HobbyInputComponent,
    MatProgressSpinner,
  ],
  templateUrl: './frontend-form.component.html',
  styleUrl: './frontend-form.component.scss',
  standalone: true
})
export class FrontendFormComponent implements OnInit{
  private fb = inject(FormBuilder);
  private formDataService = inject(FormDataService);
  private datePipe = inject(DatePipe);

  engineerForm!: FormGroup;
  frameworkOptions = ['angular', 'react', 'vue'];
  frameworkVersionOptions: string[] = [];
  submissionResult: FrontendModel | null = null;

  ngOnInit(): void {
    this.engineerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      dateOfBirth: [null, Validators.required],
      framework: [null, Validators.required],
      frameworkVersion: [{ value: null, disabled: true }, Validators.required],
      email: ['', [Validators.required, Validators.email], uniqueEmailValidator(this.formDataService)],
      hobbies: this.fb.array([] as FormGroup[])
    });

    this.setupFrameworkChangeListener();
  }

  get frameworkControl() { return this.engineerForm.get('framework') as FormControl; }
  get frameworkVersionControl() { return this.engineerForm.get('frameworkVersion') as FormControl; }
  get firstNameControl() { return this.engineerForm.get('firstName') as FormControl; }
  get lastNameControl() { return this.engineerForm.get('lastName') as FormControl; }
  get dateOfBirthControl() { return this.engineerForm.get('dateOfBirth') as FormControl; }
  get emailControl() { return this.engineerForm.get('email') as FormControl; }
  get hobbiesArray() { return this.engineerForm.get('hobbies') as FormArray; }

  setupFrameworkChangeListener(): void {
    this.frameworkControl.valueChanges.subscribe((framework: 'angular' | 'react' | 'vue' | null) => {
      this.frameworkVersionOptions = [];
      this.frameworkVersionControl.setValue(null);

      if (framework) {
        this.frameworkVersionControl.enable();
        this.formDataService.getFrameworkVersions(framework).subscribe(versions => {
          this.frameworkVersionOptions = versions;
        });
      } else {
        this.frameworkVersionControl.disable();
      }
    });
  }

  onSubmit(): void {
    if (this.engineerForm.valid) {
      const formValue = this.engineerForm.getRawValue();

      const formattedDate = this.datePipe.transform(formValue.dateOfBirth, 'dd-MM-yyyy');

      const result: FrontendModel = {
        firstName: formValue.firstName,
        lastName: formValue.lastName,
        dateOfBirth: formattedDate as string,
        framework: formValue.framework,
        frameworkVersion: formValue.frameworkVersion,
        email: formValue.email,
        hobbies: formValue.hobbies,
      };

      console.log('Дані для сервера:', result);
      this.submissionResult = result;
    } else {
      console.error('Форма недійсна. Перевірте поля.');
      this.engineerForm.markAllAsTouched();
    }
  }
}
