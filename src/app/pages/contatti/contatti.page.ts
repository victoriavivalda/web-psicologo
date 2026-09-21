import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-contatti',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './contatti.page.html',
  styleUrls: ['./contatti.page.scss']
})
export class ContattiPage {
  formSubmitted = signal(false);
  formData = { name: '', email: '', spaceInterest: 'chioma', langPreference: 'it', message: '', privacyAccepted: false };

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.formSubmitted.set(true);
      form.resetForm({ spaceInterest: 'chioma', langPreference: 'it', privacyAccepted: false });
    }
  }
}
