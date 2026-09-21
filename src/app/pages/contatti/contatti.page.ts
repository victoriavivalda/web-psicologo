import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contatti',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contatti.page.html',
  styleUrls: ['./contatti.page.scss']
})
export class ContattiPage {
  // Signal status to announce success states to screen readers
  formSubmitted = signal(false);

  formData = {
    name: '',
    email: '',
    spaceInterest: 'chioma',
    langPreference: 'it',
    message: '',
    privacyAccepted: false
  };

  onSubmit(form: NgForm) {
    if (form.valid) {
      // Integration hook ready for your developers (e.g., EmailJS or custom REST API)
      console.log('Sending data securely:', this.formData);
      this.formSubmitted.set(true);
      form.resetForm({
        spaceInterest: 'chioma',
        langPreference: 'it',
        privacyAccepted: false
      });
    }
  }
}
