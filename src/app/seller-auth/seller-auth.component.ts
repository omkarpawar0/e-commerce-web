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

  constructor(private sellerService: SellerService, private router: Router) {

  }

  ngOnInit(): void {
    this.sellerService.reloadSeller();
  } 


  signUp(formData: signup) {
    this.sellerService.userSignup(formData);
  }
}
