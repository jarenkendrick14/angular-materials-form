import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  formData = new FormGroup({
    userName:     new FormControl('', [Validators.required, Validators.email]),
    password:     new FormControl('', [Validators.required, Validators.minLength(8)]),
    firstName:    new FormControl(''),
    lastName:     new FormControl(''),
    gender:       new FormControl(''),
    birthDate:    new FormControl('', [Validators.required]),
    address:      new FormControl(''),
    angularSkillLevel: new FormControl(5),
  });

  submitted = false;
  errorMessage = '';

  onFormSubmit(data: any): void {
    this.submitted = false;
    this.errorMessage = '';

    if (this.formData.valid) {
      this.submitted = true;

      this.firstName    = data.firstName;
      this.lastName     = data.lastName;
      this.email        = data.userName;
      this.gender       = data.gender;
      this.address      = data.address;
      this.angularSkillLevel = data.angularSkillLevel ?? 5;

      console.log('Form Submitted:', data);
    } else {
      this.errorMessage = 'Form is not valid!';
    }
  }

  // Displayed user info after submit
  firstName    = '';
  lastName     = '';
  email        = '';
  gender       = '';
  address      = '';
  angularSkillLevel = 5;
}
