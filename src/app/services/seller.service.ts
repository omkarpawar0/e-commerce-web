import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { signup } from '../data-types';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class SellerService {


  isSellerLoggedIn = new BehaviorSubject<boolean>(false);
  constructor(private http: HttpClient, private router: Router) { }

  userSignup(data: signup) {
    debugger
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
}
