import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  FormControl, FormGroup, Validators,
  ReactiveFormsModule, AbstractControl, ValidationErrors
} from '@angular/forms';

import { MatCardModule }           from '@angular/material/card';
import { MatFormFieldModule }      from '@angular/material/form-field';
import { MatInputModule }          from '@angular/material/input';
import { MatButtonModule }         from '@angular/material/button';
import { MatRadioModule }          from '@angular/material/radio';
import { MatDatepickerModule }     from '@angular/material/datepicker';
import { MatNativeDateModule }     from '@angular/material/core';
import { MatSliderModule }         from '@angular/material/slider';
import { MatSlideToggleModule }    from '@angular/material/slide-toggle';
import { MatIconModule }           from '@angular/material/icon';
import { MatTooltipModule }        from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule }        from '@angular/material/divider';
import { MatSelectModule }         from '@angular/material/select';

function alphanumericStartsWithLetter(control: AbstractControl): ValidationErrors | null {
  const val: string = control.value || '';
  if (!val) return null;
  if (!/^[a-zA-Z]/.test(val))       return { startsWithLetter: true };
  if (!/^[a-zA-Z0-9]+$/.test(val))  return { alphanumeric: true };
  return null;
}

function maxBirthYear2006(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const year = new Date(control.value).getFullYear();
  return year > 2006 ? { tooYoung: true } : null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule,
    MatRadioModule, MatDatepickerModule, MatNativeDateModule, MatSliderModule,
    MatSlideToggleModule, MatIconModule, MatTooltipModule, MatSnackBarModule,
    MatDividerModule, MatSelectModule,
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  darkMode     = false;
  submitted    = false;
  hidePassword = true;

  skillLabels: { [key: number]: string } = {
    1: 'Beginner', 2: 'Beginner', 3: 'Elementary', 4: 'Elementary',
    5: 'Intermediate', 6: 'Intermediate', 7: 'Advanced', 8: 'Advanced',
    9: 'Expert', 10: 'Expert',
  };

  formData = new FormGroup({
    firstName:         new FormControl('', [Validators.required]),
    lastName:          new FormControl('', [Validators.required]),
    userName:          new FormControl('', [Validators.required, Validators.email]),
    password:          new FormControl('', [Validators.required, Validators.minLength(8), alphanumericStartsWithLetter]),
    gender:            new FormControl('', [Validators.required]),
    birthDate:         new FormControl('', [Validators.required, maxBirthYear2006]),
    address:           new FormControl(''),
    course:            new FormControl(''),
    angularSkillLevel: new FormControl(5),
  });

  firstName = ''; lastName = ''; email = '';
  gender = ''; address = ''; course = '';
  angularSkillLevel = 5; birthDateDisplay = '';

  constructor(private snackBar: MatSnackBar) {}

  getPasswordError(): string {
    const c = this.formData.controls['password'];
    if (c.hasError('required'))         return 'Password is required.';
    if (c.hasError('startsWithLetter')) return 'Password must start with a letter.';
    if (c.hasError('alphanumeric'))     return 'Only letters and numbers allowed.';
    if (c.hasError('minlength'))        return 'Must be at least 8 characters.';
    return '';
  }

  getBirthDateError(): string {
    const c = this.formData.controls['birthDate'];
    if (c.hasError('required'))  return 'Date of birth is required.';
    if (c.hasError('tooYoung'))  return 'Must be born in 2006 or earlier.';
    return '';
  }

  getSkillLabel(): string {
    return this.skillLabels[this.formData.value.angularSkillLevel ?? 5];
  }

  onFormSubmit(data: any): void {
    if (this.formData.valid) {
      this.submitted         = true;
      this.firstName         = data.firstName;
      this.lastName          = data.lastName;
      this.email             = data.userName;
      this.gender            = data.gender;
      this.address           = data.address || 'N/A';
      this.course            = data.course  || 'N/A';
      this.angularSkillLevel = data.angularSkillLevel ?? 5;
      this.birthDateDisplay  = new Date(data.birthDate).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
      });
      this.snackBar.open('Registration successful! 🎉', 'Close', { duration: 3000 });
    } else {
      this.formData.markAllAsTouched();
      this.snackBar.open('Please fix the errors in the form.', 'Dismiss', { duration: 3000 });
    }
  }

  resetForm(): void {
    this.formData.reset({ angularSkillLevel: 5 });
    this.submitted = false;
  }
}
