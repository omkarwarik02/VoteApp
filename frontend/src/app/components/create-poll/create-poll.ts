import { Component, inject } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule, FormArray, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormBuilder } from '@angular/forms';
import { PollState } from '../../state/poll.state';
import { PollService } from '../../services/pollService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-poll',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    MatCheckboxModule
  ],
  templateUrl: './create-poll.html',
  styleUrl: './create-poll.scss',
})
export class CreatePoll {

  private fb = inject(FormBuilder);
  private pollService = inject(PollService); // ✅ REQUIRED
  private pollState = inject(PollState);
  private router = inject(Router);

  creating = this.pollState.creating;
  error = this.pollState.error;

  pollForm = this.fb.group({
    question: ['', Validators.required],
    options: this.fb.array([
      this.fb.control('', Validators.required),
      this.fb.control('', Validators.required),
    ]),
    allowMultiple: [false],
  });

  get options(): FormArray {
    return this.pollForm.get('options') as FormArray;
  }

  addOption() {
    this.options.push(this.fb.control('', Validators.required));
  }

  removeOptions(index: number) {
    if (this.options.length > 2) {
      this.options.removeAt(index);
    }
  }

  submit() {
    if (this.pollForm.invalid || this.creating()) return;

    const { question, options } = this.pollForm.value;

    const cleanedOptions = options!
      .map(opt => opt?.trim())
      .filter(Boolean) as string[];

    // ✅ CALL SERVICE (NOT STATE)
    this.pollService.createPoll({
      question: question!,
      options: cleanedOptions,
    });

    this.resetForm();
    this.router.navigate(['/poll-list']);
  }

  private resetForm() {
    this.pollForm.reset();
    this.options.clear();
    this.addOption();
    this.addOption();
  }

  get question() {
    return this.pollForm.get('question');
  }
}
