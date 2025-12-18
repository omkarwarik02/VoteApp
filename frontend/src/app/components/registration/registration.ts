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
  selector: 'app-registration',
  standalone:true,
  imports: [MatButtonModule,MatInputModule,MatFormFieldModule,MatCardModule,FormsModule,ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.scss',
})
export class Registration implements OnInit {
  private auth = inject(Auth);
  private fb= inject(FormBuilder);
  private authState = inject(AuthState);
  private router = inject(Router);
  private _snackBar  = inject(MatSnackBar);
  private destroyRef = inject(DestroyRef);

  registerForm! : FormGroup;
  formSubmitted = false;

  //Dynamic error message(signal
  emailError = signal('');
  passwordError = signal('');
  usernameError = signal('');


  ngOnInit(){
      this.registerForm = this.fb.group({
        Username:['', Validators.required],
        email:['',[Validators.required, Validators.email]],
        password:['',[Validators.required]]
      })
  

  //attach dynamic error listeners
  this.setupDynamicError('email',this.emailError)
   this.setupDynamicError('password', this.passwordError);
    this.setupDynamicError('Username', this.usernameError);
    }

    setupDynamicError(controlName:string,errorSignal:any){
      const control = this.registerForm.get(controlName) as FormControl
      merge(control.statusChanges, control.valueChanges)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(()=>{
          if(control.hasError('required')){
            errorSignal.set(`${controlName}is required`);
          }else if(control.hasError('email')){
            errorSignal.set('Enter a valid email');
          }else{
            errorSignal.set('')
          }
        })
    }
  register(){
    if(this.registerForm.invalid){
      this.formSubmitted = true;
      return;

    }

    this.auth.register(this.registerForm.value).subscribe({
      next:(res:any)=>{
        if(res.user && res.token){
          this.authState.setAuth(res.user,res.token);
          this.router.navigate(['/']);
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
