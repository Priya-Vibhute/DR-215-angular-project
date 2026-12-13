import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {

    name="Nisha"
    age=19
    color="red"
    padding="20px"

    onBtnClick()
    {
      alert("Btn clicked")
    }


    //changeColor('red')
    changeColor(color:string)
    {
       this.color=color;   
    }
}
