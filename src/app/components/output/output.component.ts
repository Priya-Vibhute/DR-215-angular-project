import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-output',
  imports: [],
  templateUrl: './output.component.html',
  styleUrl: './output.component.css'
})
export class OutputComponent {

  @Output()  eventEmitter =new EventEmitter<string>();

  sendData()
  {
      this.eventEmitter.emit("Message from Child: Angular is easy")
  }

}
