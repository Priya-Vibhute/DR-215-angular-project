import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent,CommonModule],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {

  username="Anisha"

  // changeName("Manisha")
  changeName(name:string)
  {
     this.username=name;
  }
 
  isVisible=true

  changeVisible()
  {
    this.isVisible=!this.isVisible
  }

}
