import { Component } from '@angular/core';
import { SellerService } from '../services/seller.service';
import { Router } from '@angular/router';
import { signup } from '../data-types';

@Component({
  selector: 'app-seller-auth',
  templateUrl: './seller-auth.component.html',
  styleUrls: ['./seller-auth.component.scss']
})
export class SellerAuthComponent {

  showLogin = false;
  isError = false;

  constructor(private sellerService: SellerService, private router: Router) {

  }

  ngOnInit(): void {
    this.sellerService.reloadSeller();
  }


  signUp(formData: signup) {
    this.sellerService.userSignup(formData);
  }

  openLogin() {
    this.showLogin = true;
  }

  openSignUp() {
    this.showLogin = false;
  }

  login(data: signup) {
    console.log('Login data:', data);
    this.sellerService.userLogin(data);


    this.sellerService.loginError.subscribe((isError) => {
      if (isError) {
        this.isError = true;
      }
    })
  }
}
