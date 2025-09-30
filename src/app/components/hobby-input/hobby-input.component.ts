import {Component, Input, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {minLengthArrayValidator} from '../../validators/min-length-array.validator';

@Component({
  selector: 'app-hobby-input',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './hobby-input.component.html',
  styleUrl: './hobby-input.component.scss',
  standalone: true,
})
export class HobbyInputComponent implements OnInit {
  @Input({ required: true }) parentForm!: FormGroup;

  get hobbiesArray(): FormArray {
    return this.parentForm.get('hobbies') as FormArray;
  }

  ngOnInit(): void {
    this.hobbiesArray.setValidators(minLengthArrayValidator(1));
    this.hobbiesArray.updateValueAndValidity();

    if (this.hobbiesArray.length === 0) {
      this.addHobby();
    }
  }

  createHobbyGroup(): FormGroup {
    return new FormGroup({
      name: new FormControl('', Validators.required),
      duration: new FormControl('', Validators.required),
    });
  }

  addHobby(): void {
    this.hobbiesArray.push(this.createHobbyGroup());
  }

  removeHobby(index: number): void {
    this.hobbiesArray.removeAt(index);
    this.hobbiesArray.markAsDirty();
  }
}
