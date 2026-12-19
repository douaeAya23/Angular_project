import { Component, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface FormData {
  email: string;
  name: string;
}
@Component({
  selector: 'app-form',
  imports: [FormsModule,],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form {
  email = signal<string>('');
  name = model<string>('');
  formSubmitted = output<FormData>();

  onSubmit(): void {
    this.formSubmitted.emit({
      email: this.email(),
      name: this.name()
    });
  }
}
