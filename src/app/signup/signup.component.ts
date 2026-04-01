import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HelperService } from '../helper.service';
@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {
  myform!: FormGroup
  constructor(private fb: FormBuilder, private _helperService: HelperService, private router: Router) { }

  ngOnInit(): void {
    this._helperService.getData().subscribe(data => {
      console.log(data)
    })
    this.myform = this.fb.group({
      Email: ['', Validators.compose([Validators.required, Validators.email])],
      Password: ['', Validators.compose([Validators.required, Validators.minLength(5)])],
      FirstName: ['', Validators.required],
      LastName: ['', Validators.required]
    })
    
  }
  submit(): void {
    if (this.myform.invalid) {
      return;
    }

    this._helperService.check(this.myform.value.Email).subscribe(data => {
    this.user(data)  
    })
  }
  user(data: any): void {
    if (data.length == 0) {
      this._helperService.postUserData(this.myform.value).subscribe(data => {
        console.log(data)
        this.router.navigate(['Login'])
      })
    
    } else {
      alert("account already exists")
    }
    
  }

  // submit(){
  //   this._helperService.postUserData(this.myform.value).subscribe(data=>{
  //     console.log(data)
  //   })
  // }
}
