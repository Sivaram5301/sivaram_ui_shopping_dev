import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { HelperService } from '../helper.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  myform!: FormGroup
  
  constructor(private _router: Router, private formbuilder: FormBuilder, private helperservice: HelperService) { }

  ngOnInit(): void {
    this.myform = this.formbuilder.group({
      Email: '',
      Password: ''
    });

  }
  goto(): void {
    this._router.navigate(['Signup']);
  }
  signin(): void {
    const { Email, Password } = this.myform.value;

    if (!Email || !Password) {
      alert('Please enter your email and password');
      return;
    }

    this.helperservice.check(Email).subscribe((data: any) => {
      const user = data[0];

      if (user?.Password === Password) {
        this.helperservice.name = user.FirstName;
        this._router.navigate(['Home']);
        return;
      }

      alert('Invalid Details');
    });
  }
}
