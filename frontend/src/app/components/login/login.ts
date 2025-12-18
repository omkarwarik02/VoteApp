import { Component,inject,OnInit,signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { FormBuilder, FormControlName, FormGroup, Validators,FormControl } from '@angular/forms';
import { AuthState } from '../../state/auth-state';
import { email, validate } from '@angular/forms/signals';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatCardModule} from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { merge } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';


@Component({
  selector: 'app-login',
  imports:  [MatButtonModule,MatInputModule,MatFormFieldModule,MatCardModule,FormsModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
    private auth = inject(Auth);
  private fb= inject(FormBuilder);
  private authState = inject(AuthState);
  private router = inject(Router);
  private _snackBar  = inject(MatSnackBar);
  private destroyRef = inject(DestroyRef);

   loginForm! : FormGroup;
  formSubmitted = false;

    emailError = signal('');
  passwordError = signal('');
  usernameError = signal('');

    ngOnInit(){
      this.loginForm = this.fb.group({

        email:['',[Validators.required, Validators.email]],
        password:['',[Validators.required]]
      })
  //attach dynamic error listeners
  this.setupDynamicError('email',this.emailError)
   this.setupDynamicError('password', this.passwordError);
    
    }
    
    setupDynamicError(controlName:string,errorSignal:any){
      const control = this.loginForm.get(controlName) as FormControl
      merge(control.statusChanges, control.valueChanges)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(()=>{
          if(control.hasError('required')){
            errorSignal.set(`${controlName}is required`);
          }else if(control.hasError('email')){
            errorSignal.set('Enter a valid Email');
          }else{
            errorSignal.set('')
          }
        })
    }
    login(){
    if(this.loginForm.invalid){
      this.formSubmitted = true;
      return;

    }

    this.auth.login(this.loginForm.value).subscribe({
      next:(res:any)=>{
        if(res.user && res.token){
          this.authState.setAuth(res.user,res.token);
          this.router.navigate(['/create-poll']);
        }
      },
      error:(err)=>{
        this.openSnackBar(err.error?.message || "Registration failed", "Close");
      }
    })
  }
    openSnackBar(message:string , action:string){
    this._snackBar.open(message, action,{duration:3000});
  }

}
