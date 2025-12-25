import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { login, signup } from '../data-types';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class SellerService {


  isSellerLoggedIn = new BehaviorSubject<boolean>(false);
  loginError = new EventEmitter<boolean>(false);

  constructor(private http: HttpClient, private router: Router) { }

  userSignup(data: signup) {
    return this.http.post('http://localhost:3000/seller', data, { observe: 'response' }).subscribe((res) => {
      localStorage.setItem('seller', JSON.stringify(res.body));
      this.router.navigate(['seller-home']);
      this.isSellerLoggedIn.next(true);
    });
  }
  reloadSeller() {
    if (localStorage.getItem('seller')) {
      this.isSellerLoggedIn.next(true);
      this.router.navigate(['seller-home']);
    }
  }

  userLogin(data: login) {
    console.log('Login request data:', data);

    return this.http.get('http://localhost:3000/seller?email' + data.email + '&password=' + data.password, { observe: 'response' }).subscribe((res: any) => {

      if (res && res.body && res.body.length) {
        localStorage.setItem('seller', JSON.stringify(res.body));
        this.router.navigate(['seller-home']);
        this.isSellerLoggedIn.next(true);
        this.loginError.emit(false);

        console.log('Login successful:', res);

      } else {
        this.loginError.emit(true);
        console.log('Login failed: Invalid credentials');
      }

    });
  }
}
