import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.css'
})
export class SignalComponent {


      count=signal(0)

      
      double=computed(()=>this.count()*2)
           
      square=computed(()=>this.count()*this.count())


      constructor()
      {
        effect(()=>{
          console.log("Effect",this.count())
        })

        //  effect(()=>{
        //   console.log("Effect",)
        // })
      }




      increment()
      {
        // this.count.set(10)
        this.count.update(v=>v+1)
      }

}
