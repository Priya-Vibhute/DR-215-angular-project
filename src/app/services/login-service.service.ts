import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {

  isLoggedIn=false;

  isAuthenticated()
  {
    return this.isLoggedIn
  }

  
  toggleLogin()
  {
    this.isLoggedIn=!this.isLoggedIn
  }

  
}
