import { Component } from '@angular/core';
import { Deactivate } from '../../guards/auth-deactivat.guard';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements Deactivate {

  isSaved=false

  save()
  {
    this.isSaved=!this.isSaved
  }


  canExit()
  {
      return this.isSaved
  }

}
